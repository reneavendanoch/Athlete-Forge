"use client";

import { useState } from "react";
import { ChevronRight, Calendar, MapPin, Loader2, Plus } from "lucide-react";
import { cn } from "@/lib/utils";
import { CalendarModal } from "./calendar-modal";
import { AddEventModal } from "./add-event-modal";


export interface Event {
    id: string;
    title: string;
    start_time: string;
    end_time?: string;
    location?: string;
    type: 'match' | 'training' | 'appearance' | 'other';
}


interface SeasonCalendarProps {
    events?: Event[];
    isLoading?: boolean;
}

const MONTHS = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];

// Helper to get days in month
const getDaysInMonth = (month: number, year: number) => new Date(year, month + 1, 0).getDate();

export function SeasonCalendar({ events = [], isLoading = false }: SeasonCalendarProps) {
    const [isModalOpen, setIsModalOpen] = useState(false);
    const [isAddModalOpen, setIsAddModalOpen] = useState(false);

    // Default to current month for the widget
    const currentYear = new Date().getFullYear();
    const currentMonthIndex = new Date().getMonth();
    const monthName = MONTHS[currentMonthIndex];

    // Group events by date for easy lookup (only needed for this month visualization)
    const eventsByDate = events.reduce((acc, event) => {
        const date = new Date(event.start_time);
        const key = `${date.getFullYear()}-${date.getMonth()}-${date.getDate()}`;
        if (!acc[key]) acc[key] = [];
        acc[key].push(event);
        return acc;
    }, {} as Record<string, Event[]>);

    const getEventColor = (type: string) => {
        switch (type) {
            case 'match': return 'bg-red-500';
            case 'training': return 'bg-blue-500';
            case 'appearance': return 'bg-purple-500';
            default: return 'bg-gray-500';
        }
    };

    if (isLoading) {
        return (
            <div className="flex items-center justify-center p-12 bg-card border rounded-2xl h-64">
                <Loader2 className="w-8 h-8 text-primary animate-spin" />
            </div>
        )
    }

    const daysInMonth = getDaysInMonth(currentMonthIndex, currentYear);
    const startDay = new Date(currentYear, currentMonthIndex, 1).getDay();

    // Find upcoming events for preview list (top 3)
    const upcomingEvents = events
        .filter(e => new Date(e.start_time) >= new Date())
        .sort((a, b) => new Date(a.start_time).getTime() - new Date(b.start_time).getTime())
        .slice(0, 3);

    return (
        <>
            <div
                className="bg-card border rounded-2xl p-6 hover:shadow-md transition-shadow cursor-pointer group relative overflow-hidden"
                onClick={() => setIsModalOpen(true)}
            >
                <div className="flex items-center justify-between mb-4">
                    <div className="flex items-center gap-2">
                        <Calendar className="w-5 h-5 text-primary" />
                        <h3 className="font-bold text-lg">Season Schedule</h3>
                    </div>
                    <div className="flex items-center gap-2 z-10">
                        <button
                            onClick={(e) => {
                                e.stopPropagation();
                                setIsAddModalOpen(true);
                            }}
                            className="p-1 hover:bg-muted rounded-full transition-colors"
                            title="Add Event"
                        >
                            <Plus className="w-4 h-4 text-primary" />
                        </button>
                        <button className="text-xs font-bold text-primary flex items-center gap-1 group-hover:translate-x-1 transition-transform">
                            Full Calendar <ChevronRight className="w-3 h-3" />
                        </button>
                    </div>
                </div>

                <div className="flex gap-8">
                    {/* Left: Current Month Mini Grid */}
                    <div className="w-full max-w-[240px]">
                        <h4 className="text-xs font-bold text-muted-foreground uppercase mb-2">{monthName} {currentYear}</h4>
                        <div className="grid grid-cols-7 gap-1 text-[10px] text-center mb-1">
                            {['S', 'M', 'T', 'W', 'T', 'F', 'S'].map((d, i) => <div key={i} className="opacity-30">{d}</div>)}
                        </div>
                        <div className="grid grid-cols-7 gap-1 text-[10px] text-center">
                            {Array.from({ length: startDay }).map((_, i) => <div key={`pad-${i}`} />)}
                            {Array.from({ length: daysInMonth }).map((_, i) => {
                                const day = i + 1;
                                const dateKey = `${currentYear}-${currentMonthIndex}-${day}`;
                                const dayEvents = eventsByDate[dateKey] || [];
                                const hasEvent = dayEvents.length > 0;
                                const primaryType = hasEvent ? dayEvents[0].type : null;

                                return (
                                    <div
                                        key={day}
                                        className={cn(
                                            "aspect-square rounded-full flex items-center justify-center relative",
                                            hasEvent ? `text-white font-bold ${getEventColor(primaryType!)}` : "text-muted-foreground/30"
                                        )}
                                    >
                                        {day}
                                    </div>
                                );
                            })}
                        </div>
                    </div>

                    {/* Right: Upcoming List Preview */}
                    <div className="flex-1 border-l pl-8 hidden md:block">
                        <h4 className="text-xs font-bold text-muted-foreground uppercase mb-3">Up Next</h4>
                        <div className="space-y-3">
                            {upcomingEvents.map((event) => (
                                <div key={event.id} className="flex items-start gap-3">
                                    <div className={cn("w-1 h-8 rounded-full shrink-0 mt-1", getEventColor(event.type))} />
                                    <div>
                                        <div className="font-bold text-sm line-clamp-1">{event.title}</div>
                                        <div className="text-xs text-muted-foreground">
                                            {new Date(event.start_time).toLocaleDateString(undefined, { month: 'short', day: 'numeric' })} • {event.location || "TBD"}
                                        </div>
                                    </div>
                                </div>
                            ))}
                            {upcomingEvents.length === 0 && (
                                <div className="text-sm text-muted-foreground italic">No upcoming events scheduled.</div>
                            )}
                        </div>
                    </div>
                </div>

                {/* Hover overlay hint */}
                <div className="absolute inset-0 bg-primary/5 opacity-0 group-hover:opacity-100 transition-opacity pointer-events-none flex items-center justify-center">
                    <span className="bg-background/80 backdrop-blur px-4 py-2 rounded-full text-xs font-bold shadow-sm">View Details & Tickets</span>
                </div>
            </div>

            <CalendarModal isOpen={isModalOpen} onClose={() => setIsModalOpen(false)} events={events} />
            <AddEventModal isOpen={isAddModalOpen} onClose={() => setIsAddModalOpen(false)} />
        </>
    );
}
