"use client";

import { useState } from "react";
import {
    Trophy,
    Medal,
    Plus,
    TrendingUp,
    Target,
    Zap,
    Calendar,
    Award,
    Star,
    ChevronRight,
    Search
} from "lucide-react";
import { cn } from "@/lib/utils";
import { AchievementVault } from "@/features/athlete/components/achievement-vault";

// Mock Personal Bests
const PERSONAL_BESTS = [
    { id: '1', title: 'Vertical Jump', value: '34"', date: 'Oct 2024', trend: '+2.5"', color: 'text-green-500' },
    { id: '2', title: 'Spike Speed', value: '112 km/h', date: 'Dec 2024', trend: '+4 km/h', color: 'text-green-500' },
    { id: '3', title: 'Block Reach', value: '315 cm', date: 'Sep 2024', trend: 'Equal', color: 'text-muted-foreground' },
    { id: '4', title: 'Yo-Yo Test', value: 'Level 18.2', date: 'Nov 2024', trend: '+1.1', color: 'text-green-500' },
];

export function AchievementsModule() {
    return (
        <div className="space-y-6 animate-in fade-in slide-in-from-bottom-4 duration-700">

            {/* Top Grid */}
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">

                {/* Visual Improvement Tracker */}
                <div className="lg:col-span-1 space-y-4">
                    <div className="bg-card border rounded-2xl p-6 shadow-sm">
                        <div className="flex items-center justify-between mb-6">
                            <h3 className="font-bold text-lg flex items-center gap-2">
                                <TrendingUp className="w-5 h-5 text-primary" />
                                Personal Bests
                            </h3>
                            <button className="text-primary hover:bg-primary/10 p-2 rounded-full transition-colors">
                                <Plus className="w-4 h-4" />
                            </button>
                        </div>

                        <div className="space-y-4">
                            {PERSONAL_BESTS.map((pb) => (
                                <div key={pb.id} className="flex items-center justify-between p-3 bg-muted/30 rounded-xl hover:bg-muted/50 transition-colors cursor-pointer group">
                                    <div className="flex items-center gap-3">
                                        <div className="bg-background p-2 rounded-lg border shadow-sm">
                                            <Zap className="w-4 h-4 text-yellow-500" />
                                        </div>
                                        <div>
                                            <p className="font-medium text-sm">{pb.title}</p>
                                            <p className="text-xs text-muted-foreground">{pb.date}</p>
                                        </div>
                                    </div>
                                    <div className="text-right">
                                        <p className="font-black text-lg">{pb.value}</p>
                                        <p className={cn("text-xs font-bold", pb.color)}>{pb.trend}</p>
                                    </div>
                                </div>
                            ))}
                        </div>

                        <button className="w-full mt-4 text-sm font-medium text-muted-foreground hover:text-primary flex items-center justify-center gap-1 py-2">
                            View All Logged Metrics <ChevronRight className="w-4 h-4" />
                        </button>
                    </div>

                    <div className="bg-gradient-to-br from-indigo-600 to-purple-700 rounded-2xl p-6 text-white shadow-xl relative overflow-hidden group">
                        <div className="absolute top-0 right-0 w-32 h-32 bg-white/10 rounded-full blur-3xl -mr-10 -mt-10" />
                        <h3 className="font-bold text-lg relative z-10 mb-2">Next Milestone</h3>
                        <p className="text-indigo-100/80 text-sm relative z-10 mb-6">You are 350 points away from "National Elite" status.</p>

                        <div className="relative z-10">
                            <div className="flex justify-between text-xs font-bold mb-1 uppercase tracking-wider opacity-80">
                                <span>Progress</span>
                                <span>82%</span>
                            </div>
                            <div className="h-2 bg-black/20 rounded-full overflow-hidden">
                                <div className="h-full bg-white w-[82%]" />
                            </div>
                        </div>
                    </div>
                </div>

                {/* Trophy Vault (Main) */}
                <div className="lg:col-span-2 flex flex-col h-full min-h-[500px]">
                    <AchievementVault />

                    {/* Add Achievement Action (Overlay logic would go here, simplified as visual) */}
                    <div className="mt-4 flex justify-end">
                        <button className="bg-primary text-primary-foreground font-bold py-2.5 px-6 rounded-xl hover:bg-primary/90 transition-all shadow-md flex items-center gap-2">
                            <Plus className="w-4 h-4" />
                            Add New Achievement
                        </button>
                    </div>
                </div>

            </div>

        </div>
    );
}
