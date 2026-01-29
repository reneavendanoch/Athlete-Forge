"use client";

import { Dialog, DialogContent, DialogHeader, DialogTitle } from "@/components/ui/dialog";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { BadgeCheck, TrendingUp, TrendingDown, DollarSign, Activity, History, ArrowRightLeft } from "lucide-react";
import type { PortfolioPosition } from "@/app/actions/scout-portfolio";
import { cn } from "@/lib/utils";
import { useState, useEffect } from "react";

interface TradeManagementModalProps {
    isOpen: boolean;
    onClose: () => void;
    position: PortfolioPosition | null;
    initialAction?: "buy" | "sell";
}

export function TradeManagementModal({ isOpen, onClose, position, initialAction = "buy" }: TradeManagementModalProps) {
    const [action, setAction] = useState<"buy" | "sell">(initialAction);

    // Reset action when modal opens
    useEffect(() => {
        if (isOpen) {
            setAction(initialAction);
        }
    }, [isOpen, initialAction]);

    if (!position) return null;

    const isPositive = position.pnl >= 0;
    const totalValue = position.positionValue;
    // const investedAmount = position.shares * position.avgBuyPrice * 1000; 

    return (
        <Dialog open={isOpen} onOpenChange={onClose}>
            <DialogContent className="max-w-2xl bg-slate-950 border-slate-800 text-white p-0 overflow-hidden gap-0">
                <DialogHeader className="sr-only">
                    <DialogTitle>Manage Position: {position.athleteName}</DialogTitle>
                </DialogHeader>

                {/* Header Section */}
                <div className="p-6 bg-slate-900 border-b border-slate-800">
                    <div className="flex items-start justify-between">
                        <div className="flex items-center gap-4">
                            <div className="relative">
                                <Avatar className="h-16 w-16 border-2 border-slate-700">
                                    <AvatarImage src={position.athleteImage} />
                                    <AvatarFallback className="bg-slate-800 text-2xl font-bold text-slate-400">
                                        {position.athleteName.substring(0, 2).toUpperCase()}
                                    </AvatarFallback>
                                </Avatar>
                                <div className={cn(
                                    "absolute -bottom-1 -right-1 px-1.5 py-0.5 rounded text-[10px] font-bold border border-slate-900 uppercase tracking-wider",
                                    position.subscriptionPlan === "Elite" ? "bg-purple-500 text-white" :
                                        position.subscriptionPlan === "Pro" ? "bg-blue-500 text-white" :
                                            "bg-slate-500 text-white"
                                )}>
                                    {position.subscriptionPlan}
                                </div>
                            </div>

                            <div>
                                <h2 className="text-xl font-bold flex items-center gap-2">
                                    {position.athleteName}
                                    {['Elite', 'Pro'].includes(position.subscriptionPlan) && <BadgeCheck className="w-5 h-5 text-blue-400" />}
                                </h2>
                                <div className="flex items-center gap-3 mt-1 text-sm text-slate-400">
                                    <span className="bg-slate-800 px-2 py-0.5 rounded text-xs font-mono">{position.sport}</span>
                                    <span>•</span>
                                    <span className="font-mono">{position.outcome} Contract</span>
                                </div>
                            </div>
                        </div>

                        <div className="text-right">
                            <div className="text-sm text-slate-400 mb-1">Traded Mkt Value</div>
                            <div className="text-2xl font-mono font-bold">${(position.tradedMarketValue / 1000).toFixed(1)}k</div>
                            <div className={cn("text-xs font-mono flex items-center justify-end gap-1 mt-1", isPositive ? "text-emerald-400" : "text-rose-400")}>
                                {isPositive ? <TrendingUp className="w-3 h-3" /> : <TrendingDown className="w-3 h-3" />}
                                {isPositive ? "+" : ""}{position.pnlPercent.toFixed(2)}% (24h)
                            </div>
                        </div>
                    </div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-3 h-[450px]">
                    {/* Left Panel: Position Stats */}
                    <div className="col-span-2 p-6 space-y-8 overflow-y-auto border-r border-slate-800">
                        {/* Key Metrics Grid */}
                        <div className="grid grid-cols-2 gap-4">
                            <div className="p-4 rounded-xl bg-slate-900/50 border border-slate-800">
                                <div className="text-xs text-slate-500 mb-1 flex items-center gap-1">
                                    <DollarSign className="w-3 h-3" /> My Position Value
                                </div>
                                <div className="text-xl font-mono font-bold text-white">
                                    ${totalValue.toLocaleString()}
                                </div>
                            </div>
                            <div className="p-4 rounded-xl bg-slate-900/50 border border-slate-800">
                                <div className="text-xs text-slate-500 mb-1 flex items-center gap-1">
                                    <Activity className="w-3 h-3" /> Total PnL
                                </div>
                                <div className={cn("text-xl font-mono font-bold", isPositive ? "text-emerald-400" : "text-rose-400")}>
                                    {isPositive ? "+" : "-"}${Math.abs(position.pnl).toLocaleString()}
                                </div>
                            </div>
                            <div className="p-4 rounded-xl bg-slate-900/50 border border-slate-800">
                                <div className="text-xs text-slate-500 mb-1">Other Income</div>
                                <div className="text-lg font-mono text-slate-300">
                                    ${(position.otherIncome / 1000).toFixed(0)}k
                                </div>
                            </div>
                            <div className="p-4 rounded-xl bg-slate-900/50 border border-slate-800">
                                <div className="text-xs text-slate-500 mb-1">Salary</div>
                                <div className="text-lg font-mono text-slate-300">
                                    ${(position.salary / 1000).toFixed(0)}k
                                </div>
                            </div>
                        </div>

                        {/* Recent Orders (Mock) */}
                        <div>
                            <h3 className="text-sm font-bold text-slate-400 flex items-center gap-2 mb-4">
                                <History className="w-4 h-4" /> Recent Activity
                            </h3>
                            <div className="space-y-2">
                                {[1, 2, 3].map((i) => (
                                    <div key={i} className="flex items-center justify-between text-sm p-3 rounded-lg bg-slate-900/30 border border-slate-800/50">
                                        <div className="flex items-center gap-3">
                                            <div className={cn(
                                                "w-1.5 h-1.5 rounded-full",
                                                i === 1 ? "bg-emerald-500" : "bg-rose-500"
                                            )} />
                                            <span className={cn(
                                                "font-bold font-mono",
                                                i === 1 ? "text-emerald-400" : "text-rose-400"
                                            )}>
                                                {i === 1 ? "BUY" : "SELL"}
                                            </span>
                                            <span className="text-slate-500 text-xs">2 days ago</span>
                                        </div>
                                        <div className="font-mono text-slate-300">
                                            ${(position.tradedMarketValue * (1 - i * 0.02) / 1000).toFixed(2)}k
                                        </div>
                                    </div>
                                ))}
                            </div>
                        </div>
                    </div>

                    {/* Right Panel: Trade Actions */}
                    <div className="p-6 bg-slate-900/30 flex flex-col">
                        <div className="flex bg-slate-900 rounded-lg p-1 border border-slate-800 mb-6">
                            <button
                                onClick={() => setAction("buy")}
                                className={cn(
                                    "flex-1 py-2 text-sm font-bold rounded-md transition-all",
                                    action === "buy" ? "bg-emerald-600 text-white shadow-lg" : "text-slate-400 hover:text-white"
                                )}
                            >
                                Buy
                            </button>
                            <button
                                onClick={() => setAction("sell")}
                                className={cn(
                                    "flex-1 py-2 text-sm font-bold rounded-md transition-all",
                                    action === "sell" ? "bg-rose-600 text-white shadow-lg" : "text-slate-400 hover:text-white"
                                )}
                            >
                                Sell
                            </button>
                        </div>

                        <div className="flex-1 space-y-4">
                            <div className="space-y-2">
                                <label className="text-xs text-slate-500 font-bold uppercase">Amount ({action === "buy" ? "USD" : "Shares"})</label>
                                <div className="relative">
                                    <span className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-500 font-mono">
                                        {action === "buy" ? "$" : "%"}
                                    </span>
                                    <input
                                        type="number"
                                        placeholder="0.00"
                                        className="w-full bg-slate-950 border border-slate-800 rounded-lg py-3 pl-8 pr-4 font-mono text-white focus:outline-none focus:border-blue-500 transition-colors"
                                    />
                                </div>
                            </div>

                            <div className="bg-slate-900/50 rounded-lg p-4 border border-slate-800 space-y-2 text-sm">
                                <div className="flex justify-between">
                                    <span className="text-slate-500">Available</span>
                                    <span className="font-mono text-slate-300">$150,000</span>
                                </div>
                                <div className="flex justify-between">
                                    <span className="text-slate-500">Est. Shares</span>
                                    <span className="font-mono text-slate-300">0.00</span>
                                </div>
                            </div>
                        </div>

                        <button className={cn(
                            "w-full py-3.5 rounded-lg font-bold text-white shadow-lg transition-all flex items-center justify-center gap-2 mt-4",
                            action === "buy"
                                ? "bg-emerald-600 hover:bg-emerald-500 shadow-emerald-500/10"
                                : "bg-rose-600 hover:bg-rose-500 shadow-rose-500/10"
                        )}>
                            <ArrowRightLeft className="w-4 h-4" />
                            {action === "buy" ? "Place Buy Order" : "Place Sell Order"}
                        </button>
                    </div>
                </div>
            </DialogContent>
        </Dialog>
    );
}
