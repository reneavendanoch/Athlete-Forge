"use client";

import type { PortfolioPosition } from "@/app/actions/scout-portfolio";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { cn } from "@/lib/utils";
import { ArrowDownRight, ArrowUpRight, ExternalLink, MoreHorizontal, TrendingUp, BadgeCheck, FileText } from "lucide-react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useState } from "react";
import { TradeManagementModal } from "./trade-management-modal";

interface PositionsTableProps {
    positions: PortfolioPosition[];
}

export function PositionsTable({ positions }: PositionsTableProps) {
    const router = useRouter();
    const [selectedPosition, setSelectedPosition] = useState<PortfolioPosition | null>(null);
    const [isTradeModalOpen, setIsTradeModalOpen] = useState(false);

    const handleRowClick = (e: React.MouseEvent, url: string) => {
        // Prevent navigation if clicking directly on a button or link inside the row
        if ((e.target as HTMLElement).closest("a") || (e.target as HTMLElement).closest("button")) {
            return;
        }
        router.push(url);
    };

    const handleManageClick = (e: React.MouseEvent, position: PortfolioPosition) => {
        e.stopPropagation();
        setSelectedPosition(position);
        setIsTradeModalOpen(true);
    };

    return (
        <>
            <div className="w-full bg-slate-900 border border-slate-800 rounded-xl overflow-hidden">
                <div className="overflow-x-auto">
                    <table className="w-full text-left text-sm">
                        <thead>
                            <tr className="border-b border-slate-800 bg-slate-950/50">
                                <th className="px-6 py-4 font-medium text-slate-400">Market / Asset</th>
                                <th className="px-6 py-4 font-medium text-slate-400 text-right">Score</th>
                                <th className="px-6 py-4 font-medium text-slate-400 text-right">Bio-Stats</th>
                                <th className="px-6 py-4 font-medium text-slate-400 text-right">Salary</th>
                                <th className="px-6 py-4 font-medium text-slate-400 text-right">Other Income</th>
                                <th className="px-6 py-4 font-medium text-slate-400 text-right">Traded Market Value</th>
                                <th className="px-6 py-4 font-medium text-slate-400 text-right">PnL</th>
                                <th className="px-6 py-4 font-medium text-slate-400 text-right">My Value</th>
                                <th className="px-6 py-4 font-medium text-slate-400">Outcome</th>
                                <th className="px-6 py-4 font-medium text-slate-400"></th>
                            </tr>
                        </thead>
                        <tbody>
                            {positions.map((pos) => {
                                const isPositive = pos.pnl >= 0;
                                const score = pos.metrics?.total_score || 0;
                                const formatMoney = (val: number) => {
                                    if (val >= 1000000) return `$${(val / 1000000).toFixed(1)}M`;
                                    if (val >= 1000) return `$${(val / 1000).toFixed(0)}k`;
                                    return `$${val}`;
                                };

                                return (
                                    <tr
                                        key={pos.id}
                                        onClick={(e) => handleRowClick(e, pos.profileUrl)}
                                        className="border-b border-slate-800/50 hover:bg-slate-800/30 transition-colors group cursor-pointer"
                                    >
                                        <td className="px-6 py-4">
                                            <div className="flex items-center gap-3">
                                                <div className="relative">
                                                    <Avatar className="h-10 w-10 border border-slate-700">
                                                        <AvatarImage src={pos.athleteImage} />
                                                        <AvatarFallback className="bg-slate-800 text-slate-400">
                                                            {pos.athleteName.substring(0, 2).toUpperCase()}
                                                        </AvatarFallback>
                                                    </Avatar>
                                                    {/* Subscription Badge Indicator */}
                                                    <div className={cn(
                                                        "absolute -bottom-1 -right-1 w-4 h-4 rounded-full border border-slate-900 flex items-center justify-center text-[8px] font-bold",
                                                        pos.subscriptionPlan === "Elite" ? "bg-purple-500 text-white" :
                                                            pos.subscriptionPlan === "Pro" ? "bg-blue-500 text-white" :
                                                                "bg-slate-500 text-white"
                                                    )}>
                                                        {pos.subscriptionPlan[0]}
                                                    </div>
                                                </div>

                                                <div>
                                                    <div className="font-bold text-white flex items-center gap-2">
                                                        {pos.athleteName}
                                                        {['Elite', 'Pro'].includes(pos.subscriptionPlan) && <BadgeCheck className="w-3.5 h-3.5 text-blue-400" />}

                                                        {pos.sport === "Tennis" && <span className="text-[10px] bg-blue-500/20 text-blue-400 px-1.5 py-0.5 rounded uppercase font-bold tracking-wider">ATP</span>}
                                                        {pos.sport === "Basketball" && <span className="text-[10px] bg-orange-500/20 text-orange-400 px-1.5 py-0.5 rounded uppercase font-bold tracking-wider">NBA</span>}

                                                        <ExternalLink className="w-3 h-3 text-slate-600 opacity-0 group-hover:opacity-100 transition-opacity" />
                                                    </div>
                                                    <div className="text-slate-500 text-xs mt-0.5 font-mono uppercase tracking-wide">
                                                        {pos.sport} • {pos.subscriptionPlan} Plan
                                                    </div>
                                                </div>
                                            </div>
                                        </td>

                                        {/* Score */}
                                        <td className="px-6 py-4 text-right">
                                            <div className="inline-flex items-center gap-1.5 px-2 py-1 rounded-md bg-slate-800/50 border border-slate-700/50">
                                                <span className={cn("font-mono font-bold",
                                                    score >= 90 ? "text-purple-400" :
                                                        score >= 80 ? "text-emerald-400" :
                                                            "text-blue-400"
                                                )}>{score}</span>
                                            </div>
                                        </td>

                                        {/* Biometrics */}
                                        <td className="px-6 py-4 text-right">
                                            {pos.biometrics ? (
                                                <div className="flex flex-col items-end">
                                                    <span className="text-[10px] uppercase font-bold text-slate-500">{pos.biometrics.label}</span>
                                                    <div className="flex items-center gap-1.5">
                                                        <span className="text-xs font-mono text-slate-300">{pos.biometrics.value}</span>
                                                        <span className={cn(
                                                            "text-[9px] px-1 py-0.5 rounded font-bold",
                                                            pos.biometrics.percentile > 90 ? "bg-purple-500/10 text-purple-400" : "bg-emerald-500/10 text-emerald-400"
                                                        )}>
                                                            {pos.biometrics.percentile}th
                                                        </span>
                                                    </div>
                                                </div>
                                            ) : (
                                                <span className="text-slate-600 text-xs">-</span>
                                            )}
                                        </td>

                                        <td className="px-6 py-4 text-right font-mono text-slate-300">
                                            {formatMoney(pos.salary)}
                                        </td>

                                        <td className="px-6 py-4 text-right font-mono text-slate-300">
                                            {formatMoney(pos.otherIncome)}
                                        </td>

                                        <td className="px-6 py-4 text-right font-mono font-medium text-white">
                                            {formatMoney(pos.tradedMarketValue)}
                                        </td>

                                        <td className="px-6 py-4 text-right">
                                            <div className={cn("font-mono font-medium flex items-center justify-end gap-1", isPositive ? "text-emerald-400" : "text-rose-400")}>
                                                {isPositive ? "+" : ""}{pos.pnlPercent.toFixed(2)}%
                                            </div>
                                            <div className={cn("text-xs font-mono opacity-60", isPositive ? "text-emerald-400" : "text-rose-400")}>
                                                {isPositive ? "+" : "-"}${Math.abs(pos.pnl).toLocaleString()}
                                            </div>
                                        </td>

                                        <td className="px-6 py-4 text-right font-mono font-bold text-white">
                                            {formatMoney(pos.positionValue)}
                                        </td>

                                        <td className="px-6 py-4 text-right">
                                            <span className={cn(
                                                "text-xs px-2 py-0.5 rounded text-center inline-block min-w-[60px] font-medium tracking-wide border",
                                                pos.outcome === "Active" ? "bg-emerald-500/5 border-emerald-500/20 text-emerald-400" :
                                                    pos.outcome === "Pending" ? "bg-amber-500/5 border-amber-500/20 text-amber-400" :
                                                        "bg-slate-500/5 border-slate-500/20 text-slate-400"
                                            )}>
                                                {pos.outcome}
                                            </span>
                                        </td>

                                        <td className="px-6 py-4">
                                            <div className="flex justify-end gap-2">
                                                <button
                                                    onClick={(e) => handleManageClick(e, pos)}
                                                    className="px-3 py-1 bg-blue-600 hover:bg-blue-500 text-white text-xs font-bold rounded shadow-lg shadow-blue-500/10 transition-colors flex items-center gap-1.5"
                                                >
                                                    <FileText className="w-3 h-3" />
                                                    Manage
                                                </button>
                                            </div>
                                        </td>
                                    </tr>
                                );
                            })}

                            {/* Empty Rows Fillers for "Terminal" feel */}
                            {Array.from({ length: 3 }).map((_, i) => (
                                <tr key={`empty-${i}`} className="border-b border-slate-800/50">
                                    <td colSpan={10} className="h-[72px]"></td>
                                </tr>
                            ))}
                        </tbody>
                    </table>
                </div>
            </div>

            <TradeManagementModal
                isOpen={isTradeModalOpen}
                onClose={() => setIsTradeModalOpen(false)}
                position={selectedPosition}
            />
        </>
    );
}
