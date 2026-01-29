"use client";

import {
    Download,
    TrendingUp,
    TrendingDown,
    Minus,
    Landmark,
    Globe,
    ShoppingBag,
    ShieldCheck,
    Loader2,
    PieChart
} from "lucide-react";
import Link from "next/link";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";
import { useEffect, useState } from "react";
import { getAdminFinancials, AdminFinancialsData } from "@/app/actions/admin-financials";
import { RevenueExpensesChart } from "@/features/admin/components/revenue-chart";
import { BalanceCards } from "@/features/admin/components/balance-cards";

export default function AdminFinancialsPage() {
    const [data, setData] = useState<AdminFinancialsData | null>(null);
    const [isLoading, setIsLoading] = useState(true);

    useEffect(() => {
        const fetch = async () => {
            try {
                const res = await getAdminFinancials();
                setData(res);
            } catch (e) {
                console.error("Failed to load admin financials", e);
            } finally {
                setIsLoading(false);
            }
        };
        fetch();
    }, []);

    if (isLoading) {
        return (
            <div className="h-[80vh] flex items-center justify-center flex-col gap-4">
                <Loader2 className="w-10 h-10 text-primary animate-spin" />
                <p className="text-muted-foreground font-medium">Aggregating global ledger...</p>
            </div>
        );
    }

    if (!data) return null; // Should treat error state better in robust app

    return (
        <div className="p-8 space-y-8 animate-in fade-in duration-700 pb-20">
            <header className="flex flex-col md:flex-row md:items-center justify-between gap-4">
                <div>
                    <h1 className="text-3xl font-black text-foreground tracking-tight flex items-center gap-3">
                        <Landmark className="w-8 h-8 text-primary" />
                        Financial Intelligence
                    </h1>
                    <p className="text-muted-foreground">Global ledger, P&L analysis, and predictive modeling.</p>
                </div>
                <div className="flex gap-2">
                    <Button variant="outline" className="border-border bg-background text-muted-foreground hover:text-foreground hover:bg-muted" onClick={() => alert("Downloading Q4_Financial_Report.pdf...")}>
                        <Download className="w-4 h-4 mr-2" /> Download Q4 Report
                    </Button>
                    <Link href="/admin/dashboard/reports">
                        <Button className="bg-primary text-primary-foreground hover:bg-primary/90 shadow-lg shadow-primary/20 font-bold">
                            Analyze Forecast
                        </Button>
                    </Link>
                </div>
            </header>

            {/* KPI Matrix */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-6 gap-4">
                {data.metrics.map((metric, i) => (
                    <div key={i} className="bg-card border border-border p-5 rounded-2xl hover:border-border/80 transition-colors group">
                        <div className="text-xs font-bold text-muted-foreground uppercase tracking-wider mb-2 group-hover:text-foreground">{metric.label}</div>
                        <div className="text-2xl font-black text-foreground tracking-tight truncate" title={metric.value}>{metric.value}</div>
                        <div className={cn(
                            "text-xs font-bold mt-2 flex items-center gap-1",
                            metric.trend === 'up' ? "text-green-500" :
                                metric.trend === 'down' ? "text-destructive/80" : "text-muted-foreground"
                        )}>
                            {metric.trend === 'up' && <TrendingUp className="w-3 h-3" />}
                            {metric.trend === 'down' && <TrendingDown className="w-3 h-3" />}
                            {metric.trend === 'neutral' && <Minus className="w-3 h-3" />}
                            {metric.change > 0 ? '+' : ''}{metric.change}% <span className="text-muted-foreground font-normal ml-1 opacity-60 mix-blend-screen">{metric.period}</span>
                        </div>
                    </div>
                ))}
            </div>

            {/* Main Chart Section */}
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
                <div className="lg:col-span-2 bg-card border border-border rounded-2xl p-6">
                    <div className="flex items-center justify-between mb-8">
                        <div>
                            <h3 className="text-lg font-bold text-foreground flex items-center gap-2">
                                Revenue vs Expenses
                                <span className="bg-muted text-muted-foreground text-[10px] px-2 py-0.5 rounded-full uppercase">YTD 2024</span>
                            </h3>
                            <p className="text-xs text-muted-foreground">Gross income compared to operational burn.</p>
                        </div>
                        <div className="flex items-center gap-4 text-xs font-bold">
                            <div className="flex items-center gap-2 text-muted-foreground">
                                <div className="w-3 h-3 bg-green-500 rounded-sm" /> Revenue
                            </div>
                            <div className="flex items-center gap-2 text-muted-foreground">
                                <div className="w-3 h-3 bg-destructive/50 rounded-sm" /> Expenses
                            </div>
                        </div>
                    </div>

                    <div className="pt-4">
                        <RevenueExpensesChart data={data.monthlyData} height={350} />
                    </div>
                </div>

                {/* Revenue Breakdown */}
                <div className="bg-card border border-border rounded-2xl p-6 flex flex-col">
                    <h3 className="text-lg font-bold text-foreground flex items-center gap-2 mb-6">
                        <PieChart className="w-5 h-5 text-indigo-500" />
                        Income Composition
                    </h3>

                    <div className="flex-1 space-y-6">
                        {data.revenueStreams.map((stream, i) => (
                            <div key={i} className="group cursor-pointer">
                                <div className="flex justify-between items-end mb-1">
                                    <span className="text-sm font-medium text-muted-foreground group-hover:text-foreground transition-colors">{stream.source}</span>
                                    <span className="text-sm font-bold text-foreground">${(stream.amount / 1000).toFixed(0)}k</span>
                                </div>
                                <div className="w-full h-2 bg-muted rounded-full overflow-hidden relative">
                                    <div
                                        className={cn("h-full rounded-full transition-all duration-1000",
                                            i === 0 ? "bg-indigo-500" :
                                                i === 1 ? "bg-blue-500" :
                                                    i === 2 ? "bg-purple-500" : "bg-orange-500"
                                        )}
                                        style={{ width: `${stream.percentage}%` }}
                                    />
                                </div>
                                <div className="mt-1 flex justify-between items-center">
                                    <span className="text-xs text-muted-foreground font-mono">{stream.percentage}% of total</span>
                                    {stream.growth !== 0 && (
                                        <span className={cn("text-[10px] font-bold px-1.5 py-0.5 rounded", stream.growth > 0 ? "text-green-500 bg-green-500/10" : "text-red-500 bg-red-500/10")}>
                                            {stream.growth > 0 ? '+' : ''}{stream.growth}% YoY
                                        </span>
                                    )}
                                </div>
                            </div>
                        ))}
                    </div>

                    <div className="mt-8 pt-6 border-t border-border">
                        <h4 className="text-xs font-bold text-muted-foreground uppercase mb-3">Predicted Close (Dec 31)</h4>
                        <div className="flex items-center justify-between">
                            <div className="text-2xl font-black text-foreground">$16.2M</div>
                            <div className="text-xs text-muted-foreground text-right">
                                +3% over forecast<br />
                                <span className="text-green-500">Strong finish projected</span>
                            </div>
                        </div>
                    </div>
                </div>
            </div>

            {/* NEW SECTIONS: External Revenue, Commerce, Tax */}
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">

                {/* External Revenue Ecosystem */}
                <div className="bg-card border border-border rounded-2xl p-6 relative overflow-hidden">
                    <div className="flex items-center justify-between mb-6">
                        <h3 className="text-lg font-bold text-foreground flex items-center gap-2">
                            <Globe className="w-5 h-5 text-blue-500" />
                            External Ecosystem
                        </h3>
                    </div>
                    <div className="space-y-6">
                        {data.externalMetrics.map((metric, i) => (
                            <div key={i}>
                                <div className="text-xs font-bold text-muted-foreground uppercase">{metric.label}</div>
                                <div className="flex items-end justify-between">
                                    <div className="text-2xl font-black text-foreground">
                                        {metric.value}
                                        {metric.subValue && <span className="text-xs font-medium text-muted-foreground ml-2">{metric.subValue}</span>}
                                    </div>
                                    <div className={cn("text-xs font-bold flex items-center gap-1", metric.trend === 'up' ? "text-green-500" : "text-red-500")}>
                                        {metric.change > 0 ? '+' : ''}{metric.change}%
                                    </div>
                                </div>
                            </div>
                        ))}
                    </div>
                    {/* Tiny breakdown viz */}
                    <div className="mt-8 flex gap-1 h-3 rounded-full overflow-hidden">
                        {data.platformBreakdown.map((p, i) => (
                            <div key={i} style={{ width: `${p.value}%`, background: p.fill }} title={p.name} />
                        ))}
                    </div>
                    <div className="flex justify-between text-[10px] text-muted-foreground mt-2">
                        {data.platformBreakdown.map((p: any) => <span key={p.name} className="flex items-center gap-1"><div className="w-2 h-2 rounded-full" style={{ background: p.fill }} /> {p.name}</span>)}
                    </div>
                </div>

                {/* Commerce Intelligence */}
                <div className="bg-card border border-border rounded-2xl p-6">
                    <div className="flex items-center justify-between mb-6">
                        <h3 className="text-lg font-bold text-foreground flex items-center gap-2">
                            <ShoppingBag className="w-5 h-5 text-orange-500" />
                            Commerce Intel
                        </h3>
                    </div>
                    <div className="space-y-6">
                        {data.commerceMetrics.map((metric, i) => (
                            <div key={i} className="flex items-center justify-between p-3 bg-muted/30 rounded-lg">
                                <div>
                                    <div className="text-xs font-bold text-muted-foreground uppercase">{metric.label}</div>
                                    <div className="text-xl font-black text-foreground">{metric.value}</div>
                                </div>
                                <div className={cn("text-xs font-bold flex items-center gap-1 px-2 py-1 rounded bg-background", metric.trend === 'up' ? "text-green-500" : "text-red-500")}>
                                    {metric.change > 0 ? '+' : ''}{metric.change}%
                                </div>
                            </div>
                        ))}
                    </div>
                    <div className="mt-6 pt-6 border-t border-border">
                        <div className="flex items-center justify-between text-sm">
                            <span className="text-muted-foreground">Top Item:</span>
                            <span className="font-bold">Pro Elite Kit V2</span>
                        </div>
                        <div className="flex items-center justify-between text-sm mt-2">
                            <span className="text-muted-foreground">Top Affiliate:</span>
                            <span className="font-bold text-primary">Nike Performance</span>
                        </div>
                    </div>
                </div>

                {/* Tax Compliance Vault */}
                <div className="bg-card border border-border rounded-2xl p-6 relative">
                    <div className="flex items-center justify-between mb-6">
                        <h3 className="text-lg font-bold text-foreground flex items-center gap-2">
                            <ShieldCheck className="w-5 h-5 text-emerald-500" />
                            Tax Compliance
                        </h3>
                    </div>
                    <div className="bg-emerald-500/5 border border-emerald-500/20 rounded-xl p-6 text-center mb-6">
                        <div className="text-sm font-medium text-emerald-600 mb-1">Total Assets in Escrow</div>
                        <div className="text-4xl font-black text-emerald-700">{data.taxMetrics[0].value}</div>
                        <div className="text-xs text-emerald-600/80 mt-2">Fully compliant & withheld</div>
                    </div>
                    <div className="grid grid-cols-2 gap-4">
                        {data.taxMetrics.slice(1).map((metric, i) => (
                            <div key={i} className="text-center">
                                <div className="text-2xl font-black text-foreground">{metric.value}</div>
                                <div className="text-[10px] font-bold text-muted-foreground uppercase">{metric.label}</div>
                            </div>
                        ))}
                    </div>
                </div>

            </div>

            {/* Balances & Accounts */}
            <BalanceCards
                operational={3500000} // Example of passing prop, though action didn't return specific balance breakdown yet. Using static defaults for now via props to prove connection.
            />
        </div>
    );
}
