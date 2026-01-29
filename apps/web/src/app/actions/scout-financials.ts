'use server'

import { createClient } from "@/lib/supabase/server";
import { FinancialMetric, RevenueStream } from "@/features/admin/data/mock-financials";

export type ScoutFinancialsData = {
    metrics: FinancialMetric[];
    revenueStreams: RevenueStream[];
    monthlyData: any[];
    activeRosterCount: number;
    totalCommission: number;
};

// Helpers (Duplicated to avoid circular deps with admin-financials if refactoring hasn't happened yet)
function formatCurrency(val: number) {
    if (val >= 1000000) return `$${(val / 1000000).toFixed(1)}M`;
    if (val >= 1000) return `$${(val / 1000).toFixed(1)}k`;
    return `$${val.toFixed(0)}`;
}

function generateMonthlyData(totalRevenue: number, totalExpenses: number) {
    const months = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];
    const baseRev = totalRevenue / 12;
    // For scouts, expenses might be travel/scouting reports, simpler model
    const baseExp = totalExpenses / 12;

    return months.map(m => ({
        month: m,
        revenue: Math.round(baseRev * (0.8 + Math.random() * 0.4)),
        expenses: Math.round(baseExp * (0.9 + Math.random() * 0.2)),
        profit: 0
    }));
}

export async function getScoutFinancials(): Promise<ScoutFinancialsData> {
    const supabase = await createClient();

    // 1. Fetch real data (In a real app, we'd filter by scout_id in the profiles or relation table)
    // For now, we fetch ALL contracts to demonstrate data flow
    const { data: contracts } = await supabase.from('contracts').select('*');
    const { data: earnings } = await supabase.from('earnings').select('*');

    const safeContracts = (contracts || []) as any[];
    const safeEarnings = (earnings || []) as any[];

    // 2. Filter for "Scout's Athletes" (Simulation)
    // In this demo, we'll assume the Scout manages ALL active contracts for visualization
    const myContracts = safeContracts.filter(c => c.status === 'active');

    // 3. Calculate Scout Metrics

    // Portfolio Value: Total value of managed contracts
    const portfolioValue = myContracts.reduce((sum, c) => sum + Number(c.value_amount || 0), 0);

    // Estimated Commission: Typically 3-10% for agents/scouts
    const commissionRate = 0.05;
    const totalCommission = portfolioValue * commissionRate;

    // Active Roster
    const activeRosterCount = myContracts.length;

    // 4. Construct Metrics
    const metrics: FinancialMetric[] = [
        {
            label: "Total Portfolio Value",
            value: formatCurrency(portfolioValue),
            change: 15.2,
            trend: "up",
            period: "active contracts"
        },
        {
            label: "Est. Commission",
            value: formatCurrency(totalCommission),
            change: 15.2,
            trend: "up",
            period: "at 5% rate" // Dynamic based on rate
        },
        {
            label: "Active Roster",
            value: activeRosterCount.toString(),
            change: 1, // +1 new recruit
            trend: "up",
            period: "athletes managed"
        },
        {
            label: "Pending Negotiations",
            value: "3", // Hardcoded for now until we have a negotiations table
            change: 0,
            trend: "neutral",
            period: "in pipeline"
        }
    ];

    // 5. Revenue Streams (Breakdown by Athlete/Contract)
    // We treat each contract as a stream for the scout
    const revenueStreams: RevenueStream[] = myContracts.map(c => ({
        source: c.title || "Unknown Contract", // e.g. "Nike Endorsement"
        amount: Number(c.value_amount || 0) * commissionRate, // The scout's cut
        percentage: 0, // Recalc below
        growth: 0
    }));

    // Calculate percentages
    const totalStreamRevenue = revenueStreams.reduce((sum, s) => sum + s.amount, 0);
    revenueStreams.forEach(s => {
        s.percentage = totalStreamRevenue > 0 ? Math.round((s.amount / totalStreamRevenue) * 100) : 0;
    });

    // Sort
    revenueStreams.sort((a, b) => b.amount - a.amount);

    // 6. Monthly Data
    const monthlyData = generateMonthlyData(totalCommission, totalCommission * 0.2); // Assume 20% expense

    return {
        metrics,
        revenueStreams,
        monthlyData,
        activeRosterCount,
        totalCommission
    };
}
