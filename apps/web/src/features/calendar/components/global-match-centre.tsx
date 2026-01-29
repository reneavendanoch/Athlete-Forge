"use client";

import { useState } from "react";
import { DateStrip } from "./date-strip";
import { MatchCard } from "./match-card";
import { GLOBAL_EVENTS } from "../data/mock-global-events";
import { Filter, Search, SlidersHorizontal } from "lucide-react";

export function GlobalMatchCentre() {
    const [selectedDate, setSelectedDate] = useState(new Date());
    const [searchQuery, setSearchQuery] = useState("");
    const [activeFilter, setActiveFilter] = useState<'all' | 'live' | 'upcoming'>('all');

    // Filter Logic
    const filteredEvents = GLOBAL_EVENTS.filter(ev => {
        // 1. Text Search
        if (searchQuery) {
            const q = searchQuery.toLowerCase();
            if (!ev.title.toLowerCase().includes(q) &&
                !ev.league.toLowerCase().includes(q) &&
                !ev.homeTeam?.name.toLowerCase().includes(q) &&
                !ev.awayTeam?.name.toLowerCase().includes(q)) {
                return false;
            }
        }

        // 2. Status Filter
        if (activeFilter === 'live' && ev.status !== 'live') return false;

        // 3. Date Filter (Simplified for Demo: Show Live always, else match date)
        if (activeFilter !== 'live' && !searchQuery) {
            const isSameDay = ev.dateObj.getDate() === selectedDate.getDate() &&
                ev.dateObj.getMonth() === selectedDate.getMonth();

            // In a real app, we'd query by date range. 
            // For this mock, we will show everything if the date matches OR if it's 'Live'
            if (!isSameDay && ev.status !== 'live') return false;
        }

        return true;
    });

    return (
        <section className="min-h-screen bg-slate-950 flex flex-col">
            {/* 1. Header & Navigation */}
            <div className="bg-[#0A0F1C] border-b border-white/10 pt-20 pb-0">
                <div className="container mx-auto px-4 mb-6 flex flex-col md:flex-row items-center justify-between gap-6">
                    <div>
                        <h1 className="text-3xl md:text-5xl font-black text-white tracking-tighter mb-2">
                            MATCH CENTRE
                        </h1>
                        <p className="text-slate-400 text-sm md:text-base max-w-xl">
                            Live coverage, fixtures, and results from the world's top competitions.
                        </p>
                    </div>

                    {/* Search Bar */}
                    <div className="w-full md:w-96 relative group">
                        <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-white/30 group-focus-within:text-indigo-400 transition-colors" />
                        <input
                            type="text"
                            placeholder="Search teams, leagues..."
                            className="w-full pl-10 pr-4 py-3 bg-white/5 border border-white/10 rounded-xl text-white placeholder:text-white/20 focus:ring-2 focus:ring-indigo-500/50 focus:border-indigo-500/50 transition-all font-mono text-sm"
                            value={searchQuery}
                            onChange={(e) => setSearchQuery(e.target.value)}
                        />
                    </div>
                </div>

                <DateStrip selectedDate={selectedDate} onSelectDate={setSelectedDate} />
            </div>

            <div className="flex-1 container mx-auto px-4 py-8 grid grid-cols-1 lg:grid-cols-4 gap-8">
                {/* 2. Sidebar Filters (Left) */}
                <div className="lg:col-span-1 space-y-8">
                    {/* Status Filter */}
                    <div className="bg-white/5 rounded-2xl p-6 border border-white/5">
                        <h3 className="text-xs font-bold text-white/50 uppercase tracking-widest mb-4 flex items-center gap-2">
                            <SlidersHorizontal className="w-3 h-3" /> Status
                        </h3>
                        <div className="space-y-2">
                            {(['all', 'live', 'upcoming'] as const).map(f => (
                                <button
                                    key={f}
                                    onClick={() => setActiveFilter(f)}
                                    className={`w-full flex items-center justify-between px-3 py-2 rounded-lg text-sm font-bold transition-colors ${activeFilter === f ? 'bg-indigo-600 text-white shadow-lg' : 'text-slate-400 hover:text-white hover:bg-white/5'}`}
                                >
                                    <span className="capitalize">{f}</span>
                                    {f === 'live' && <span className="w-2 h-2 rounded-full bg-red-500 animate-pulse" />}
                                </button>
                            ))}
                        </div>
                    </div>

                    {/* League Checkboxes (Demo) */}
                    <div className="bg-white/5 rounded-2xl p-6 border border-white/5">
                        <h3 className="text-xs font-bold text-white/50 uppercase tracking-widest mb-4 flex items-center gap-2">
                            <Filter className="w-3 h-3" /> Competitions
                        </h3>
                        <div className="space-y-3">
                            {['Premier League', 'NBA', 'NFL', 'Formula 1', 'UFC'].map(league => (
                                <label key={league} className="flex items-center gap-3 group cursor-pointer">
                                    <div className="w-4 h-4 rounded border border-white/20 bg-black/20 group-hover:border-indigo-400 transition-colors flex items-center justify-center">
                                        {/* Fake checkbox state */}
                                    </div>
                                    <span className="text-sm text-slate-400 group-hover:text-white transition-colors">{league}</span>
                                </label>
                            ))}
                        </div>
                    </div>
                </div>

                {/* 3. Match Feed (Center/Right) */}
                <div className="lg:col-span-3 space-y-6">
                    {filteredEvents.length === 0 ? (
                        <div className="flex flex-col items-center justify-center py-20 text-center border-2 border-dashed border-white/10 rounded-3xl bg-white/[0.02]">
                            <div className="w-16 h-16 rounded-full bg-white/5 flex items-center justify-center mb-4">
                                <Search className="w-6 h-6 text-white/20" />
                            </div>
                            <h3 className="text-xl font-bold text-white mb-2">No matches found</h3>
                            <p className="text-slate-500 max-w-xs">
                                Try adjusting your filters or selecting a different date.
                            </p>
                            <button
                                onClick={() => { setSearchQuery(''); setActiveFilter('all'); }}
                                className="mt-6 px-4 py-2 bg-indigo-600 hover:bg-indigo-500 text-white rounded-lg font-bold text-xs uppercase tracking-wider transition-colors"
                            >
                                Clear all filters
                            </button>
                        </div>
                    ) : (
                        filteredEvents.map(event => (
                            <MatchCard key={event.id} event={event} />
                        ))
                    )}
                </div>
            </div>
        </section>
    );
}
