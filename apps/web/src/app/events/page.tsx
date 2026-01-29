"use client";

import { useState } from "react";
import { MainNav } from "@/components/layout/main-nav";
import { SiteFooter } from "@/components/layout/footer";
import { GlobalMatchCentre } from "@/features/calendar/components/global-match-centre";
import { WorldPulseMap } from "@/features/calendar/components/world-pulse-map";
import { UniversalSportsCalendar } from "@/features/calendar/components/universal-calendar";
import { Calendar, Globe, Trophy } from "lucide-react";
import { cn } from "@/lib/utils";

export default function WorldPulsePage() {
    const [activeTab, setActiveTab] = useState<'matches' | 'calendar'>('matches');

    return (
        <div className="min-h-screen bg-slate-950 font-sans">
            <MainNav />

            <main className="min-h-screen">
                {/* Page Header */}
                <div className="bg-[#0A0F1C] border-b border-white/10 pt-8 pb-8">
                    <div className="container mx-auto px-4">
                        <div className="mb-8">
                            <h1 className="text-4xl md:text-7xl font-black text-transparent bg-clip-text bg-gradient-to-r from-white via-indigo-200 to-indigo-400 tracking-tighter mb-4 drop-shadow-[0_0_25px_rgba(99,102,241,0.3)]">
                                WORLD PULSE
                            </h1>
                            <p className="text-slate-400 max-w-2xl text-lg">
                                Global Intelligence Platform. Real-time operations, live events, and strategic planning.
                            </p>
                        </div>

                        {/* HERO: World Pulse Map (Always Visible) */}
                        <div className="mb-12">
                            <WorldPulseMap />
                        </div>

                        {/* Tab Navigation */}
                        <div className="flex items-center gap-8 border-b border-white/5 mb-8">
                            {[
                                { id: 'matches', label: 'Events Center', icon: Trophy },
                                { id: 'calendar', label: 'Universal Calendar', icon: Calendar },
                            ].map((tab) => (
                                <button
                                    key={tab.id}
                                    onClick={() => setActiveTab(tab.id as any)}
                                    className={cn(
                                        "flex items-center gap-2 pb-4 text-sm font-bold uppercase tracking-wider transition-colors relative",
                                        activeTab === tab.id ? "text-white" : "text-white/40 hover:text-white/70"
                                    )}
                                >
                                    <tab.icon className="w-4 h-4" />
                                    {tab.label}
                                    {activeTab === tab.id && (
                                        <div className="absolute bottom-0 left-0 w-full h-0.5 bg-indigo-500 shadow-[0_0_10px_rgba(99,102,241,0.5)]" />
                                    )}
                                </button>
                            ))}
                        </div>
                    </div>
                </div>

                {/* Tab Content */}
                <div className="container mx-auto px-4 pb-12">
                    {activeTab === 'matches' && <GlobalMatchCentre />}

                    {activeTab === 'calendar' && (
                        <div className="py-4">
                            <UniversalSportsCalendar />
                        </div>
                    )}
                </div>
            </main>

            <SiteFooter />
        </div>
    );
}
