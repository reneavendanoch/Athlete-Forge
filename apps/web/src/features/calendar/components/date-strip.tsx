"use client";

import { useState } from "react";
import { cn } from "@/lib/utils";
import { ChevronLeft, ChevronRight, Calendar } from "lucide-react";

export function DateStrip({
    selectedDate,
    onSelectDate
}: {
    selectedDate: Date;
    onSelectDate: (d: Date) => void
}) {
    // Generate a 14-day window centered on today
    const generateDates = () => {
        const dates = [];
        const today = new Date();
        for (let i = -2; i < 12; i++) {
            const d = new Date(today);
            d.setDate(today.getDate() + i);
            dates.push(d);
        }
        return dates;
    };

    const dates = generateDates();

    const isSameDay = (d1: Date, d2: Date) =>
        d1.getDate() === d2.getDate() &&
        d1.getMonth() === d2.getMonth();

    return (
        <div className="sticky top-0 z-30 bg-slate-950/80 backdrop-blur-xl border-b border-white/10">
            <div className="container mx-auto px-4">
                <div className="flex items-center gap-4 py-3">
                    {/* Calendar Icon Label */}
                    <div className="hidden md:flex items-center gap-2 text-indigo-400 font-bold uppercase tracking-wider text-xs border-r border-white/10 pr-4">
                        <Calendar className="w-4 h-4" />
                        <span>Match Day</span>
                    </div>

                    {/* Scroll Controls (Visual Only for now) */}
                    <button className="p-1 hover:bg-white/10 rounded-full text-white/50 hover:text-white transition-colors">
                        <ChevronLeft className="w-4 h-4" />
                    </button>

                    {/* Date Horizontal List */}
                    <div className="flex-1 flex items-center gap-2 overflow-x-auto no-scrollbar mask-gradient-x">
                        {dates.map((date, idx) => {
                            const isActive = isSameDay(date, selectedDate);
                            const isToday = isSameDay(date, new Date());

                            return (
                                <button
                                    key={idx}
                                    onClick={() => onSelectDate(date)}
                                    className={cn(
                                        "flex flex-col items-center justify-center min-w-[60px] h-[60px] rounded-xl border transition-all duration-300 group",
                                        isActive
                                            ? "bg-indigo-600 border-indigo-500 shadow-[0_0_20px_rgba(79,70,229,0.4)] scale-110 z-10"
                                            : "bg-white/5 border-white/5 hover:bg-white/10 hover:border-white/20 scale-100"
                                    )}
                                >
                                    <span className={cn(
                                        "text-[10px] uppercase font-bold tracking-wider mb-0.5",
                                        isActive ? "text-indigo-200" : "text-white/40 group-hover:text-white/60"
                                    )}>
                                        {isToday ? 'Today' : date.toLocaleDateString('en-US', { weekday: 'short' })}
                                    </span>
                                    <span className={cn(
                                        "text-xl font-black leading-none",
                                        isActive ? "text-white" : "text-white/60 group-hover:text-white"
                                    )}>
                                        {date.getDate()}
                                    </span>
                                </button>
                            )
                        })}
                    </div>

                    <button className="p-1 hover:bg-white/10 rounded-full text-white/50 hover:text-white transition-colors">
                        <ChevronRight className="w-4 h-4" />
                    </button>

                    {/* Filter Trigger (Mobile) */}
                    <div className="md:hidden border-l border-white/10 pl-4">
                        {/* Placeholder for localized filter trigger */}
                    </div>
                </div>
            </div>
        </div>
    );
}
