"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.ScoutService = void 0;
const global_athlete_db_1 = require("../data/global-athlete-db");
const expanded_mock_data_1 = require("../data/expanded-mock-data");
class ScoutService {
    static isValidUUID(id) {
        return /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i.test(id);
    }
    static getMockAthlete(athleteId) {
        const allMockAthletes = [...expanded_mock_data_1.EXPANDED_MARKETPLACE_ATHLETES, ...global_athlete_db_1.GLOBAL_ATHLETE_DB];
        return allMockAthletes.find((a) => a.id === athleteId);
    }
    /**
     * core business logic for adding a target when in Mock Mode.
     * Persistence (Cookies/AsyncStorage) is handled by the consumer.
     */
    static createMockTarget(athleteId, notes = "", existingTargets) {
        // Check if already exists
        if (existingTargets.some((t) => t.athlete_id === athleteId)) {
            return { success: false, message: "Athlete is already in your targets." };
        }
        const athleteData = this.getMockAthlete(athleteId);
        if (!athleteData)
            return { success: false, error: "Athlete not found." };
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
exports.ScoutService = ScoutService;
