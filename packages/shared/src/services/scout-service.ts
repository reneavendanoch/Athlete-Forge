import { GLOBAL_ATHLETE_DB } from "../data/global-athlete-db";
import { EXPANDED_MARKETPLACE_ATHLETES } from "../data/expanded-mock-data";
import { MarketplaceAthlete } from "../data/mock-marketplace-data";

export interface TargetOperationResult {
    success: boolean;
    message?: string;
    error?: string;
    data?: any;
}

export class ScoutService {
    static isValidUUID(id: string): boolean {
        return /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i.test(id);
    }

    static getMockAthlete(athleteId: string): MarketplaceAthlete | undefined {
        const allMockAthletes = [...EXPANDED_MARKETPLACE_ATHLETES, ...GLOBAL_ATHLETE_DB];
        return allMockAthletes.find((a) => a.id === athleteId);
    }

    /**
     * core business logic for adding a target when in Mock Mode.
     * Persistence (Cookies/AsyncStorage) is handled by the consumer.
     */
    static createMockTarget(athleteId: string, notes: string = "", existingTargets: any[]): TargetOperationResult {
        // Check if already exists
        if (existingTargets.some((t: any) => t.athlete_id === athleteId)) {
            return { success: false, message: "Athlete is already in your targets." };
        }

        const athleteData = this.getMockAthlete(athleteId);

        if (!athleteData) return { success: false, error: "Athlete not found." };

        const newTarget = {
            id: `mock-target-${Date.now()}`,
            athlete_id: athleteId,
            scout_id: "mock-scout-user",
            status: "contacted",
            notes: notes,
            created_at: new Date().toISOString(),
            athlete: {
                id: athleteData.id,
                username: athleteData.handle ? athleteData.handle.replace('@', '') : `user${athleteData.id}`,
                full_name: athleteData.name,
                avatar_url: athleteData.avatar,
                sport: athleteData.sport,
                location: athleteData.countryCode || "Global",
                role: "athlete"
            }
        };

        return { success: true, message: "Athlete added to targets (Mock).", data: newTarget };
    }
}
