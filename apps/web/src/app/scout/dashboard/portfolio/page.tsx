import {
    getMarketOverview,
    getPortfolioPositions,
    getRevenueHistory
} from "@/app/actions/scout-portfolio";
import { PortfolioSummaryBar } from "@/features/scout/components/portfolio/portfolio-summary-bar";
import { PositionsTable } from "@/features/scout/components/portfolio/positions-table";
import { RevenueChart } from "@/features/scout/components/portfolio/revenue-chart";
import { QuickTradeWidget } from "@/features/scout/components/portfolio/quick-trade-widget";
import {
    ChevronRight,
    LayoutGrid,
    LineChart,
    Settings
} from "lucide-react";
import Link from "next/link";
import { Suspense } from "react";

export const metadata = {
    title: "Portfolio | Scout Terminal",
    description: "Advanced asset management and trader dashboard.",
};

export default async function ScoutPortfolioPage() {
    const overview = await getMarketOverview();
    const positions = await getPortfolioPositions();
    const revenueData = await getRevenueHistory(); // Keep for the mini chart

    return (
        <div className="min-h-screen bg-slate-950 text-white font-sans selection:bg-emerald-500/30 pb-20">
            <div className="container mx-auto px-4 py-6">

                {/* Header - Terminal Style */}
                <header className="flex items-center justify-between mb-8 border-b border-slate-800 pb-4">
                    <div className="flex items-center gap-4">
                        <div className="flex items-center gap-2 text-sm text-slate-500">
                            <Link href="/scout/dashboard" className="hover:text-white transition-colors">Dashboard</Link>
                            <ChevronRight className="w-4 h-4" />
                            <span className="text-emerald-400 font-medium">Portfolio Terminal</span>
                        </div>
                    </div>
                    <div className="flex items-center gap-3">
                        <button className="p-2 text-slate-400 hover:text-white hover:bg-slate-900 rounded-lg transition-colors">
                            <LineChart className="w-5 h-5" />
                        </button>
                        <button className="p-2 text-slate-400 hover:text-white hover:bg-slate-900 rounded-lg transition-colors">
                            <LayoutGrid className="w-5 h-5" />
                        </button>
                        <div className="w-px h-6 bg-slate-800 mx-1" />
                        <Link href="/scout/dashboard/settings">
                            <button className="p-2 text-slate-400 hover:text-white hover:bg-slate-900 rounded-lg transition-colors">
                                <Settings className="w-5 h-5" />
                            </button>
                        </Link>
                    </div>
                </header>

                <Suspense fallback={<div className="h-40 animate-pulse bg-slate-900 rounded-xl mb-6" />}>
                    <PortfolioSummaryBar overview={overview} />
                </Suspense>

                <div className="grid grid-cols-1 lg:grid-cols-4 gap-6">

                    {/* Main Positions Table */}
                    <div className="lg:col-span-3">
                        <div className="flex items-center justify-between mb-4">
                            <h2 className="text-lg font-bold text-white flex items-center gap-2">
                                <span className="w-1.5 h-1.5 bg-emerald-500 rounded-full animate-pulse" />
                                Active Positions
                            </h2>

                            <div className="flex items-center gap-2">
                                <input
                                    type="text"
                                    placeholder="Filter markets..."
                                    className="bg-slate-900 border border-slate-800 text-sm px-3 py-1.5 rounded-lg text-slate-300 outline-none focus:border-emerald-500/50 w-48 transition-all"
                                />
                            </div>
                        </div>

                        <Suspense fallback={<div className="h-96 animate-pulse bg-slate-900 rounded-xl" />}>
                            <PositionsTable positions={positions} />
                        </Suspense>
                    </div>

                    {/* Side Panel: Quick Charts & Actions */}
                    <div className="lg:col-span-1 space-y-6">

                        {/* Mini PnL Chart */}
                        <div className="bg-slate-900 border border-slate-800 rounded-xl p-4">
                            <h3 className="text-sm font-medium text-slate-400 mb-4 uppercase tracking-wider">Performance (YTD)</h3>
                            <div className="h-40">
                                {/* Reusing Revenue Chart for simplicity but labeling as PnL */}
                                <RevenueChart data={revenueData} />
                            </div>
                            <div className="mt-4 pt-4 border-t border-slate-800 flex justify-between text-sm">
                                <span className="text-slate-500">Vol 24h</span>
                                <span className="text-white font-mono">$1.2M</span>
                            </div>
                        </div>

                        {/* Quick Trade Box */}
                        <QuickTradeWidget defaultPosition={positions.find(p => p.athleteName.includes("Sarah"))} />

                    </div>
                </div>

            </div>
        </div>
    );
}
