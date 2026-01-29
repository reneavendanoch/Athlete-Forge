"use client";

import { cn } from "@/lib/utils";

interface SimpleChartProps {
    data: { month: string; revenue: number; expenses: number }[];
    height?: number;
}

export function RevenueExpensesChart({ data, height = 300 }: SimpleChartProps) {
    const maxVal = Math.max(...data.map(d => Math.max(d.revenue, d.expenses))) * 1.1;

    return (
        <div className="w-full relative" style={{ height: `${height}px` }}>
            {/* Grid Lines */}
            <div className="absolute inset-0 flex flex-col justify-between text-xs text-muted-foreground font-mono">
                {[1, 0.75, 0.5, 0.25, 0].map((pct) => (
                    <div key={pct} className="relative w-full border-t border-border">
                        <span className="absolute -top-3 right-0 bg-background/50 px-1 text-[10px] text-muted-foreground">
                            ${(maxVal * pct / 1000).toFixed(1)}k
                        </span>
                    </div>
                ))}
            </div>

            {/* Bars Container */}
            <div className="absolute inset-0 flex items-end justify-between px-4 pt-4">
                {data.map((item, i) => {
                    const revH = (item.revenue / maxVal) * 100;
                    const expH = (item.expenses / maxVal) * 100;

                    return (
                        <div key={i} className="flex flex-col items-center justify-end h-full gap-1 w-full group relative">
                            {/* Tooltip */}
                            <div className="absolute bottom-full mb-2 opacity-0 group-hover:opacity-100 transition-opacity bg-card border border-border p-2 rounded-lg text-xs z-10 whitespace-nowrap pointer-events-none shadow-xl">
                                <div className="font-bold text-foreground mb-1">{item.month}</div>
                                <div className="text-green-500">Rev: ${item.revenue}k</div>
                                <div className="text-destructive">Exp: ${item.expenses}k</div>
                                <div className="text-muted-foreground pt-1 border-t border-border mt-1">Profit: ${item.revenue - item.expenses}k</div>
                            </div>

                            {/* Revenue Bar */}
                            <div
                                className="w-2 md:w-4 bg-green-500 rounded-t-sm hover:bg-green-400 transition-all relative overflow-hidden"
                                style={{ height: `${revH}%` }}
                            >
                                <div className="absolute inset-0 bg-gradient-to-t from-black/50 to-transparent pointer-events-none" />
                            </div>

                            {/* Expenses Bar (Overlaid or Side-by-Side? Let's do Side-by-Side for clarity) */}
                            {/* Actually better visually to stack or group. Let's group. */}
                            <div
                                className="w-2 md:w-4 bg-red-500/50 rounded-t-sm hover:bg-red-500/80 transition-all absolute bottom-0 -right-1 md:right-1"
                                style={{ height: `${expH}%` }}
                            />

                            {/* Label */}
                            <span className="mt-2 text-[10px] text-muted-foreground uppercase font-bold">{item.month}</span>
                        </div>
                    );
                })}
            </div>
        </div>
    );
}
