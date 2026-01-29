export type TimeFrame = "daily" | "weekly" | "monthly" | "yearly" | "5y";

export interface ReportDataPoint {
    date: string;
    revenue: number | null;
    projectedRevenue: number | null;
    users: number | null;
    projectedUsers: number | null;
    confidenceLower: number | null;
    confidenceUpper: number | null;
}

export interface AIInsight {
    id: string;
    type: "growth" | "warning" | "opportunity";
    title: string;
    description: string;
    impact: "high" | "medium" | "low";
}

const generateRandomFluctuation = (base: number, volatility: number) => {
    return base + base * (Math.random() - 0.5) * volatility;
};

export const getReportData = (timeframe: TimeFrame): ReportDataPoint[] => {
    const data: ReportDataPoint[] = [];
    const today = new Date();
    let points = 30;
    let baseRevenue = 10000;
    let baseUsers = 5000;
    let growthRate = 1.02; // 2% growth per interval
    let labelFormat: (d: Date) => string = d => d.toLocaleDateString();

    switch (timeframe) {
        case "daily":
            points = 90; // 60 days history, 30 days projection
            growthRate = 1.002;
            break;
        case "weekly":
            points = 52; // 40 weeks history, 12 weeks projection
            growthRate = 1.01;
            break;
        case "monthly":
            points = 48; // 36 months history, 12 months projection
            growthRate = 1.05;
            labelFormat = d => d.toLocaleDateString('en-US', { month: 'short', year: '2-digit' });
            break;
        case "yearly":
        case "5y":
            points = 10; // 5 years history, 5 years projection
            growthRate = 1.15;
            labelFormat = d => d.getFullYear().toString();
            break;
    }

    // Generate History
    const historyPoints = Math.floor(points * 0.7);
    for (let i = 0; i < historyPoints; i++) {
        const date = new Date(today);
        if (timeframe === "daily") date.setDate(today.getDate() - (historyPoints - i));
        if (timeframe === "weekly") date.setDate(today.getDate() - (historyPoints - i) * 7);
        if (timeframe === "monthly") date.setMonth(today.getMonth() - (historyPoints - i));
        if (timeframe === "yearly" || timeframe === "5y") date.setFullYear(today.getFullYear() - (historyPoints - i));

        baseRevenue = generateRandomFluctuation(baseRevenue * growthRate, 0.1);
        baseUsers = generateRandomFluctuation(baseUsers * growthRate, 0.05);

        data.push({
            date: labelFormat(date),
            revenue: Math.round(baseRevenue),
            projectedRevenue: null, // No projection for history usually, or could align
            users: Math.round(baseUsers),
            projectedUsers: null,
            confidenceLower: null,
            confidenceUpper: null,
        });
    }

    // Generate Projection
    let projectedRevenue = baseRevenue;
    let projectedUsers = baseUsers;

    // Bridge the gap - last history point is the start of projection
    const lastHistory = data[data.length - 1];
    if (lastHistory) {
        // We don't push a new point for the bridge, we just start projecting from next interval
        // but typically charts look better if projection connects to the last real data point.
        // For Recharts, we can have a point with BOTH values to connect lines, or just start next.
        // Let's modify the last history point to also start the projection line for smooth visual connection
        data[data.length - 1].projectedRevenue = lastHistory.revenue;
        data[data.length - 1].projectedUsers = lastHistory.users;
        data[data.length - 1].confidenceLower = lastHistory.revenue;
        data[data.length - 1].confidenceUpper = lastHistory.revenue;
    }

    for (let i = 1; i <= points - historyPoints; i++) {
        const date = new Date(today);
        if (timeframe === "daily") date.setDate(today.getDate() + i);
        if (timeframe === "weekly") date.setDate(today.getDate() + i * 7);
        if (timeframe === "monthly") date.setMonth(today.getMonth() + i);
        if (timeframe === "yearly" || timeframe === "5y") date.setFullYear(today.getFullYear() + i);

        projectedRevenue = projectedRevenue * growthRate;
        projectedUsers = projectedUsers * growthRate;

        // Confidence widens over time
        const spread = i * (timeframe === '5y' ? 0.05 : 0.02);

        data.push({
            date: labelFormat(date),
            revenue: null,
            projectedRevenue: Math.round(projectedRevenue),
            users: null,
            projectedUsers: Math.round(projectedUsers),
            confidenceLower: Math.round(projectedRevenue * (1 - spread)),
            confidenceUpper: Math.round(projectedRevenue * (1 + spread)),
        });
    }

    return data;
};

export const MOCK_INSIGHTS: AIInsight[] = [
    {
        id: "1",
        type: "growth",
        title: "Q3 Expansion Predicted",
        description: "Based on current user acquisition velocity, we project a 15% revenue jump by Q3, primarily driven by the new marketplace features.",
        impact: "high"
    },
    {
        id: "2",
        type: "warning",
        title: "Churn Risk Detected",
        description: "A correlation between inactivity and subscription renewal has been identified. Recommend re-engagement campaign for users inactive > 14 days.",
        impact: "medium"
    },
    {
        id: "3",
        type: "opportunity",
        title: "Undermonetized Cohort",
        description: "Users in the 'Amateur' bracket have high engagement but low spend. Consider launching a mid-tier 'Pro-Lite' plan.",
        impact: "medium"
    }
];
