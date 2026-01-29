export interface AthleteSearchFilters {
    search?: string;
    sport?: string;
    role?: string;
    minScore?: number;
}

export interface AthleteResult {
    id: string;
    username: string;
    full_name: string;
    sport: string | null;
    location: string | null;
    avatar_url: string | null;
    role: string;
    metrics: {
        total_score: number;
    } | null;
    // Enhanced fields for Trading Floor & Nuclear Card
    marketValue?: {
        current: number;
        trend: number; // Percentage change
    };
    biometrics?: {
        label: string;
        value: string;
        percentile: number;
    };
    contract?: {
        status: "free_agent" | "signed" | "negotiating";
        expiry?: string;
    };
    league?: string;
    languages?: string[];
    subscriptionPlan?: "Basic" | "Pro" | "Elite"; // For badges
    mock_data_ref?: any;
}
