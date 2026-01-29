import * as SQLite from 'expo-sqlite';
import * as FileSystem from 'expo-file-system';
import { openDatabaseAsync } from 'expo-sqlite';
import { Platform } from 'react-native';

const DB_NAME = 'scout.db';

export interface LocalTarget {
    id: string; // remote ID or temp-local-ID
    athlete_id: string;
    data: string; // JSON stringified full object
    synced: number; // 0 = false, 1 = true
    updated_at: string;
}

export class DatabaseService {
    private db: any = null;
    private inMemoryStore: any[] = []; // Web fallback

    constructor() {
        this.init();
    }

    async init() {
        if (Platform.OS === 'web') {
            console.log("[DatabaseService] Running on Web - using in-memory store.");
            return;
        }

        // Ensure directory exists
        const dbDir = `${(FileSystem as any).documentDirectory}SQLite`;
        if (!(await FileSystem.getInfoAsync(dbDir)).exists) {
            await FileSystem.makeDirectoryAsync(dbDir);
        }

        this.db = await openDatabaseAsync(DB_NAME);
        await this.migrate();
    }

    async migrate() {
        if (!this.db) return;

        await this.db.execAsync(`
            PRAGMA journal_mode = WAL;
            CREATE TABLE IF NOT EXISTS targets (
                id TEXT PRIMARY KEY NOT NULL,
                athlete_id TEXT NOT NULL,
                data TEXT NOT NULL,
                synced INTEGER DEFAULT 0,
                updated_at TEXT NOT NULL
            );
        `);
        console.log("[DatabaseService] Migrations applied.");
    }

    async saveTarget(target: any, synced: boolean = false) {
        if (Platform.OS === 'web') {
            const existingIndex = this.inMemoryStore.findIndex(t => t.id === target.id);
            const storeItem = {
                id: target.id,
                athlete_id: target.athlete_id,
                data: JSON.stringify(target),
                synced: synced ? 1 : 0,
                updated_at: new Date().toISOString()
            };

            if (existingIndex >= 0) {
                this.inMemoryStore[existingIndex] = storeItem;
            } else {
                this.inMemoryStore.push(storeItem);
            }
            return;
        }

        if (!this.db) await this.init();
        if (!this.db) throw new Error("DB not initialized");

        const query = `
            INSERT OR REPLACE INTO targets (id, athlete_id, data, synced, updated_at)
            VALUES (?, ?, ?, ?, ?);
        `;

        const params = [
            target.id,
            target.athlete_id || target.athlete?.id, // Handle potential structure diffs
            JSON.stringify(target),
            synced ? 1 : 0,
            new Date().toISOString()
        ];

        await this.db.runAsync(query, ...params);
    }

    async getTargets(): Promise<any[]> {
        if (Platform.OS === 'web') {
            return this.inMemoryStore.map(row => {
                const parsed = JSON.parse(row.data);
                return {
                    ...parsed,
                    _local_synced: row.synced === 1
                };
            }).sort((a, b) => b.updated_at?.localeCompare(a.updated_at));
        }

        if (!this.db) await this.init();
        if (!this.db) throw new Error("DB not initialized");

        const result = await this.db.getAllAsync('SELECT * FROM targets ORDER BY updated_at DESC');

        return result.map(row => {
            const parsed = JSON.parse(row.data);
            return {
                ...parsed,
                _local_synced: row.synced === 1
            };
        });
    }

    async getUnsyncedTargets(): Promise<any[]> {
        if (Platform.OS === 'web') {
            return this.inMemoryStore
                .filter(row => row.synced === 0)
                .map(row => JSON.parse(row.data));
        }

        if (!this.db) await this.init();
        if (!this.db) throw new Error("DB not initialized");

        const result = await this.db.getAllAsync('SELECT * FROM targets WHERE synced = 0');
        return result.map(row => JSON.parse(row.data));
    }

    async markSynced(id: string) {
        if (Platform.OS === 'web') {
            const item = this.inMemoryStore.find(t => t.id === id);
            if (item) item.synced = 1;
            return;
        }

        if (!this.db) await this.init();
        if (!this.db) throw new Error("DB not initialized");

        await this.db.runAsync('UPDATE targets SET synced = 1 WHERE id = ?', id);
    }
}

export const dbService = new DatabaseService();
