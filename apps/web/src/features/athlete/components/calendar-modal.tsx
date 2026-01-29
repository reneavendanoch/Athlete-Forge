"use client";

import { useState } from "react";
import { ChevronLeft, ChevronRight, MapPin, Ticket, Calendar, Clock, Trophy, X } from "lucide-react";
import { cn } from "@/lib/utils";

// Re-using Event interface, could share in a types file but inline for now
interface Event {
    id: string;
    title: string;
    start_time: string;
    end_time?: string;
    location?: string;
    type: 'match' | 'training' | 'appearance' | 'other';
    ticketLink?: string; // New field for tickets
    price?: string;      // New field
}

interface CalendarModalProps {
    isOpen: boolean;
    onClose: () => void;
    events: Event[];
}

const MONTHS = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];

// Helper to get days in month
const getDaysInMonth = (month: number, year: number) => new Date(year, month + 1, 0).getDate();

export function CalendarModal({ isOpen, onClose, events }: CalendarModalProps) {
    const [currentYear, setCurrentYear] = useState(new Date().getFullYear());
    const [selectedEvent, setSelectedEvent] = useState<Event | null>(null);

    // Group events by date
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

    if (!isOpen) return null;

    return (
        <div className="fixed inset-0 z-[150] flex items-center justify-center p-4">
            <div className="absolute inset-0 bg-background/80 backdrop-blur-sm" onClick={onClose} />
            <div className="relative bg-card border rounded-3xl shadow-2xl w-full max-w-5xl h-[85vh] flex flex-col overflow-hidden animate-in fade-in zoom-in-95 duration-200">

                {/* Header */}
                <div className="p-6 border-b flex items-center justify-between shrink-0">
                    <div>
                        <h2 className="text-2xl font-bold flex items-center gap-2">
                            <Calendar className="w-6 h-6 text-primary" />
                            Season Schedule
                        </h2>
                        <p className="text-muted-foreground">Manage your viewing schedule and get tickets.</p>
                    </div>
                    <button onClick={onClose} className="p-2 hover:bg-muted rounded-full transition-colors">
                        <X className="w-6 h-6" />
                    </button>
                </div>

                <div className="flex flex-1 overflow-hidden">
                    {/* Left: Calendar Grid */}
                    <div className="flex-1 p-6 overflow-y-auto custom-scrollbar">
                        <div className="flex items-center justify-between mb-6">
                            <div className="flex items-center gap-4">
                                <h3 className="text-xl font-bold">{currentYear}</h3>
                                <div className="flex items-center gap-1 bg-muted p-1 rounded-lg">
                                    <button onClick={() => setCurrentYear(y => y - 1)} className="p-1 hover:bg-background rounded text-xs"><ChevronLeft className="w-4 h-4" /></button>
                                    <button onClick={() => setCurrentYear(y => y + 1)} className="p-1 hover:bg-background rounded text-xs"><ChevronRight className="w-4 h-4" /></button>
                                </div>
                            </div>

                            {/* Filter Legend */}
                            <div className="flex gap-4 text-xs font-medium">
                                <div className="flex items-center gap-1.5"><div className="w-2.5 h-2.5 rounded-full bg-red-500" /> Matches</div>
                                <div className="flex items-center gap-1.5"><div className="w-2.5 h-2.5 rounded-full bg-blue-500" /> Training</div>
                                <div className="flex items-center gap-1.5"><div className="w-2.5 h-2.5 rounded-full bg-purple-500" /> Appearances</div>
                            </div>
                        </div>

                        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-x-8 gap-y-10">
                            {MONTHS.map((monthName, monthIndex) => {
                                const daysInMonth = getDaysInMonth(monthIndex, currentYear);
                                const startDay = new Date(currentYear, monthIndex, 1).getDay();

                                return (
                                    <div key={monthName}>
                                        <h4 className="font-bold mb-3 text-sm border-b pb-1">{monthName}</h4>
                                        <div className="grid grid-cols-7 gap-1 text-xs text-center mb-1">
                                            {['S', 'M', 'T', 'W', 'T', 'F', 'S'].map((d, i) => <div key={i} className="text-muted-foreground font-medium">{d}</div>)}
                                        </div>
                                        <div className="grid grid-cols-7 gap-1 text-sm">
                                            {Array.from({ length: startDay }).map((_, i) => <div key={`pad-${i}`} />)}
                                            {Array.from({ length: daysInMonth }).map((_, i) => {
                                                const day = i + 1;
                                                const dateKey = `${currentYear}-${monthIndex}-${day}`;
                                                const dayEvents = eventsByDate[dateKey] || [];
                                                const hasEvent = dayEvents.length > 0;
                                                const primaryType = hasEvent ? dayEvents[0].type : null;
                                                const isSelected = selectedEvent && new Date(selectedEvent.start_time).getDate() === day && new Date(selectedEvent.start_time).getMonth() === monthIndex;

                                                return (
                                                    <button
                                                        key={day}
                                                        onClick={() => hasEvent ? setSelectedEvent(dayEvents[0]) : null}
                                                        disabled={!hasEvent}
                                                        className={cn(
                                                            "aspect-square rounded-full flex items-center justify-center relative transition-all",
                                                            hasEvent
                                                                ? `${getEventColor(primaryType!)} text-white font-bold hover:scale-110 shadow-sm`
                                                                : "text-muted-foreground/30",
                                                            isSelected ? "ring-2 ring-offset-2 ring-primary scale-110 z-10" : ""
                                                        )}
                                                    >
                                                        {day}
                                                    </button>
                                                );
                                            })}
                                        </div>
                                    </div>
                                );
                            })}
                        </div>
                    </div>

                    {/* Right: Event Details Panel */}
                    <div className="w-80 border-l bg-muted/30 p-6 flex flex-col shrink-0">
                        <h3 className="font-bold text-lg mb-6">Event Details</h3>

                        {selectedEvent ? (
                            <div className="space-y-6 animate-in slide-in-from-right-2 duration-300">
                                <div className={cn("inline-flex px-3 py-1 rounded-full text-xs font-bold text-white uppercase tracking-wider", getEventColor(selectedEvent.type))}>
                                    {selectedEvent.type}
                                </div>

                                <div>
                                    <h2 className="text-2xl font-black leading-tight mb-2">{selectedEvent.title}</h2>
                                    <p className="text-muted-foreground text-sm flex items-center gap-1.5">
                                        <MapPin className="w-4 h-4" />
                                        {selectedEvent.location || "TBD"}
                                    </p>
                                </div>

                                <div className="space-y-4 bg-background p-4 rounded-xl border shadow-sm">
                                    <div className="flex items-center gap-3">
                                        <div className="w-10 h-10 rounded-full bg-primary/10 flex items-center justify-center text-primary">
                                            <Calendar className="w-5 h-5" />
                                        </div>
                                        <div>
                                            <div className="text-xs text-muted-foreground uppercase font-bold">Date</div>
                                            <div className="font-semibold">{new Date(selectedEvent.start_time).toLocaleDateString(undefined, { weekday: 'long', month: 'long', day: 'numeric' })}</div>
                                        </div>
                                    </div>
                                    <div className="flex items-center gap-3">
                                        <div className="w-10 h-10 rounded-full bg-primary/10 flex items-center justify-center text-primary">
                                            <Clock className="w-5 h-5" />
                                        </div>
                                        <div>
                                            <div className="text-xs text-muted-foreground uppercase font-bold">Time</div>
                                            <div className="font-semibold">{new Date(selectedEvent.start_time).toLocaleTimeString(undefined, { hour: '2-digit', minute: '2-digit' })}</div>
                                        </div>
                                    </div>
                                </div>

                                {selectedEvent.type === 'match' && (
                                    <div className="mt-auto pt-6 border-t">
                                        <div className="flex items-center justify-between mb-4">
                                            <span className="font-bold text-lg">Tickets</span>
                                            <span className="font-mono text-xl">{selectedEvent.price || "$25.00"}</span>
                                        </div>
                                        <button className="w-full py-3 bg-primary text-primary-foreground font-bold rounded-xl hover:opacity-90 transition-opacity flex items-center justify-center gap-2 shadow-lg hover:shadow-primary/25">
                                            <Ticket className="w-4 h-4" />
                                            Get Tickets
                                        </button>
                                        <p className="text-xs text-center mt-3 text-muted-foreground">
                                            Verified resale through AthleteForge.
                                        </p>
                                    </div>
                                )}
                            </div>
                        ) : (
                            <div className="flex flex-col items-center justify-center h-full text-center opacity-50 space-y-4">
                                <Trophy className="w-16 h-16 text-muted-foreground" />
                                <p>Select a highlighted date to view event details and tickets.</p>
                            </div>
                        )}
                    </div>
                </div>
            </div>
        </div>
    );
}
