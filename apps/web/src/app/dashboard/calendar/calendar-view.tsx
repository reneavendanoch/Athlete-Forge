"use client";

import { useState } from "react";
import { Calendar as CalendarIcon, MapPin, Clock, Plus } from "lucide-react";
import { AddEventModal } from "@/features/athlete/components/add-event-modal";

interface Event {
    id: string;
    athlete_id: string;
    title: string;
    type: string;
    start_time: string;
    end_time: string;
    location: string;
    notes: string;
}

interface CalendarViewProps {
    events: Event[];
}

export function CalendarView({ events }: CalendarViewProps) {
    const [isModalOpen, setIsModalOpen] = useState(false);

    return (
        <div className="p-8 space-y-8 min-h-screen bg-muted/5">
            <div className="flex items-center justify-between">
                <div>
                    <h1 className="text-3xl font-black tracking-tight">Season Calendar</h1>
                    <p className="text-muted-foreground">Manage your matches, training, and events.</p>
                </div>
                <button
                    onClick={() => setIsModalOpen(true)}
                    className="bg-primary text-primary-foreground font-bold py-2 px-4 rounded-xl flex items-center gap-2 text-sm shadow-lg hover:shadow-primary/25 transition-all"
                >
                    <Plus className="w-4 h-4" /> Add Event
                </button>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {(events || []).map((event) => (
                    <div key={event.id} className="bg-card border rounded-3xl p-6 shadow-sm hover:shadow-md transition-all group">
                        <div className="flex items-start justify-between mb-4">
                            <div className={`
                                px-3 py-1 rounded-full text-xs font-bold uppercase tracking-wider
                                ${event.type === 'match' ? 'bg-blue-100 text-blue-700' :
                                    event.type === 'training' ? 'bg-emerald-100 text-emerald-700' :
                                        'bg-slate-100 text-slate-700'}
                            `}>
                                {event.type}
                            </div>
                            <div className="text-xs font-bold text-muted-foreground">
                                {new Date(event.start_time).toLocaleDateString()}
                            </div>
                        </div>

                        <h3 className="font-bold text-lg mb-2 group-hover:text-primary transition-colors">{event.title}</h3>

                        <div className="space-y-2 text-sm text-muted-foreground">
                            {event.location && (
                                <div className="flex items-center gap-2">
                                    <MapPin className="w-4 h-4" />
                                    {event.location}
                                </div>
                            )}
                            <div className="flex items-center gap-2">
                                <Clock className="w-4 h-4" />
                                {new Date(event.start_time).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
                            </div>
                        </div>
                    </div>
                ))}
                {(events || []).length === 0 && (
                    <div className="col-span-full text-center py-20 text-muted-foreground bg-card border rounded-3xl border-dashed">
                        No upcoming events scheduled. Add one to get started!
                    </div>
                )}
            </div>

            <AddEventModal isOpen={isModalOpen} onClose={() => setIsModalOpen(false)} />
        </div>
    );
}
