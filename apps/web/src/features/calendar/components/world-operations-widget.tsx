"use client";

import { useState } from "react";
import { WorldPulseMap } from "./world-pulse-map";
import { InfiniteTimeline } from "./infinite-timeline";
import { EventHorizon } from "./event-horizon";
import { Globe, Calendar, Ticket, ArrowRight, LayoutGrid, Map as MapIcon, Clock } from "lucide-react";
import { cn } from "@/lib/utils";
import Link from "next/link";

type ViewMode = 'map' | 'timeline' | 'grid';

export function WorldOperationsWidget() {
    const [viewMode, setViewMode] = useState<ViewMode>('map');

    return (
        <section className="py-12 bg-background relative z-10">
            <div className="container mx-auto px-4">

                {/* Module Container */}
                <div className="bg-[#0A0F1C] border border-white/10 rounded-2xl overflow-hidden shadow-2xl flex flex-col md:flex-row min-h-[600px]">

                    {/* Left Sidebar: Controls & Context */}
                    <div className="w-full md:w-64 bg-black/40 border-r border-white/5 p-6 flex flex-col justify-between shrink-0">
                        <div>
                            <div className="flex items-center gap-2 mb-8">
                                <div className="p-2 bg-primary/20 rounded-lg">
                                    <Globe className="w-5 h-5 text-primary" />
                                </div>
                                <div>
                                    <h2 className="font-bold text-white text-sm leading-none">Global Ops</h2>
                                    <span className="text-[10px] text-white/40 uppercase tracking-widest font-mono">Ticket Center</span>
                                </div>
                            </div>

                            <div className="space-y-2">
                                <button
                                    onClick={() => setViewMode('map')}
                                    className={cn(
                                        "w-full text-left px-4 py-3 rounded-xl text-sm font-medium transition-all flex items-center gap-3",
                                        viewMode === 'map' ? "bg-white/10 text-white shadow-inner" : "text-white/40 hover:text-white hover:bg-white/5"
                                    )}
                                >
                                    <MapIcon className="w-4 h-4" /> Live Map
                                </button>
                                <button
                                    onClick={() => setViewMode('timeline')}
                                    className={cn(
                                        "w-full text-left px-4 py-3 rounded-xl text-sm font-medium transition-all flex items-center gap-3",
                                        viewMode === 'timeline' ? "bg-white/10 text-white shadow-inner" : "text-white/40 hover:text-white hover:bg-white/5"
                                    )}
                                >
                                    <Clock className="w-4 h-4" /> Schedule
                                </button>
                                <button
                                    onClick={() => setViewMode('grid')}
                                    className={cn(
                                        "w-full text-left px-4 py-3 rounded-xl text-sm font-medium transition-all flex items-center gap-3",
                                        viewMode === 'grid' ? "bg-white/10 text-white shadow-inner" : "text-white/40 hover:text-white hover:bg-white/5"
                                    )}
                                >
                                    <LayoutGrid className="w-4 h-4" /> Highlights
                                </button>
                            </div>
                        </div>

                        <div className="bg-gradient-to-br from-indigo-900/50 to-purple-900/50 p-4 rounded-xl border border-white/10">
                            <h4 className="text-white text-xs font-bold mb-1">Paris Major 2024</h4>
                            <p className="text-white/60 text-[10px] mb-3">Tickets selling fast. Reserve your spot now.</p>
                            <button className="w-full bg-white text-black text-xs font-bold py-2 rounded-lg hover:bg-white/90 transition-colors">
                                Buy Tickets
                            </button>
                        </div>
                    </div>

                    {/* Main Content Area */}
                    <div className="flex-1 flex flex-col relative">
                        {/* Dynamic View Render */}
                        <div className="flex-1 bg-[#0A0F1C] relative overflow-hidden p-0 md:p-0">
                            {viewMode === 'map' && (
                                <div className="h-full w-full animate-in fade-in zoom-in-95 duration-500">
                                    <WorldPulseMap />
                                </div>
                            )}
                            {viewMode === 'timeline' && (
                                <div className="h-full w-full flex items-center justify-center p-6 animate-in fade-in slide-in-from-right-4 duration-500">
                                    <InfiniteTimeline />
                                </div>
                            )}
                            {viewMode === 'grid' && (
                                <div className="h-full w-full p-6 animate-in fade-in slide-in-from-bottom-4 duration-500">
                                    <EventHorizon />
                                </div>
                            )}
                        </div>

                        {/* Bottom Action Bar */}
                        <div className="h-16 border-t border-white/5 bg-black/20 backdrop-blur-md flex items-center justify-between px-6">
                            <div className="flex items-center gap-4 text-xs text-white/40 font-mono">
                                <span>STATUS: ONLINE</span>
                                <span className="w-1 h-1 rounded-full bg-green-500 animate-pulse" />
                                <span>DATAFEED: LIVE</span>
                            </div>

                            <Link href="/tickets" className="flex items-center gap-2 text-primary text-sm font-bold hover:text-primary/80 transition-colors group">
                                <Ticket className="w-4 h-4" />
                                Browse All 140+ Events
                                <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                            </Link>
                        </div>
                    </div>

                </div>
            </div>
        </section>
    );
}
