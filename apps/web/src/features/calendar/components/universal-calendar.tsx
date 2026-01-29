"use client";

import { useState } from "react";
import { GLOBAL_EVENTS, GlobalEvent } from "../data/mock-global-events";
import { ChevronLeft, ChevronRight, Calendar as CalendarIcon, Filter, Layers } from "lucide-react";
import { cn } from "@/lib/utils";

type CalendarView = 'year' | 'month' | 'day';

export function UniversalSportsCalendar() {
    const [view, setView] = useState<CalendarView>('month');
    const [currentMonth, setCurrentMonth] = useState(new Date().getMonth());
    const [currentYear, setCurrentYear] = useState(new Date().getFullYear());
    const [selectedEvent, setSelectedEvent] = useState<GlobalEvent | null>(null);

    // --- Helpers ---
    const months = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];

    const getDaysInMonth = (month: number, year: number) => new Date(year, month + 1, 0).getDate();
    const getFirstDayOfMonth = (month: number, year: number) => new Date(year, month, 1).getDay();

    const eventsInCurrentView = GLOBAL_EVENTS.filter(ev => {
        if (!ev.dateObj) return false;
        // Simple month filtering for demo. Real app would range query.
        return ev.dateObj.getMonth() === currentMonth && ev.dateObj.getFullYear() === currentYear;
    });

    return (
        <div className="w-full h-full bg-[#0A0F1C] flex flex-col border-t border-white/5 md:border-none relative">
            {/* Calendar Toolbar */}
            <div className="flex items-center justify-between p-4 border-b border-white/5 bg-black/20">
                <div className="flex items-center gap-4">
                    <h3 className="text-white font-bold text-lg flex items-center gap-2">
                        <CalendarIcon className="w-4 h-4 text-primary" />
                        {months[currentMonth]} {currentYear}
                    </h3>

                    <div className="flex bg-white/5 rounded-lg p-1">
                        <button
                            onClick={() => setCurrentMonth(prev => prev === 0 ? 11 : prev - 1)}
                            className="p-1 hover:bg-white/10 rounded-md text-white/60 hover:text-white transition-colors"
                        >
                            <ChevronLeft className="w-4 h-4" />
                        </button>
                        <button
                            onClick={() => setCurrentMonth(prev => prev === 11 ? 0 : prev + 1)}
                            className="p-1 hover:bg-white/10 rounded-md text-white/60 hover:text-white transition-colors"
                        >
                            <ChevronRight className="w-4 h-4" />
                        </button>
                    </div>
                </div>

                <div className="flex items-center gap-2">
                    <div className="flex bg-white/5 rounded-lg p-1.5 text-xs font-semibold">
                        {(['year', 'month', 'day'] as CalendarView[]).map((v) => (
                            <button
                                key={v}
                                onClick={() => setView(v)}
                                className={cn(
                                    "px-3 py-1 rounded-md capitalize transition-all",
                                    view === v ? "bg-primary text-white shadow-sm" : "text-white/40 hover:text-white"
                                )}
                            >
                                {v}
                            </button>
                        ))}
                    </div>
                    <button className="p-2 bg-white/5 rounded-lg text-white/40 hover:text-white hover:bg-white/10">
                        <Filter className="w-4 h-4" />
                    </button>
                </div>
            </div>

            {/* Calendar Grid (Month View) */}
            <div className="flex-1 overflow-y-auto p-4 custom-scrollbar">
                {view === 'month' && (
                    <div className="grid grid-cols-7 gap-2 h-full min-h-[400px]">
                        {/* Weekday Headers */}
                        {['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'].map(day => (
                            <div key={day} className="text-center text-[10px] font-bold uppercase tracking-widest text-white/30 py-2">
                                {day}
                            </div>
                        ))}

                        {/* Empty cells for offset */}
                        {Array.from({ length: getFirstDayOfMonth(currentMonth, currentYear) }).map((_, i) => (
                            <div key={`empty-${i}`} className="bg-white/[0.02] rounded-lg border border-white/5" />
                        ))}

                        {/* Days */}
                        {Array.from({ length: getDaysInMonth(currentMonth, currentYear) }).map((_, i) => {
                            const dayNum = i + 1;
                            const dayEvents = eventsInCurrentView.filter(ev => ev.dateObj!.getDate() === dayNum);
                            const isToday = new Date().getDate() === dayNum && new Date().getMonth() === currentMonth && new Date().getFullYear() === currentYear;

                            return (
                                <div
                                    key={`day-${dayNum}`}
                                    className={cn(
                                        "min-h-[80px] bg-white/[0.03] rounded-lg border border-white/5 p-2 relative hover:bg-white/[0.06] transition-colors group cursor-pointer",
                                        isToday && "bg-primary/10 border-primary/30"
                                    )}
                                >
                                    <span className={cn(
                                        "text-xs font-bold block mb-1",
                                        isToday ? "text-primary" : "text-white/60"
                                    )}>
                                        {dayNum}
                                    </span>

                                    {/* Event Dots / Chips */}
                                    <div className="space-y-1">
                                        {dayEvents.map(ev => (
                                            <div
                                                key={ev.id}
                                                onClick={(e) => {
                                                    e.stopPropagation();
                                                    setSelectedEvent(ev);
                                                }}
                                                className="text-[9px] truncate px-1.5 py-0.5 rounded bg-white/10 text-white/90 border border-white/5 hover:bg-primary/20 hover:border-primary/50 transition-colors cursor-pointer"
                                            >
                                                {ev.league}
                                            </div>
                                        ))}
                                    </div>
                                </div>
                            );
                        })}
                    </div>
                )}

                {/* Fallback for other views */}
                {view !== 'month' && (
                    <div className="flex items-center justify-center h-full text-white/30 text-sm">
                        {view} view coming in v2.1
                    </div>
                )}
            </div>
            {/* Event Detail Modal */}
            {selectedEvent && (
                <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-sm animate-in fade-in">
                    <div className="bg-[#111827] border border-white/10 rounded-2xl w-full max-w-md overflow-hidden shadow-2xl animate-in zoom-in-95">
                        {/* Header */}
                        <div className="p-6 border-b border-white/5 relative">
                            <button
                                onClick={() => setSelectedEvent(null)}
                                className="absolute top-4 right-4 text-white/40 hover:text-white"
                            >
                                <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M18 6 6 18" /><path d="m6 6 12 12" /></svg>
                            </button>
                            <div className="flex items-center gap-2 mb-2">
                                <span className="px-2 py-0.5 rounded text-[10px] font-bold uppercase tracking-wider bg-white/10 text-white/80">
                                    {selectedEvent.organizationType}
                                </span>
                                <span className="px-2 py-0.5 rounded text-[10px] font-bold uppercase tracking-wider bg-indigo-500/20 text-indigo-300">
                                    {selectedEvent.sport}
                                </span>
                            </div>
                            <h2 className="text-2xl font-black text-white leading-tight mb-1">{selectedEvent.title}</h2>
                            <p className="text-white/60 text-sm flex items-center gap-2">
                                <span className="w-2 h-2 rounded-full bg-green-500 animate-pulse" />
                                {selectedEvent.league} • {selectedEvent.location}
                            </p>
                        </div>

                        {/* Body */}
                        <div className="p-6 space-y-6">
                            <div className="space-y-2">
                                <h4 className="text-xs font-bold uppercase tracking-wider text-white/40">Event Specification</h4>
                                <p className="text-white/80 text-sm leading-relaxed">
                                    {selectedEvent.description || "No specific details available for this event yet. Contact the organizer for more information."}
                                </p>
                            </div>

                            <div className="grid grid-cols-2 gap-4">
                                <div className="p-3 bg-white/5 rounded-lg border border-white/5">
                                    <div className="text-xs text-white/40 mb-1">Date & Time</div>
                                    <div className="text-sm font-bold text-white">
                                        {selectedEvent.dateObj.toLocaleDateString()}
                                    </div>
                                    <div className="text-xs text-white/60">
                                        {selectedEvent.matchTime || "TBD"}
                                    </div>
                                </div>
                                <div className="p-3 bg-white/5 rounded-lg border border-white/5">
                                    <div className="text-xs text-white/40 mb-1">Status</div>
                                    <div className="text-sm font-bold capitalize text-white flex items-center gap-2">
                                        {selectedEvent.ticketStatus?.replace('_', ' ') || 'Check Availability'}
                                    </div>
                                    {selectedEvent.ticketPriceFrom && (
                                        <div className="text-xs text-green-400 font-mono mt-1">
                                            From ${selectedEvent.ticketPriceFrom}
                                        </div>
                                    )}
                                </div>
                            </div>
                        </div>

                        {/* Footer */}
                        <div className="p-6 bg-white/5 border-t border-white/5 flex gap-3">
                            <button
                                onClick={() => setSelectedEvent(null)}
                                className="flex-1 py-3 bg-white/5 hover:bg-white/10 text-white rounded-xl font-bold text-sm transition-colors"
                            >
                                Close
                            </button>
                            <a
                                href={selectedEvent.purchaseUrl || "#"}
                                target="_blank"
                                rel="noopener noreferrer"
                                className="flex-[2] py-3 bg-indigo-600 hover:bg-indigo-500 text-white rounded-xl font-bold text-sm transition-colors flex items-center justify-center gap-2"
                            >
                                <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><rect width="18" height="18" x="3" y="4" rx="2" ry="2" /><line x1="16" x2="16" y1="2" y2="6" /><line x1="8" x2="8" y1="2" y2="6" /><line x1="3" x2="21" y1="10" y2="10" /><path d="m9 16 2 2 4-4" /></svg>
                                Purchase Tickets
                            </a>
                        </div>
                    </div>
                </div>
            )}
        </div>
    );
}
