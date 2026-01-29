"use client";

import { useState } from "react";
import { Trophy, Activity, Dumbbell, Target, Waves, Crown, Bike, PersonStanding, Flame, Medal } from "lucide-react";
import { cn } from "@/lib/utils";
import Link from "next/link";

const SPORTS = [
    { name: "Soccer", count: "12,405", icon: Trophy, color: "text-emerald-500", bg: "bg-emerald-500/10" },
    { name: "Basketball", count: "8,203", icon: Crown, color: "text-orange-500", bg: "bg-orange-500/10" },
    { name: "Tennis", count: "3,100", icon: Activity, color: "text-yellow-500", bg: "bg-yellow-500/10" },
    { name: "Volleyball", count: "4,500", icon: Waves, color: "text-blue-500", bg: "bg-blue-500/10" },
    { name: "Baseball", count: "2,200", icon: Target, color: "text-red-500", bg: "bg-red-500/10" },
    { name: "Athletics", count: "1,800", icon: Dumbbell, color: "text-purple-500", bg: "bg-purple-500/10" },
    { name: "Cycling", count: "1,200", icon: Bike, color: "text-sky-500", bg: "bg-sky-500/10" },
    { name: "Golf", count: "950", icon: PersonStanding, color: "text-green-600", bg: "bg-green-500/10" },
];

const LEAGUES = [
    { name: "Premier League", count: "Active Season", icon: "⚽️" },
    { name: "NBA", count: "In Playoffs", icon: "🏀" },
    { name: "NFL", count: "Off-Season", icon: "🏈" },
    { name: "UFC", count: "Fight Night", icon: "🥊" },
    { name: "F1", count: "Race Week", icon: "🏎️" },
    { name: "ATP/WTA", count: "Grand Slam", icon: "🎾" },
];

const FEATURED_ATHLETES = [
    { name: "Trending", icon: Flame, color: "text-red-500" },
    { name: "Top Rated", icon: Crown, color: "text-yellow-500" },
    { name: "New Pros", icon: Medal, color: "text-blue-500" },
    { name: "Verfied", icon: Trophy, color: "text-emerald-500" },
];

export function BrowseCategories() {
    const [activeTab, setActiveTab] = useState<'sports' | 'leagues' | 'athletes'>('sports');

    return (
        <section className="py-8 bg-background border-b">
            <div className="container mx-auto px-4">
                <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 mb-6">
                    <h2 className="text-xl font-bold">Browse Marketplace</h2>

                    {/* Tabs */}
                    <div className="flex bg-muted/50 p-1 rounded-lg self-start">
                        <button
                            onClick={() => setActiveTab('sports')}
                            className={cn("px-4 py-1.5 text-sm font-medium rounded-md transition-all", activeTab === 'sports' ? "bg-background shadow-sm text-foreground" : "text-muted-foreground hover:text-foreground")}
                        >
                            By Sport
                        </button>
                        <button
                            onClick={() => setActiveTab('leagues')}
                            className={cn("px-4 py-1.5 text-sm font-medium rounded-md transition-all", activeTab === 'leagues' ? "bg-background shadow-sm text-foreground" : "text-muted-foreground hover:text-foreground")}
                        >
                            By League
                        </button>
                        <button
                            onClick={() => setActiveTab('athletes')}
                            className={cn("px-4 py-1.5 text-sm font-medium rounded-md transition-all", activeTab === 'athletes' ? "bg-background shadow-sm text-foreground" : "text-muted-foreground hover:text-foreground")}
                        >
                            By Athlete Type
                        </button>
                    </div>
                </div>

                {/* Content Area */}
                <div className="min-h-[180px]">

                    {activeTab === 'sports' && (
                        <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-8 gap-3 animate-in fade-in slide-in-from-bottom-2 duration-300">
                            {SPORTS.map((cat) => (
                                <Link
                                    href={`/sport/${cat.name.toLowerCase().replace(/ /g, '-')}`}
                                    key={cat.name}
                                >
                                    <div className="group flex flex-col items-center justify-center bg-muted/30 hover:bg-muted/60 border border-transparent hover:border-border rounded-xl p-4 text-center cursor-pointer transition-all h-full">
                                        <div className={cn("w-10 h-10 rounded-full flex items-center justify-center mb-2 transition-transform group-hover:scale-110", cat.bg)}>
                                            <cat.icon className={cn("w-5 h-5", cat.color)} />
                                        </div>
                                        <span className="font-semibold text-sm">{cat.name}</span>
                                        <span className="text-[10px] text-muted-foreground">{cat.count}</span>
                                    </div>
                                </Link>
                            ))}
                        </div>
                    )}

                    {activeTab === 'leagues' && (
                        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-3 animate-in fade-in slide-in-from-bottom-2 duration-300">
                            {LEAGUES.map((league) => (
                                <div key={league.name} className="group flex items-center gap-3 bg-muted/30 hover:bg-muted/60 border border-transparent hover:border-primary/20 rounded-xl p-3 cursor-pointer transition-all">
                                    <span className="text-2xl group-hover:scale-110 transition-transform">{league.icon}</span>
                                    <div className="text-left">
                                        <div className="font-bold text-sm leading-tight group-hover:text-primary transition-colors">{league.name}</div>
                                        <div className="text-[10px] text-muted-foreground font-medium uppercase tracking-wide">{league.count}</div>
                                    </div>
                                </div>
                            ))}
                        </div>
                    )}

                    {activeTab === 'athletes' && (
                        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 animate-in fade-in slide-in-from-bottom-2 duration-300">
                            {FEATURED_ATHLETES.map((type) => (
                                <div key={type.name} className="flex items-center gap-4 bg-muted/30 hover:bg-muted/60 border border-transparent hover:border-border rounded-xl p-4 cursor-pointer transition-all">
                                    <div className={cn("w-12 h-12 rounded-full bg-background flex items-center justify-center shadow-sm")}>
                                        <type.icon className={cn("w-6 h-6", type.color)} />
                                    </div>
                                    <div className="flex flex-col text-left">
                                        <span className="font-bold text-lg">{type.name}</span>
                                        <span className="text-xs text-muted-foreground">View Listing &rarr;</span>
                                    </div>
                                </div>
                            ))}
                        </div>
                    )}
                </div>
            </div>
        </section>
    );
}
