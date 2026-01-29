"use client";

import { GLOBAL_EVENTS, LEAGUES } from "../data/mock-global-events";
import { useRef } from "react";
import { motion } from "framer-motion";

export function InfiniteTimeline() {
    const scrollContainerRef = useRef<HTMLDivElement>(null);

    // Group events by league for "swimlanes"
    const relevantLeagues = LEAGUES;

    return (
        <div className="w-full bg-muted/20 border border-border rounded-xl p-6 overflow-hidden flex flex-col h-[300px]">
            {/* Header */}
            <div className="flex justify-between items-center mb-4">
                <h3 className="font-bold text-sm uppercase tracking-widest text-muted-foreground flex items-center gap-2">
                    <span className="w-2 h-2 rounded-full bg-green-500 animate-pulse" />
                    Global Schedule
                </h3>
                <div className="text-xs font-mono text-muted-foreground">UTC-0 Timezone</div>
            </div>

            {/* Timeline Container */}
            <div
                className="flex-1 overflow-x-auto relative no-scrollbar cursor-grab active:cursor-grabbing"
                ref={scrollContainerRef}
            >
                <div className="min-w-[1000px] h-full relative">
                    {/* Time Markers (Background Grid) */}
                    <div className="absolute inset-0 flex justify-between pointer-events-none opacity-20">
                        {['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'].map(month => (
                            <div key={month} className="h-full border-r border-dashed border-foreground flex flex-col items-center pt-2">
                                <span className="text-[10px] uppercase font-bold">{month}</span>
                            </div>
                        ))}
                    </div>

                    {/* Swimlanes */}
                    <div className="relative pt-8 space-y-3">
                        {relevantLeagues.map((league, index) => {
                            const leagueEvents = GLOBAL_EVENTS.filter(e => e.league === league.name || (league.name === 'ATP/WTA' && (e.league.includes('ATP') || e.league.includes('WTA'))));

                            return (
                                <div key={league.id} className="relative h-10 flex items-center">
                                    {/* Lane Label (Sticky or absolute left) */}
                                    <div className="absolute left-0 -translate-x-full pr-4 flex items-center gap-2 w-32 justify-end opacity-50 hover:opacity-100 transition-opacity">
                                        <span className={`w-1.5 h-1.5 rounded-full ${league.color}`} />
                                        <span className="text-xs font-bold truncate">{league.name}</span>
                                    </div>

                                    {/* Event Cards in Lane */}
                                    {leagueEvents.map(ev => {
                                        // Simple date mapping to % position (Jan = 0%, Dec = 100%)
                                        const date = new Date(ev.date);
                                        const month = date.getMonth(); // 0-11
                                        const day = date.getDate(); // 1-31
                                        const progress = ((month + (day / 30)) / 12) * 100;

                                        return (
                                            <motion.div
                                                key={ev.id}
                                                initial={{ scale: 0 }}
                                                whileInView={{ scale: 1 }}
                                                whileHover={{ scale: 1.1, zIndex: 10 }}
                                                viewport={{ once: true }}
                                                className={`absolute top-1 bottom-1 px-3 rounded-md flex items-center justify-center text-[10px] font-bold shadow-sm whitespace-nowrap cursor-pointer hover:shadow-lg transition-all border border-white/5 ${league.color} text-white`}
                                                style={{ left: `${progress}%` }}
                                            >
                                                {ev.title}
                                            </motion.div>
                                        );
                                    })}
                                </div>
                            );
                        })}
                    </div>
                </div>
            </div>
        </div>
    );
}
