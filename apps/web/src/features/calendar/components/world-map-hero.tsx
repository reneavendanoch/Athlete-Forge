
"use client";

import { WorldPulseMap } from "./world-pulse-map";
import { Globe, Search, Map } from "lucide-react";
import { useState } from "react";

import { UniversalSportsCalendar } from "./universal-calendar";

export function WorldMapHero() {
    const [searchQuery, setSearchQuery] = useState("");

    return (
        <section className="relative w-full bg-slate-950 border-y border-white/10 overflow-hidden group">

            {/* Background Glows for Ambience - Using Primary/Secondary for brand consistency */}
            <div className="absolute top-0 left-1/4 w-[500px] h-[500px] bg-indigo-500/20 rounded-full blur-[128px] pointer-events-none" />
            <div className="absolute bottom-0 right-1/4 w-[400px] h-[400px] bg-purple-500/20 rounded-full blur-[128px] pointer-events-none" />

            <div className="container mx-auto px-4 py-16 md:py-20 relative z-10">
                {/* Header Section */}
                <div className="flex flex-col md:flex-row items-center justify-between mb-10 gap-6">
                    <div className="text-center md:text-left">
                        <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-indigo-500/10 border border-indigo-500/20 text-indigo-300 text-[10px] font-black uppercase tracking-[0.2em] mb-4 shadow-[0_0_15px_rgba(99,102,241,0.3)]">
                            <Globe className="w-3 h-3 text-indigo-400 animate-pulse" /> Global Intelligence Platform
                        </div>
                        <h2 className="text-5xl md:text-7xl font-black text-transparent bg-clip-text bg-gradient-to-r from-white via-indigo-200 to-indigo-400 tracking-tighter drop-shadow-[0_0_25px_rgba(99,102,241,0.3)]">
                            WORLD PULSE
                        </h2>
                    </div>

                    {/* Search Module */}
                    <div className="w-full md:w-auto min-w-[350px] relative group/search">
                        <div className="absolute inset-y-0 left-4 flex items-center pointer-events-none">
                            <Search className="w-4 h-4 text-indigo-300/50 group-focus-within/search:text-indigo-400 transition-colors" />
                        </div>
                        <input
                            type="text"
                            placeholder="SEARCH INTELLIGENCE..."
                            className="w-full pl-11 pr-4 py-4 bg-white/5 border border-white/10 rounded-2xl shadow-inner text-white placeholder:text-white/20 focus:ring-2 focus:ring-indigo-500/50 focus:border-indigo-500/50 transition-all font-mono text-sm uppercase tracking-wider backdrop-blur-sm"
                            value={searchQuery}
                            onChange={(e) => setSearchQuery(e.target.value)}
                        />
                        <div className="absolute inset-y-0 right-4 flex items-center pointer-events-none">
                            <span className="text-[9px] font-black text-white/30 border border-white/10 px-1.5 py-0.5 rounded bg-white/5">CMD K</span>
                        </div>
                    </div>
                </div>

                {/* THE CONSOLE GRID */}
                <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 h-[800px] lg:h-[600px]">

                    {/* Main Visualization: MAP (Spans 2 cols) */}
                    <div className="lg:col-span-2 relative flex flex-col h-full rounded-3xl overflow-hidden border border-white/10 bg-black/40 backdrop-blur-xl shadow-2xl">
                        <WorldPulseMap searchQuery={searchQuery} />

                        {/* Stats Overlay integrated into Map bottom - UPDATED VISUALS */}
                        <div className="absolute bottom-0 left-0 right-0 h-24 bg-gradient-to-t from-black via-black/80 to-transparent flex items-end pb-6 px-8 gap-12 pointer-events-none">
                            <div className="flex flex-col">
                                <span className="text-4xl font-black text-white leading-none drop-shadow-[0_0_10px_rgba(255,255,255,0.5)]">42</span>
                                <span className="text-[9px] font-black uppercase text-indigo-400 tracking-[0.2em] mt-1">Live Events</span>
                            </div>
                            <div className="flex flex-col">
                                <span className="text-4xl font-black text-transparent bg-clip-text bg-gradient-to-br from-indigo-400 to-purple-400 leading-none filter drop-shadow-[0_0_10px_rgba(99,102,241,0.3)]">18</span>
                                <span className="text-[9px] font-black uppercase text-indigo-400 tracking-[0.2em] mt-1">Active Leagues</span>
                            </div>
                            <div className="flex flex-col">
                                <span className="text-4xl font-black text-white/80 leading-none">2.4B</span>
                                <span className="text-[9px] font-black uppercase text-indigo-400 tracking-[0.2em] mt-1">Reach</span>
                            </div>
                        </div>
                    </div>

                    {/* Side Panel: CALENDAR */}
                    <div className="lg:col-span-1 h-full rounded-2xl overflow-hidden border border-border bg-[#0A0F1C] shadow-2xl flex flex-col">
                        <UniversalSportsCalendar />
                    </div>

                </div>
            </div>
        </section>
    );
}
