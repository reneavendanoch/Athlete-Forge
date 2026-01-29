export interface FinancialMetric {
    label: string;
    value: string;
    change: number;
    trend: "up" | "down" | "neutral";
    period: string;
}

export interface RevenueStream {
    source: string;
    amount: number;
    percentage: number;
    growth: number;
}

export const FINANCIAL_METRICS: FinancialMetric[] = [
    { label: "Total Revenue (ARR)", value: "$14.2M", change: 12.5, trend: "up", period: "vs last year" },
    { label: "Net Profit (EBITDA)", value: "$3.8M", change: 8.2, trend: "up", period: "vs last quarter" },
    { label: "Monthly Burn Rate", value: "$450k", change: -2.1, trend: "down", period: "vs last month" },
    { label: "User Churn Rate", value: "2.4%", change: -0.5, trend: "down", period: "vs last month" },
    { label: "LTV / CAC Ratio", value: "4.2x", change: 0.1, trend: "up", period: "healthy > 3.0" },
    { label: "Cash on Hand", value: "$8.5M", change: 0, trend: "neutral", period: "Runway: 18 months" },
];

export const REVENUE_STREAMS: RevenueStream[] = [
    { source: "Club Services (SaaS)", amount: 850000, percentage: 60, growth: 15 },
    { source: "Transaction Fees (Transfers)", amount: 350000, percentage: 25, growth: 42 },
    { source: "Scout Class (Premium)", amount: 120000, percentage: 8, growth: 5 },
    { source: "Ad Network", amount: 100000, percentage: 7, growth: 120 },
];

export const MONTHLY_DATA = [
    { month: "Jan", revenue: 800, expenses: 400, profit: 400 },
    { month: "Feb", revenue: 850, expenses: 420, profit: 430 },
    { month: "Mar", revenue: 920, expenses: 450, profit: 470 },
    { month: "Apr", revenue: 900, expenses: 440, profit: 460 },
    { month: "May", revenue: 1100, expenses: 500, profit: 600 },
    { month: "Jun", revenue: 1250, expenses: 550, profit: 700 }, // Season Start Spike
    { month: "Jul", revenue: 1300, expenses: 580, profit: 720 },
    { month: "Aug", revenue: 1150, expenses: 520, profit: 630 },
    { month: "Sep", revenue: 1400, expenses: 600, profit: 800 },
    { month: "Oct", revenue: 1550, expenses: 650, profit: 900 }, // Transfer Window Fees
    { month: "Nov", revenue: 1480, expenses: 620, profit: 860 },
    { month: "Dec (Proj)", revenue: 1600, expenses: 680, profit: 920 },
];

export interface SystemMetric {
    label: string;
    value: string;
    subValue?: string;
    trend: "up" | "down" | "neutral";
    change: number;
}

export const EXTERNAL_REVENUE_SYSTEM: SystemMetric[] = [
    { label: "Total External MRR", value: "$2.4M", subValue: "Across 15k Creators", trend: "up", change: 18.5 },
    { label: "Active Synced Accounts", value: "45,230", trend: "up", change: 12.2 },
    { label: "Platform Diversity", value: "8.5", subValue: "Avg sources / user", trend: "neutral", change: 0.5 },
];

export const COMMERCE_SYSTEM: SystemMetric[] = [
    { label: "Shop GMV (YTD)", value: "$8.1M", trend: "up", change: 45.2 },
    { label: "Affiliate Conversions", value: "125k", trend: "up", change: 8.4 },
    { label: "Avg Order Value", value: "$64.50", trend: "down", change: -2.1 },
];

export const TAX_COMPLIANCE_SYSTEM: SystemMetric[] = [
    { label: "Total Tax Vault Assets", value: "$18.5M", subValue: "Held in Escrow", trend: "up", change: 5.4 },
    { label: "Compliance Rate", value: "94.2%", trend: "up", change: 1.1 },
    { label: "Auto-Withholding Users", value: "12,405", trend: "up", change: 22.0 },
];

export const PLATFORM_BREAKDOWN = [
    { name: "Patreon", value: 45, fill: "#FF424D" },
    { name: "YouTube", value: 30, fill: "#FF0000" },
    { name: "OnlyFans", value: 15, fill: "#00AFF0" },
    { name: "Twitch", value: 10, fill: "#9146FF" },
];
