"use client";

import { useEffect, useState } from "react";
import { getAdminFinancials, AdminFinancialsData } from "@/app/actions/admin-financials";
import { Loader2, TrendingUp, TrendingDown, Layers, ArrowUpRight } from "lucide-react";
import { cn } from "@/lib/utils";
import { Button } from "@/components/ui/button";

export default function IncomeSourcesPage() {
    const [data, setData] = useState<AdminFinancialsData | null>(null);
    const [isLoading, setIsLoading] = useState(true);

    useEffect(() => {
        const fetch = async () => {
            try {
                const res = await getAdminFinancials();
                setData(res);
            } catch (e) {
                console.error("Failed to load financials", e);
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
                <p className="text-muted-foreground font-medium">Analyzing revenue streams...</p>
            </div>
        );
    }

    if (!data) return null;

    return (
        <div className="p-8 space-y-8 animate-in fade-in duration-700">
            <header className="flex flex-col md:flex-row md:items-center justify-between gap-4">
                <div>
                    <h1 className="text-3xl font-black text-foreground tracking-tight flex items-center gap-3">
                        <Layers className="w-8 h-8 text-primary" />
                        Income Sources
                    </h1>
                    <p className="text-muted-foreground">Detailed breakdown of all active revenue channels.</p>
                </div>
                <Button>
                    <ArrowUpRight className="w-4 h-4 mr-2" />
                    Export CSV
                </Button>
            </header>

            <div className="bg-card border border-border rounded-xl overflow-hidden">
                <div className="grid grid-cols-12 gap-4 p-4 border-b border-border bg-muted/40 font-bold text-xs uppercase tracking-wider text-muted-foreground">
                    <div className="col-span-6">Source Name</div>
                    <div className="col-span-2 text-right">Amount (YTD)</div>
                    <div className="col-span-2 text-right">Contribution</div>
                    <div className="col-span-2 text-right">Growth</div>
                </div>

                <div className="divide-y divide-border">
                    {data.revenueStreams.map((stream, i) => (
                        <div key={i} className="grid grid-cols-12 gap-4 p-4 items-center hover:bg-muted/20 transition-colors group">
                            <div className="col-span-6">
                                <div className="font-bold text-foreground group-hover:text-primary transition-colors">{stream.source}</div>
                                <div className="text-xs text-muted-foreground">
                                    {stream.source.includes("Contract") || stream.source.includes("FC") ? "Professional Contract" :
                                        stream.source.includes("External") ? "Partner Integration" : "Direct Sales"}
                                </div>
                            </div>
                            <div className="col-span-2 text-right font-mono font-medium">
                                ${stream.amount.toLocaleString()}
                            </div>
                            <div className="col-span-2 flex items-center justify-end gap-2">
                                <div className="w-24 h-1.5 bg-muted rounded-full overflow-hidden">
                                    <div
                                        className="h-full bg-primary rounded-full"
                                        style={{ width: `${stream.percentage}%` }}
                                    />
                                </div>
                                <span className="text-xs font-bold text-muted-foreground w-8 text-right">{stream.percentage}%</span>
                            </div>
                            <div className="col-span-2 text-right">
                                {stream.growth !== 0 && (
                                    <span className={cn(
                                        "inline-flex items-center text-xs font-bold px-2 py-1 rounded-full",
                                        stream.growth > 0 ? "text-green-600 bg-green-500/10" : "text-red-600 bg-red-500/10"
                                    )}>
                                        {stream.growth > 0 ? <TrendingUp className="w-3 h-3 mr-1" /> : <TrendingDown className="w-3 h-3 mr-1" />}
                                        {Math.abs(stream.growth)}%
                                    </span>
                                )}
                                {stream.growth === 0 && <span className="text-xs text-muted-foreground">-</span>}
                            </div>
                        </div>
                    ))}
                </div>
            </div>
        </div>
    );
}
