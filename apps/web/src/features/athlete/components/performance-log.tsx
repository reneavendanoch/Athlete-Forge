"use client";

import { Trophy, ClipboardCheck, Swords, Target, Plus, TrendingUp, Calendar, ChevronRight } from "lucide-react";
import { cn } from "@/lib/utils";

// Mock Data for Performance Events
const EVENTS = [
    { type: "Championship", title: "Regional Finals", date: "2 days ago", result: "Gold Medal", impact: "+5.0", icon: Trophy, color: "text-amber-500", bg: "bg-amber-500/10", border: "border-amber-500/20" },
    { type: "Match", title: "vs. Texas Tech", date: "5 days ago", result: "Win 3-1 (MVP)", impact: "+3.2", icon: Swords, color: "text-blue-500", bg: "bg-blue-500/10", border: "border-blue-500/20" },
    { type: "Bio-Test", title: "Vertical Jump Max", date: "1 week ago", result: "32.5\" (PR)", impact: "+1.8", icon: ClipboardCheck, color: "text-emerald-500", bg: "bg-emerald-500/10", border: "border-emerald-500/20" },
    { type: "Tryout", title: "National Team Camp", date: "2 weeks ago", result: "Shortlisted", impact: "+4.5", icon: Target, color: "text-purple-500", bg: "bg-purple-500/10", border: "border-purple-500/20" },
];

export function PerformanceLog() {
    return (
        <div className="bg-card border rounded-2xl p-6 shadow-sm relative overflow-hidden h-full flex flex-col">
            <div className="flex items-center justify-between mb-6">
                <div>
                    <h3 className="font-bold text-lg flex items-center gap-2">
                        <TrendingUp className="w-5 h-5 text-primary" />
                        Performance Log
                    </h3>
                    <p className="text-xs text-muted-foreground">High-impact events affecting Athlete Score</p>
                </div>
                <button className="h-8 w-8 rounded-full bg-primary/10 flex items-center justify-center text-primary hover:bg-primary/20 transition-colors">
                    <Plus className="w-4 h-4" />
                </button>
            </div>

            <div className="flex-1 space-y-3">
                {EVENTS.map((event, i) => (
                    <div key={i} className="flex items-center gap-3 p-3 rounded-xl bg-muted/30 border border-transparent hover:border-border transition-all cursor-pointer group">
                        {/* Icon Box */}
                        <div className={cn("w-10 h-10 rounded-lg flex items-center justify-center shrink-0 border", event.bg, event.color, event.border)}>
                            <event.icon className="w-5 h-5" />
                        </div>

                        {/* Details */}
                        <div className="flex-1 min-w-0">
                            <div className="flex items-center justify-between mb-1">
                                <h4 className="font-semibold text-sm truncate pr-2 group-hover:text-primary transition-colors">{event.title}</h4>
                                <span className={cn("text-[10px] font-black px-1.5 py-0.5 rounded-full bg-background border shadow-sm", event.impact.startsWith('+') ? "text-green-600" : "text-red-600")}>
                                    {event.impact}
                                </span>
                            </div>
                            <div className="flex items-center justify-between">
                                <span className="text-xs text-muted-foreground font-medium">{event.type} • <span className="text-foreground">{event.result}</span></span>
                                <span className="text-[10px] text-muted-foreground flex items-center gap-1">
                                    <Calendar className="w-3 h-3" /> {event.date}
                                </span>
                            </div>
                        </div>

                        <ChevronRight className="w-4 h-4 text-muted-foreground/30 group-hover:text-muted-foreground transition-colors" />
                    </div>
                ))}
            </div>

            {/* Footer */}
            <div className="mt-5 pt-4 border-t flex justify-between items-center bg-muted/20 -mx-6 -mb-6 p-4">
                <div className="flex flex-col">
                    <span className="text-[10px] uppercase font-bold text-muted-foreground tracking-wider">30 Day Impact</span>
                    <span className="text-sm font-black text-green-600">+14.5 pts</span>
                </div>
                <button className="text-xs font-bold text-primary hover:underline">View All History</button>
            </div>
        </div>
    );
}
