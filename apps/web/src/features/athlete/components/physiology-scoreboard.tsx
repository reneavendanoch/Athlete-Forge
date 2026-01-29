"use client";

import { useState } from "react";
import { Activity, Zap, Heart, Dumbbell, Brain, TrendingUp, Edit2, Check } from "lucide-react";
import { cn } from "@/lib/utils";
import { PhysiologyRadarChart } from "./physiology-radar-chart";

const INITIAL_METRICS = [
    { label: "Strength", value: 95, icon: Dumbbell, color: "text-blue-500", bg: "bg-blue-500/10", border: "border-blue-500/20" },
    { label: "Endurance", value: 88, icon: Activity, color: "text-orange-500", bg: "bg-orange-500/10", border: "border-orange-500/20" },
    { label: "Recovery", value: 92, icon: Heart, color: "text-red-500", bg: "bg-red-500/10", border: "border-red-500/20" },
    { label: "Mobility", value: 85, icon: Zap, color: "text-yellow-500", bg: "bg-yellow-500/10", border: "border-yellow-500/20" },
    { label: "Cognitive", value: 90, icon: Brain, color: "text-purple-500", bg: "bg-purple-500/10", border: "border-purple-500/20" },
];

export function PhysiologyScoreboard() {
    const [metrics, setMetrics] = useState(INITIAL_METRICS);
    const [isEditing, setIsEditing] = useState(false);

    const handleValueChange = (label: string, newValue: number) => {
        setMetrics(prev => prev.map(m => m.label === label ? { ...m, value: newValue } : m));
    };

    const averageScore = Math.round(metrics.reduce((acc, curr) => acc + curr.value, 0) / metrics.length);

    return (
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
            {/* Variables & Chart Section (Left - 2 Cols) */}
            <div className="md:col-span-2 bg-card border rounded-3xl p-5 shadow-sm flex flex-col">
                <div className="flex items-center justify-between mb-4">
                    <h3 className="text-lg font-black tracking-tight flex items-center gap-2">
                        <Activity className="w-5 h-5 text-primary" />
                        Physiology Variables
                    </h3>
                    <div className="flex items-center gap-3">
                        <button
                            onClick={() => setIsEditing(!isEditing)}
                            className={cn(
                                "flex items-center gap-1.5 px-3 py-1 rounded-lg text-[10px] font-bold transition-all",
                                isEditing ? "bg-primary text-primary-foreground" : "bg-muted text-muted-foreground hover:bg-muted/80"
                            )}
                        >
                            {isEditing ? <Check className="w-3 h-3" /> : <Edit2 className="w-3 h-3" />}
                            {isEditing ? "Done" : "Update"}
                        </button>
                    </div>
                </div>

                <div className="flex flex-col md:flex-row gap-2 items-center">
                    {/* Web Chart */}
                    <div className="w-full md:w-1/2">
                        <PhysiologyRadarChart metrics={metrics} />
                    </div>

                    {/* Metrics Grid */}
                    <div className="w-full md:w-1/2 grid grid-cols-2 gap-3 pr-2">
                        {metrics.map((m) => (
                            <div key={m.label} className={cn("relative flex flex-col items-center justify-center p-3 rounded-xl border transition-all min-h-[100px]", m.bg, m.border, isEditing ? "ring-2 ring-primary/20 scale-105" : "hover:scale-105")}>
                                <m.icon className={cn("w-5 h-5 mb-2", m.color)} />
                                <div className="text-2xl font-black">{m.value}</div>
                                <div className="text-[10px] font-bold uppercase tracking-wider text-muted-foreground mb-2">{m.label}</div>

                                {isEditing && (
                                    <input
                                        type="range"
                                        min="0"
                                        max="100"
                                        value={m.value}
                                        onChange={(e) => handleValueChange(m.label, parseInt(e.target.value))}
                                        className="w-full h-1.5 bg-background/50 rounded-full appearance-none cursor-pointer accent-primary"
                                    />
                                )}
                            </div>
                        ))}
                    </div>
                </div>
            </div>

            {/* Score Card (Right - 1 Col) */}
            <div className="md:col-span-1 bg-gradient-to-br from-primary/10 to-primary/5 rounded-3xl p-6 border border-primary/20 shadow-lg flex flex-col items-center justify-center text-center relative overflow-hidden group min-h-[300px]">
                <div className="absolute inset-0 bg-primary/5 scale-0 group-hover:scale-150 transition-transform duration-700 rounded-full blur-3xl" />

                <h3 className="font-bold text-lg mb-2 text-primary relative z-10">Total Score</h3>
                <div className="relative z-10 flex items-center justify-center w-32 h-32 rounded-full border-8 border-primary/20 mb-4 bg-background/50 backdrop-blur-sm">
                    <div className="flex flex-col items-center">
                        <span className="text-5xl font-black text-foreground">{averageScore}</span>
                        <span className="text-xs font-bold text-muted-foreground">/ 100</span>
                    </div>
                </div>
                <div className="relative z-10 text-xs font-medium text-muted-foreground">
                    Based on <span className="text-primary font-bold">5</span> Key Metrics
                </div>
                <div className="mt-4 px-4 py-1.5 bg-background/60 rounded-full text-[10px] font-bold border border-primary/10 shadow-sm relative z-10 text-primary">
                    {averageScore > 90 ? "ELITE TIER" : averageScore > 80 ? "PRO TIER" : "DEVELOPMENT"}
                </div>
            </div>
        </div>
    );
}
