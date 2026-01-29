import { MarketplaceAthlete } from "../data/mock-marketplace-data";
export interface TargetOperationResult {
    success: boolean;
    message?: string;
    error?: string;
    data?: any;
}
export declare class ScoutService {
    static isValidUUID(id: string): boolean;
    static getMockAthlete(athleteId: string): MarketplaceAthlete | undefined;
    /**
     * core business logic for adding a target when in Mock Mode.
     * Persistence (Cookies/AsyncStorage) is handled by the consumer.
     */
    static createMockTarget(athleteId: string, notes: string | undefined, existingTargets: any[]): TargetOperationResult;
}
