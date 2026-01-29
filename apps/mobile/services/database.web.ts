// Web-specific implementation of DatabaseService
// This is automatically resolved by Metro when running on Web

export interface LocalTarget {
    id: string; // remote ID or temp-local-ID
    athlete_id: string;
    data: string; // JSON stringified full object
    synced: number; // 0 = false, 1 = true
    updated_at: string;
}

export class DatabaseService {
    private inMemoryStore: any[] = []; // Web fallback

    constructor() {
        console.log("[DatabaseService] Loaded WEB implementation (In-Memory).");
        this.init();
    }

    async init() {
        // No-op for web
    }

    async migrate() {
        // No-op for web
    }

    async saveTarget(target: any, synced: boolean = false) {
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
        console.log("[DatabaseService] Saved to in-memory store:", storeItem);
    }

    async getTargets(): Promise<any[]> {
        return this.inMemoryStore.map(row => {
            const parsed = JSON.parse(row.data);
            return {
                ...parsed,
                _local_synced: row.synced === 1
            };
        }).sort((a, b) => b.updated_at?.localeCompare(a.updated_at));
    }

    async getUnsyncedTargets(): Promise<any[]> {
        return this.inMemoryStore
            .filter(row => row.synced === 0)
            .map(row => JSON.parse(row.data));
    }

    async markSynced(id: string) {
        const item = this.inMemoryStore.find(t => t.id === id);
        if (item) item.synced = 1;
    }
}

export const dbService = new DatabaseService();
