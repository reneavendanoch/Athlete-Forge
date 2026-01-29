import { MarketOverview } from "@/app/actions/scout-portfolio";
import { cn } from "@/lib/utils";
import { ArrowUpRight } from "lucide-react";

interface PortfolioSummaryBarProps {
    overview: MarketOverview;
}

export function PortfolioSummaryBar({ overview }: PortfolioSummaryBarProps) {
    return (
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 p-4 bg-slate-900 border border-slate-800 rounded-xl mb-6">

            <div className="flex flex-col">
                <span className="text-slate-500 text-xs font-medium uppercase tracking-wider mb-1">Total Contracts Value</span>
                <div className="flex items-end gap-3">
                    <span className="text-2xl font-bold text-white tracking-tight">
                        ${(overview.totalContractValue / 1000000).toFixed(1)}M
                    </span>
                    <span className="text-emerald-400 text-sm font-medium flex items-center mb-1">
                        <ArrowUpRight className="w-3 h-3 mr-0.5" />
                        {overview.tradeGrowthPercent}%
                    </span>
                </div>
            </div>

            <div className="flex flex-col">
                <span className="text-slate-500 text-xs font-medium uppercase tracking-wider mb-1">Trade Growth</span>
                <div className="flex items-end gap-3">
                    <span className={cn(
                        "text-2xl font-bold tracking-tight",
                        overview.tradeGrowth >= 0 ? "text-emerald-400" : "text-rose-400"
                    )}>
                        {overview.tradeGrowth >= 0 ? "+" : "-"}${Math.abs(overview.tradeGrowth).toLocaleString()}
                    </span>
                </div>
            </div>

            <div className="flex flex-col">
                <span className="text-slate-500 text-xs font-medium uppercase tracking-wider mb-1">Avg Revenue Share</span>
                <span className="text-2xl font-bold text-white tracking-tight">
                    {overview.avgRevenueShare}%
                </span>
            </div>

            <div className="flex flex-col">
                <span className="text-slate-500 text-xs font-medium uppercase tracking-wider mb-1">Total Athletes</span>
                <span className="text-2xl font-bold text-white tracking-tight">
                    {overview.totalAthletes} <span className="text-slate-500 text-base font-normal">athletes</span>
                </span>
            </div>

        </div>
    );
}
