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
    marketValue?: {
        current: number;
        trend: number;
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
    subscriptionPlan?: "Basic" | "Pro" | "Elite";
    mock_data_ref?: any;
}
