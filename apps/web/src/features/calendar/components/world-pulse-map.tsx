
"use client";

import { useGlobalContext } from "@/context/global-context";
import { GLOBAL_EVENTS, GlobalEvent } from "../data/mock-global-events";
import { GLOBAL_CITIES, GlobalCity } from "../data/mock-global-cities";
import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";

export function WorldPulseMap({ searchQuery = "" }: { searchQuery?: string }) {
    const [activeEvent, setActiveEvent] = useState<GlobalEvent | null>(null);
    const [activeCity, setActiveCity] = useState<GlobalCity | null>(null);

    // Filter events based on search
    const filteredEvents = GLOBAL_EVENTS.filter(ev => {
        // Safety check: Map requires coordinates
        if (!ev.coordinates) return false;

        if (!searchQuery) return true;
        const query = searchQuery.toLowerCase();
        return (
            ev.title.toLowerCase().includes(query) ||
            ev.league.toLowerCase().includes(query) ||
            ev.location.toLowerCase().includes(query) ||
            ev.sport.toLowerCase().includes(query)
        );
    });

    // Simple Mercator projection approximation for CSS placement
    // Longitude (-180 to 180) -> Left (0% to 100%)
    // Latitude (90 to -90) -> Top (0% to 100%)
    const getCoordinates = (lat: number, lng: number) => {
        const x = (lng + 180) * (100 / 360);
        const y = ((-lat) + 90) * (100 / 180);
        return { x, y };
    };

    return (
        <div className="relative w-full aspect-[2/1] bg-black rounded-xl overflow-hidden shadow-[0_0_50px_rgba(79,70,229,0.15)] border border-white/10 group">
            {/* World Map Background (Abstract SVG) */}
            <div className="absolute inset-0 pointer-events-none flex items-center justify-center">
                {/* Technical Grid Pattern Fallback */}
                <svg viewBox="0 0 1000 500" className="absolute inset-0 w-full h-full text-white/5">
                    <defs>
                        <pattern id="grid-pattern" x="0" y="0" width="40" height="40" patternUnits="userSpaceOnUse">
                            <path d="M 40 0 L 0 0 0 40" fill="none" stroke="currentColor" strokeWidth="0.5" />
                        </pattern>
                    </defs>
                    <rect width="100%" height="100%" fill="url(#grid-pattern)" />
                </svg>

                {/* Main World Map Image */}
                <img src="https://upload.wikimedia.org/wikipedia/commons/thumb/e/ec/World_map_blank_without_borders.svg/2000px-World_map_blank_without_borders.svg.png"
                    alt="World Map"
                    className="w-full h-full object-contain opacity-80 contrast-125 invert-[.85] filter drop-shadow-[0_0_10px_rgba(255,255,255,0.1)]" />
            </div>

            {/* Grid Pattern Overlay for Tech Feel */}
            <div className="absolute inset-0 bg-[linear-gradient(rgba(255,255,255,0.03)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,0.03)_1px,transparent_1px)] bg-[size:40px_40px]" />

            {/* Radial Gradient for Depth */}
            <div className="absolute inset-0 bg-radial-gradient from-transparent via-[#0A0F1C]/20 to-[#0A0F1C] pointer-events-none" />

            {/* 1. Global City Hubs (Fixed Grid) */}
            {GLOBAL_CITIES.map(city => {
                const { x, y } = getCoordinates(city.coordinates[0], city.coordinates[1]);
                return (
                    <div
                        key={city.id}
                        className="absolute w-1.5 h-1.5 bg-white/20 rounded-full flex items-center justify-center cursor-pointer hover:bg-white hover:scale-150 transition-all z-0"
                        style={{ left: `${x}%`, top: `${y}%` }}
                        onMouseEnter={() => setActiveCity(city)}
                        onMouseLeave={() => setActiveCity(null)}
                    >
                        <div className="w-full h-full rounded-full bg-white/10 animate-pulse" />
                    </div>
                );
            })}

            {/* 2. Events Dots (Live & Upcoming) */}
            {filteredEvents.map(ev => {
                // We filtered out undefined coordinates above, so we can safely cast or check again
                if (!ev.coordinates) return null;
                const { x, y } = getCoordinates(ev.coordinates[0], ev.coordinates[1]);
                const isMega = ev.importance === 'mega';

                return (
                    <div
                        key={ev.id}
                        className="absolute w-0 h-0 flex items-center justify-center cursor-pointer z-10"
                        style={{ left: `${x}%`, top: `${y}%` }}
                        onMouseEnter={() => setActiveEvent(ev)}
                        onMouseLeave={() => setActiveEvent(null)}
                    >
                        {/* Pulse Effect - Enhanced Glow */}
                        <div className={`absolute rounded-full animate-ping ${isMega ? 'w-12 h-12 bg-red-500/40' : 'w-6 h-6 bg-cyan-400/40'}`} />
                        <div className={`absolute rounded-full blur-md ${isMega ? 'w-8 h-8 bg-red-500/30' : 'w-4 h-4 bg-cyan-400/30'}`} />

                        {/* Anchor Dot */}
                        <div className={`relative rounded-full border border-white/20 shadow-[0_0_10px_currentColor] transition-transform hover:scale-150 ${isMega ? 'w-3 h-3 bg-red-500 text-red-500 z-10' : 'w-2 h-2 bg-cyan-400 text-cyan-400 z-0'}`} />
                    </div>
                );
            })}

            {/* Hover Tooltip Card (Events) */}
            <AnimatePresence>
                {activeEvent && !activeCity && (
                    <motion.div
                        initial={{ opacity: 0, y: 10, scale: 0.9 }}
                        animate={{ opacity: 1, y: 0, scale: 1 }}
                        exit={{ opacity: 0, y: 10 }}
                        className="absolute bottom-4 left-4 bg-black/90 backdrop-blur-xl border border-white/10 p-4 rounded-xl shadow-2xl z-20 max-w-xs text-left"
                    >
                        <div className="flex items-center gap-2 mb-2">
                            <span className={`w-2 h-2 rounded-full ${activeEvent.status === 'live' ? 'bg-red-500 animate-pulse shadow-[0_0_8px_red]' : 'bg-yellow-500'}`} />
                            <span className="text-[10px] uppercase font-bold tracking-widest text-muted-foreground">{activeEvent.league}</span>
                        </div>
                        <h4 className="text-white font-bold text-lg leading-tight mb-1">{activeEvent.title}</h4>
                        <div className="text-xs text-white/50 mb-3">{activeEvent.location} • {activeEvent.date}</div>

                        {activeEvent.viewers && (
                            <div className="inline-flex items-center gap-1.5 px-2 py-1 bg-white/10 rounded-md text-xs font-medium text-white">
                                <span>👀</span> {activeEvent.viewers} Watching
                            </div>
                        )}
                        {activeEvent.ticketPriceFrom && (
                            <div className="mt-2 text-xs font-bold text-green-400 border-t border-white/10 pt-2">
                                Tickets from ${activeEvent.ticketPriceFrom}
                            </div>
                        )}
                    </motion.div>
                )}
            </AnimatePresence>

            {/* Hover Tooltip Card (City) */}
            <AnimatePresence>
                {activeCity && !activeEvent && (
                    <motion.div
                        initial={{ opacity: 0, y: -10, scale: 0.9 }}
                        animate={{ opacity: 1, y: 0, scale: 1 }}
                        exit={{ opacity: 0, y: -10 }}
                        className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 bg-white/10 backdrop-blur-md border border-white/20 px-3 py-1.5 rounded-full z-20 pointer-events-none"
                    >
                        <span className="text-white text-xs font-bold">{activeCity.name}</span>
                    </motion.div>
                )}
            </AnimatePresence>

            {/* Overlay Info */}
            <div className="absolute top-6 left-6 pointer-events-none">
                <div className="bg-black/40 backdrop-blur-md border border-white/10 px-4 py-2 rounded-lg inline-block">
                    <h3 className="text-white font-black text-2xl tracking-tighter drop-shadow-md flex items-center gap-2">
                        <span className="w-2 h-2 rounded-full bg-red-500 animate-pulse shadow-[0_0_10px_red]" />
                        GLOBAL OPERATIONS
                    </h3>
                    <p className="text-indigo-400 text-[10px] uppercase tracking-[0.2em] font-mono ml-4">
                        Real-time Coverage
                    </p>
                </div>
            </div>
        </div>
    );
}

