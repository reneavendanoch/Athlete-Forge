"use server";

import { createClient } from "@/lib/supabase/server";
import {
    FinancialMetric,
    RevenueStream,
    SystemMetric,
    EXTERNAL_REVENUE_SYSTEM,
    COMMERCE_SYSTEM,
    TAX_COMPLIANCE_SYSTEM,
    PLATFORM_BREAKDOWN
} from "@/features/admin/data/mock-financials";

// Re-export type for client usage
export type AdminFinancialsData = {
    metrics: FinancialMetric[];
    revenueStreams: RevenueStream[];
    monthlyData: any[];
    externalMetrics: SystemMetric[];
    commerceMetrics: SystemMetric[];
    taxMetrics: SystemMetric[];
    platformBreakdown: any[];
};

export async function getAdminFinancials(): Promise<AdminFinancialsData> {
    const supabase = await createClient();

    // 1. Fetch real data
    const { data: contracts } = await supabase.from('contracts').select('*');
    const { data: earnings } = await supabase.from('earnings').select('*');
    const { data: expenses } = await supabase.from('expenses').select('*');
    const { data: externalRevenue } = await supabase.from('external_revenue').select('*');

    // cast to any[] to avoid strict type issues with mock client returns
    const safeContracts = (contracts || []) as any[];
    const safeEarnings = (earnings || []) as any[];
    const safeExpenses = (expenses || []) as any[];
    const safeExternal = (externalRevenue || []) as any[];

    // 2. Calculate Aggregates

    // Total Contract Value (Sum of value_amount)
    const totalContractValue = safeContracts.reduce((sum, c) => sum + Number(c.value_amount || 0), 0);

    // Monthly External Revenue
    const totalExternalMRR = safeExternal.reduce((sum, e) => sum + Number(e.monthly_revenue || 0), 0);

    // Total Earnings (Actual Cash Flow)
    const totalEarnings = safeEarnings.reduce((sum, e) => sum + Number(e.amount || 0), 0);

    // Total Expenses
    const totalExpenses = safeExpenses.reduce((sum, e) => sum + Number(e.amount || 0), 0);

    // Net Profit
    const netProfit = totalEarnings - totalExpenses;

    // 3. Construct Metrics (Mixing real data with some placeholders for complex un-simulated metrics)

    const metrics: FinancialMetric[] = [
        {
            label: "Total Contract Value",
            value: formatCurrency(totalContractValue),
            change: 12.5,
            trend: "up",
            period: "active contracts"
        },
        {
            label: "Net Profit (YTD)",
            value: formatCurrency(netProfit),
            change: 8.2,
            trend: "up",
            period: "earnings - expenses"
        },
        {
            label: "Monthly Burn Rate",
            value: formatCurrency(totalExpenses / 12), // Rough estimate 
            change: -2.1,
            trend: "down",
            period: "est. monthly"
        },
        {
            label: "Active Athletes",
            value: "1", // Single player simulation for now
            change: 0,
            trend: "neutral",
            period: "simulation mode"
        },
        {
            label: "LTV / CAC Ratio",
            value: "4.2x",
            change: 0.1,
            trend: "up",
            period: "healthy > 3.0"
        },
        {
            label: "Cash on Hand",
            value: formatCurrency(totalEarnings * 0.8), // Assume 80% retained
            change: 0,
            trend: "neutral",
            period: "Runway: 18 months"
        },
    ];

    // 4. Construct External Metrics
    const externalMetrics: SystemMetric[] = [
        {
            label: "Total External MRR",
            value: formatCurrency(totalExternalMRR),
            subValue: `Across ${safeExternal.length} Sources`,
            trend: "up",
            change: 18.5
        },
        {
            label: "Active Synced Accounts",
            value: safeExternal.length.toString(),
            trend: "up",
            change: 12.2
        },
        ...EXTERNAL_REVENUE_SYSTEM.slice(2) // Keep generic platform diversity
    ];

    // 5. Construct Revenue Streams (Detailed breakdown by Contract)
    const activeContracts = safeContracts.filter(c => c.status === 'active');
    console.log(`getAdminFinancials: DEBUG - Active Contracts: ${activeContracts.length}`, activeContracts.map(c => c.organization));

    // Calculate total for percentage basis (contracts + external + merch)
    const totalRevenueBase = totalContractValue + (totalExternalMRR * 12) + 50000;
    console.log(`getAdminFinancials: DEBUG - Total Base: ${totalRevenueBase}, Contracts Value: ${totalContractValue}`);

    const contractStreams: RevenueStream[] = activeContracts.map(c => ({
        source: c.organization || c.title,
        amount: c.value_amount || 0,
        percentage: totalRevenueBase > 0 ? Math.round(((c.value_amount || 0) / totalRevenueBase) * 100) : 0,
        growth: 0 // New contracts don't have historical growth yet
    }));
    console.log("getAdminFinancials: DEBUG - Contract Streams:", contractStreams);

    const otherStreams: RevenueStream[] = [
        { source: "External Platforms (Aggregated)", amount: totalExternalMRR * 12, percentage: totalRevenueBase > 0 ? Math.round(((totalExternalMRR * 12) / totalRevenueBase) * 100) : 0, growth: 12 },
        { source: "Merchandise (Proj)", amount: 50000, percentage: totalRevenueBase > 0 ? Math.round((50000 / totalRevenueBase) * 100) : 0, growth: 5 }
    ];

    // Sort by amount desc
    const revenueStreams = [...contractStreams, ...otherStreams].sort((a, b) => b.amount - a.amount);
    console.log("getAdminFinancials: DEBUG - Final Streams:", revenueStreams);

    // 6. Monthly Data (Simulate trend based on totals)
    const monthlyData = generateMonthlyData(totalEarnings, totalExpenses);

    return {
        metrics,
        revenueStreams,
        monthlyData,
        externalMetrics,
        commerceMetrics: COMMERCE_SYSTEM, // Keep static for now (no commerce sim yet)
        taxMetrics: TAX_COMPLIANCE_SYSTEM, // Keep static
        platformBreakdown: PLATFORM_BREAKDOWN // Keep static
    };
}

// Helpers
function formatCurrency(val: number) {
    if (val >= 1000000) return `$${(val / 1000000).toFixed(1)}M`;
    if (val >= 1000) return `$${(val / 1000).toFixed(1)}k`;
    return `$${val.toFixed(0)}`;
}

function generateMonthlyData(totalRevenue: number, totalExpenses: number) {
    // Generate a simple curve
    const months = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];
    const baseRev = totalRevenue / 12;
    const baseExp = totalExpenses / 12;

    return months.map(m => ({
        month: m,
        revenue: Math.round(baseRev * (0.8 + Math.random() * 0.4)), // +/- 20% variance
        expenses: Math.round(baseExp * (0.9 + Math.random() * 0.2)),
        profit: 0 // calc in UI or disregard
    }));
}
