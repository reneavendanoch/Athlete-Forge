"use client";

import { Bar, BarChart, ResponsiveContainer, XAxis, Tooltip, Cell, ReferenceLine } from "recharts";
import { Activity, Battery, TrendingUp, HeartPulse, Brain, AlertTriangle } from "lucide-react";

// Mock Data for Workload Analysis
const DATA = [
    { day: "M", load: 2.5, type: "training" },
    { day: "T", load: 3.0, type: "training" },
    { day: "W", load: 1.5, type: "recovery" },
    { day: "T", load: 4.0, type: "training" },
    { day: "F", load: 3.5, type: "training" },
    { day: "S", load: 0, type: "rest" },
    { day: "S", load: 0, type: "rest" },
];

const LIFESPAN_HOURS = 4850; // Total career hours logged

export function WorkloadAnalytics() {
    const weeklyLoad = DATA.reduce((acc, curr) => acc + curr.load, 0);
    const recoveryScore = 82; // Calculated from Biometrics + Sleep
    const recommendation = recoveryScore > 80 ? "PUSH DAY" : "ACTIVE RECOVERY";

    return (
        <div className="w-full bg-card border text-card-foreground rounded-2xl p-6 shadow-sm">

            {/* Header */}
            <div className="flex items-center justify-between mb-6">
                <div>
                    <h3 className="text-lg font-bold tracking-tight flex items-center gap-2">
                        <Brain className="w-5 h-5 text-primary" />
                        Recovery Engine
                    </h3>
                    <p className="text-xs text-muted-foreground">AI Analysis of Training Stress vs Capacity.</p>
                </div>

                {/* AI Recommendation Badge */}
                <div className={`px-4 py-1.5 rounded-full text-xs font-black tracking-wide border shadow-sm flex items-center gap-2 ${recoveryScore > 80
                    ? "bg-green-500/10 text-green-600 border-green-500/20"
                    : "bg-orange-500/10 text-orange-600 border-orange-500/20"
                    }`}>
                    {recoveryScore > 80 ? <TrendingUp className="w-3 h-3" /> : <Battery className="w-3 h-3" />}
                    {recommendation}
                </div>
            </div>

            {/* Metrics Grid */}
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-8">
                <div className="p-3 bg-muted/30 rounded-xl border border-transparent hover:border-border transition-colors">
                    <div className="text-[10px] text-muted-foreground uppercase tracking-widest font-semibold mb-1">This Week</div>
                    <div className="text-2xl font-black">{weeklyLoad}h</div>
                    <div className="text-xs text-green-500 font-medium">+12% vs avg</div>
                </div>
                <div className="p-3 bg-muted/30 rounded-xl border border-transparent hover:border-border transition-colors">
                    <div className="text-[10px] text-muted-foreground uppercase tracking-widest font-semibold mb-1">Pass 4 Wks</div>
                    <div className="text-2xl font-black">58h</div>
                    <div className="text-xs text-muted-foreground font-medium">Consistent</div>
                </div>
                <div className="p-3 bg-muted/30 rounded-xl border border-transparent hover:border-border transition-colors">
                    <div className="text-[10px] text-muted-foreground uppercase tracking-widest font-semibold mb-1">Lifespan</div>
                    <div className="text-2xl font-black">{LIFESPAN_HOURS.toLocaleString()}h</div>
                    <div className="text-xs text-primary font-medium">Pro Tier</div>
                </div>
                <div className="p-3 bg-muted/30 rounded-xl border border-transparent hover:border-border transition-colors">
                    <div className="text-[10px] text-muted-foreground uppercase tracking-widest font-semibold mb-1">Strain</div>
                    <div className="text-2xl font-black">14.2</div>
                    <div className="text-xs text-orange-500 font-medium">High Load</div>
                </div>
            </div>

            {/* Chart Area */}
            <div className="h-40 w-full relative">
                <ResponsiveContainer width="100%" height="100%">
                    <BarChart data={DATA}>
                        <XAxis
                            dataKey="day"
                            axisLine={false}
                            tickLine={false}
                            tick={{ fontSize: 10, fill: "var(--muted-foreground)" }}
                            dy={10}
                        />
                        <Tooltip
                            cursor={{ fill: 'var(--muted)', opacity: 0.2 }}
                            contentStyle={{ borderRadius: '12px', border: 'none', boxShadow: '0 10px 15px -3px rgba(0, 0, 0, 0.1)' }}
                        />
                        <ReferenceLine y={3} stroke="var(--destructive)" strokeDasharray="3 3" strokeOpacity={0.5} />
                        <Bar dataKey="load" radius={[4, 4, 4, 4]} barSize={20}>
                            {DATA.map((entry, index) => (
                                <Cell
                                    key={`cell-${index}`}
                                    fill={entry.load > 3 ? "var(--primary)" : "var(--muted-foreground)"}
                                    opacity={entry.load > 3 ? 1 : 0.3}
                                />
                            ))}
                        </Bar>
                    </BarChart>
                </ResponsiveContainer>

                {/* Warning Overlay for High Stress */}
                <div className="absolute top-0 right-0 p-2 opacity-50 pointer-events-none">
                    <div className="flex items-center gap-1 text-[10px] text-orange-500">
                        <AlertTriangle className="w-3 h-3" />
                        <span>Threshold Exceeded (Thu)</span>
                    </div>
                </div>
            </div>

            <div className="mt-4 pt-4 border-t text-xs text-muted-foreground flex justify-between items-center">
                <span>Based on ACWR (Acute:Chronic Workload Ratio)</span>
                <span className="font-bold">Next Rest: Saturday</span>
            </div>
        </div>
    );
}
