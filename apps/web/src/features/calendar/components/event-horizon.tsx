"use client";

import { GLOBAL_EVENTS } from "../data/mock-global-events";
import { Clock, Radio, Calendar, Trophy } from "lucide-react";

export function EventHorizon() {
    const nextMegaEvent = GLOBAL_EVENTS.find(e => e.importance === 'mega' && e.status === 'upcoming');
    const liveEvents = GLOBAL_EVENTS.filter(e => e.status === 'live');
    const upcomingEvents = GLOBAL_EVENTS.filter(e => e.status === 'upcoming').slice(0, 5);

    return (
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 h-full">
            {/* 1. Mega Event Countdown (Hero) */}
            <div className="md:col-span-2 relative overflow-hidden rounded-xl bg-gradient-to-br from-indigo-900 to-black p-6 flex flex-col justify-between group">
                {/* Background Image Effect */}
                <div className="absolute inset-0 opacity-30 group-hover:opacity-40 transition-opacity bg-[url('https://images.unsplash.com/photo-1461896836934-ffe607ba8211?q=80&w=2070&auto=format&fit=crop')] bg-cover bg-center" />

                <div className="relative z-10">
                    <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white/10 backdrop-blur-md text-xs font-bold text-white mb-4 border border-white/20">
                        <Trophy className="w-3 h-3 text-yellow-400" />
                        NEXT GLOBAL MEGA-EVENT
                    </div>
                    <h2 className="text-4xl md:text-5xl font-black text-white tracking-tighter uppercase mb-2">
                        {nextMegaEvent?.title || "OLYMPICS 2028"}
                    </h2>
                    <p className="text-white/70 text-lg font-medium">{nextMegaEvent?.location}</p>
                </div>

                <div className="relative z-10 flex gap-4 mt-8">
                    {/* Fake Countdown Digits */}
                    {[
                        { val: '124', label: 'Days' },
                        { val: '08', label: 'Hours' },
                        { val: '42', label: 'Mins' },
                    ].map((time) => (
                        <div key={time.label} className="text-center">
                            <div className="text-3xl font-black text-white leading-none">{time.val}</div>
                            <div className="text-[10px] text-white/50 uppercase font-bold">{time.label}</div>
                        </div>
                    ))}
                </div>
            </div>

            {/* 2. Live & Upcoming List */}
            <div className="rounded-xl bg-card border p-5 flex flex-col gap-6">

                {/* Live Section */}
                <div>
                    <h3 className="font-bold text-xs uppercase tracking-widest text-muted-foreground mb-3 flex items-center gap-2">
                        <Radio className="w-3 h-3 text-red-500 animate-pulse" /> Live Now
                    </h3>
                    <div className="space-y-3">
                        {liveEvents.length > 0 ? liveEvents.map(ev => (
                            <div key={ev.id} className="flex justify-between items-center text-sm border-b pb-2 last:border-0">
                                <div>
                                    <div className="font-bold">{ev.title}</div>
                                    <div className="text-xs text-muted-foreground">{ev.league}</div>
                                </div>
                                <div className="text-xs font-bold text-red-500 flex items-center gap-1">
                                    <span className="w-1.5 h-1.5 rounded-full bg-red-500" /> LIVE
                                </div>
                            </div>
                        )) : (
                            <div className="text-sm text-muted-foreground italic py-2">No trusted events live right now.</div>
                        )}
                    </div>
                </div>

                {/* Upcoming List */}
                <div className="flex-1">
                    <h3 className="font-bold text-xs uppercase tracking-widest text-muted-foreground mb-3 flex items-center gap-2">
                        <Calendar className="w-3 h-3" /> Upcoming
                    </h3>
                    <div className="space-y-2 max-h-[150px] overflow-y-auto pr-2 custom-scrollbar">
                        {upcomingEvents.map(ev => (
                            <div key={ev.id} className="flex justify-between items-center bg-muted/30 p-2 rounded-lg hover:bg-muted/50 transition-colors cursor-pointer">
                                <div className="flex items-center gap-3">
                                    <div className="text-center w-8 shrink-0">
                                        <div className="text-[10px] font-bold text-muted-foreground uppercase">{new Date(ev.date).toLocaleString('default', { month: 'short' })}</div>
                                        <div className="text-sm font-black leading-none">{new Date(ev.date).getDate()}</div>
                                    </div>
                                    <div>
                                        <div className="text-xs font-bold line-clamp-1">{ev.title}</div>
                                        <div className="text-[10px] text-muted-foreground">{ev.league}</div>
                                    </div>
                                </div>
                            </div>
                        ))}
                    </div>
                </div>
            </div>
        </div>
    );
}
