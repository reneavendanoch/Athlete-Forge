"use server";

// import { createClient } from "@/lib/supabase/server";

export interface PortfolioStats {
    totalRevenue: number;
    revenueGrowth: number;
    totalAthletes: number;
    athletesGrowth: number;
    activeContracts: number;
    contractsGrowth: number;
    avgCommission: number;
}

export interface RevenuePoint {
    date: string;
    amount: number;
}

export interface ContractDistribution {
    status: "Active" | "Pending" | "Ended" | "Terminated";
    count: number;
    fill: string;
}

export interface PortfolioPosition {
    id: string;
    athleteName: string;
    athleteImage?: string;
    username: string;
    profileUrl: string;
    subscriptionPlan: "Pro" | "Elite" | "Standard" | "Basic";
    sport: string;
    salary: number;           // Replaces "Shares"
    otherIncome: number;      // Replaces "Avg Price"
    tradedMarketValue: number; // Replaces "Last Price"
    positionValue: number;    // Explicit value of position
    pnl: number;
    pnlPercent: number;
    marketCap: number;
    outcome: "Active" | "Pending" | "Option";
    metrics?: {
        total_score: number;
        trend?: number;
    };
    biometrics?: {
        label: string;
        value: string;
        percentile: number;
    };
}

export interface MarketOverview {
    totalContractValue: number;
    tradeGrowth: number;
    tradeGrowthPercent: number;
    avgRevenueShare: number;
    totalAthletes: number;
}

/**
 * Fetches high-level portfolio statistics.
 */
export async function getPortfolioStats(): Promise<PortfolioStats> {
    return {
        totalRevenue: 245850.00,
        revenueGrowth: 12.5,
        totalAthletes: 14,
        athletesGrowth: 2,
        activeContracts: 8,
        contractsGrowth: 0,
        avgCommission: 8.5,
    };
}

/**
 * Returns list of athletes treated as tradable assets.
 */
export async function getPortfolioPositions(): Promise<PortfolioPosition[]> {
    return [
        {
            id: "ath-001",
            athleteName: "Sarah Jenkins",
            athleteImage: "https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=100&h=100&fit=crop",
            username: "sarahj_tennis",
            profileUrl: "/athlete/sarahj_tennis",
            subscriptionPlan: "Elite",
            sport: "Tennis",
            salary: 4500000,
            otherIncome: 12000000,
            tradedMarketValue: 16500000,
            positionValue: 250000,
            pnl: 63750,
            pnlPercent: 50.0,
            marketCap: 12000000,
            outcome: "Active",
            metrics: { total_score: 94, trend: 5.2 },
            biometrics: { label: "Serve Speed", value: "118 mph", percentile: 98 }
        },
        {
            id: "ath-002",
            athleteName: "Marcus Rodriquez",
            athleteImage: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=100&h=100&fit=crop",
            username: "mrod_hoops",
            profileUrl: "/athlete/mrod_hoops",
            subscriptionPlan: "Pro",
            sport: "Basketball",
            salary: 8200000,
            otherIncome: 2500000,
            tradedMarketValue: 10700000,
            positionValue: 180000,
            pnl: -31000,
            pnlPercent: -15.8,
            marketCap: 45000000,
            outcome: "Active",
            metrics: { total_score: 87, trend: -2.1 },
            biometrics: { label: "Vert Leap", value: "42\"", percentile: 94 }
        },
        {
            id: "ath-003",
            athleteName: "David Chen",
            athleteImage: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=100&h=100&fit=crop",
            username: "chen_gaming",
            profileUrl: "/athlete/chen_gaming",
            subscriptionPlan: "Basic",
            sport: "Esports",
            salary: 950000,
            otherIncome: 3500000,
            tradedMarketValue: 4450000,
            positionValue: 105000,
            pnl: 92500,
            pnlPercent: 176.2,
            marketCap: 5800000,
            outcome: "Pending",
            metrics: { total_score: 91, trend: 12.5 },
            biometrics: { label: "APM", value: "320", percentile: 99 }
        },
        {
            id: "ath-004",
            athleteName: "Aisha Mokoena",
            athleteImage: "https://images.unsplash.com/photo-1531123897727-8f129e1688ce?w=100&h=100&fit=crop",
            username: "aisha_run",
            profileUrl: "/athlete/aisha_run",
            subscriptionPlan: "Standard",
            sport: "Track & Field",
            salary: 120000,
            otherIncome: 850000,
            tradedMarketValue: 970000,
            positionValue: 15000,
            pnl: 250,
            pnlPercent: 3.3,
            marketCap: 1550000,
            outcome: "Option",
            metrics: { total_score: 78, trend: 1.1 },
            biometrics: { label: "VO2 Max", value: "62", percentile: 85 }
        },
        {
            id: "ath-005",
            athleteName: "Liam O'Connor",
            athleteImage: "https://images.unsplash.com/photo-1522075469751-3a3694c2dd81?w=100&h=100&fit=crop",
            username: "liam_oc",
            profileUrl: "/athlete/liam_oc",
            subscriptionPlan: "Pro",
            sport: "Soccer",
            salary: 3500000,
            otherIncome: 500000,
            tradedMarketValue: 4000000,
            positionValue: 210000,
            pnl: -18000,
            pnlPercent: -8.3,
            marketCap: 16500000,
            outcome: "Active",
            metrics: { total_score: 82, trend: -0.5 },
            biometrics: { label: "Sprint (40m)", value: "4.8s", percentile: 88 }
        },
        {
            id: "ath-006",
            athleteName: "Elena Volkov",
            athleteImage: "https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=100&h=100&fit=crop",
            username: "elena_v",
            profileUrl: "/athlete/elena_v",
            subscriptionPlan: "Elite",
            sport: "Tennis",
            salary: 2800000,
            otherIncome: 4500000,
            tradedMarketValue: 7300000,
            positionValue: 80000,
            pnl: 9600,
            pnlPercent: 12.0,
            marketCap: 9000000,
            outcome: "Active",
            metrics: { total_score: 89, trend: 3.4 },
            biometrics: { label: "First Serve", value: "112 mph", percentile: 92 }
        }
    ];
}

export async function getMarketOverview(): Promise<MarketOverview> {
    return {
        totalContractValue: 12500000, // $12.5M
        tradeGrowth: 117100,
        tradeGrowthPercent: 12.4,
        avgRevenueShare: 8.5, // 8.5%
        totalAthletes: 14
    };
}

export async function getRevenueHistory(): Promise<RevenuePoint[]> {
    return [
        { date: "Jan", amount: 12500 },
        { date: "Feb", amount: 15200 },
        { date: "Mar", amount: 18900 },
        { date: "Apr", amount: 14500 },
        { date: "May", amount: 21000 },
        { date: "Jun", amount: 24500 },
        { date: "Jul", amount: 23200 },
        { date: "Aug", amount: 28900 },
        { date: "Sep", amount: 31500 },
        { date: "Oct", amount: 29800 },
        { date: "Nov", amount: 34500 },
        { date: "Dec", amount: 38200 },
    ];
}

export async function getContractDistribution(): Promise<ContractDistribution[]> {
    return [
        { status: "Active", count: 8, fill: "#3b82f6" },
        { status: "Pending", count: 3, fill: "#eab308" },
        { status: "Ended", count: 3, fill: "#64748b" },
    ];
}
