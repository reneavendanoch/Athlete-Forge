"use client";

import { GlobalEvent } from "../data/mock-global-events";
import { cn } from "@/lib/utils";
import { Clock, MapPin, Ticket } from "lucide-react";

export function MatchCard({ event }: { event: GlobalEvent }) {
    const isLive = event.status === 'live';
    const isFinished = event.status === 'completed';

    return (
        <div className="group relative bg-[#0F1629] border border-white/5 rounded-2xl p-0 overflow-hidden hover:border-indigo-500/30 transition-all duration-300 hover:shadow-2xl">
            {/* Hover Glow Effect */}
            <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity pointer-events-none" />

            {/* Card Content Grid */}
            <div className="flex flex-col md:flex-row items-stretch min-h-[120px]">

                {/* 1. Time / Status Column */}
                <div className="w-full md:w-32 flex md:flex-col items-center justify-between md:justify-center p-4 bg-black/20 border-b md:border-b-0 md:border-r border-white/5 gap-2">
                    {/* Live Indicator */}
                    {isLive && (
                        <div className="flex items-center gap-1.5 px-2 py-1 rounded bg-red-500/10 border border-red-500/20 text-red-500 text-[10px] font-bold uppercase tracking-widest animate-pulse">
                            <span className="w-1.5 h-1.5 rounded-full bg-red-500 animate-pulse" /> Live
                        </div>
                    )}

                    {/* Time / Score Status */}
                    <div className={cn(
                        "text-2xl font-black font-mono tracking-tight",
                        isLive ? "text-red-400" : isFinished ? "text-white/40" : "text-white"
                    )}>
                        {event.matchTime || event.dateObj?.getHours() + ":00"}
                    </div>

                    <div className="text-[10px] text-white/40 uppercase font-bold tracking-wider">
                        {event.period || (isFinished ? "Full Time" : "Kickoff")}
                    </div>
                </div>

                {/* 2. Match Details (Teams & Scores) */}
                <div className="flex-1 flex flex-col justify-center p-6 gap-6 relative">
                    {/* Competition Label */}
                    <div className="absolute top-3 left-6 text-[10px] font-bold text-indigo-400 uppercase tracking-widest opacity-70">
                        {event.league} • {event.location}
                    </div>

                    <div className="flex items-center justify-between mt-4">
                        {/* Home Team */}
                        <div className="flex items-center gap-4 flex-1 justify-end text-right">
                            <span className={cn(
                                "text-lg md:text-xl font-bold text-white",
                                event.homeTeam?.isWinner && "text-indigo-400"
                            )}>
                                {event.homeTeam?.name || "Home Team"}
                            </span>
                            <div className="w-12 h-12 rounded-full bg-white/5 border border-white/10 flex items-center justify-center text-2xl shadow-inner">
                                {event.homeTeam?.logo || "🛡️"}
                            </div>
                        </div>

                        {/* VS / Score Divider */}
                        <div className="px-6 flex flex-col items-center">
                            {(isLive || isFinished) ? (
                                <div className="flex gap-1 items-center">
                                    <span className="text-3xl font-black text-white">{event.homeTeam?.score ?? 0}</span>
                                    <span className="text-white/20 text-xl font-light mx-2">-</span>
                                    <span className="text-3xl font-black text-white">{event.awayTeam?.score ?? 0}</span>
                                </div>
                            ) : (
                                <span className="text-xs font-bold text-white/20 bg-white/5 px-2 py-1 rounded">VS</span>
                            )}
                        </div>

                        {/* Away Team */}
                        <div className="flex items-center gap-4 flex-1 justify-start text-left">
                            <div className="w-12 h-12 rounded-full bg-white/5 border border-white/10 flex items-center justify-center text-2xl shadow-inner">
                                {event.awayTeam?.logo || "🛡️"}
                            </div>
                            <span className={cn(
                                "text-lg md:text-xl font-bold text-white",
                                event.awayTeam?.isWinner && "text-indigo-400"
                            )}>
                                {event.awayTeam?.name || "Away Team"}
                            </span>
                        </div>
                    </div>
                </div>

                {/* 3. Action Column (Tickets/Details) */}
                <div className="w-full md:w-40 flex md:flex-col items-center justify-center p-4 gap-3 border-t md:border-t-0 md:border-l border-white/5 bg-white/[0.02]">
                    <button className="w-full py-2 px-4 rounded-lg bg-white/5 hover:bg-white/10 border border-white/10 text-white text-xs font-bold uppercase tracking-wider transition-all flex items-center justify-center gap-2">
                        Details <ChevronRightIcon className="w-3 h-3" />
                    </button>

                    {event.ticketStatus !== 'sold_out' && (
                        <button className="w-full py-2 px-4 rounded-lg bg-indigo-600 hover:bg-indigo-500 text-white text-xs font-bold uppercase tracking-wider transition-all shadow-[0_0_15px_rgba(79,70,229,0.3)] hover:shadow-[0_0_25px_rgba(79,70,229,0.5)] flex items-center justify-center gap-2">
                            <Ticket className="w-3 h-3" /> Tickets
                        </button>
                    )}
                    {event.ticketStatus === 'sold_out' && (
                        <span className="text-[10px] font-bold text-white/30 uppercase tracking-widest">Sold Out</span>
                    )}
                </div>
            </div>
        </div>
    );
}

function ChevronRightIcon({ className }: { className?: string }) {
    return (
        <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={className}>
            <path d="m9 18 6-6-6-6" />
        </svg>
    )
}
