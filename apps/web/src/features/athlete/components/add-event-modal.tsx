"use client";

import { useActionState, useEffect } from "react";
import { addEvent } from "@/app/dashboard/actions";
import { Calendar, MapPin, Clock, Type, X } from "lucide-react";
import { cn } from "@/lib/utils";

const initialState = {
    message: "",
    error: "",
    success: false
};

export function AddEventModal({ isOpen, onClose }: { isOpen: boolean; onClose: () => void }) {
    const [state, formAction, isPending] = useActionState(addEvent, initialState);

    useEffect(() => {
        if (state.success) {
            const t = setTimeout(() => {
                onClose();
            }, 1000);
            return () => clearTimeout(t);
        }
    }, [state.success, onClose]);

    if (!isOpen) return null;

    return (
        <div className="fixed inset-0 z-[200] flex items-center justify-center p-4 bg-black/50 backdrop-blur-sm">
            <div className="bg-card border text-card-foreground p-6 rounded-2xl shadow-xl w-full max-w-md animate-in zoom-in-95">
                <div className="flex justify-between items-center mb-6">
                    <h3 className="font-bold text-lg flex items-center gap-2">
                        <Calendar className="w-5 h-5 text-primary" />
                        Schedule Event
                    </h3>
                    <button onClick={onClose}><X className="w-5 h-5 text-muted-foreground" /></button>
                </div>

                <form action={formAction} className="space-y-4">
                    <div>
                        <label className="text-xs font-bold uppercase text-muted-foreground mb-1 block">Title</label>
                        <div className="relative">
                            <span className="absolute left-3 top-2.5"><Type className="w-4 h-4 text-muted-foreground" /></span>
                            <input
                                name="title"
                                type="text"
                                required
                                className="w-full bg-background border rounded-xl py-2 pl-9 pr-4 focus:ring-2 ring-primary outline-none"
                                placeholder="e.g. Championship Final"
                            />
                        </div>
                    </div>

                    <div className="grid grid-cols-2 gap-4">
                        <div>
                            <label className="text-xs font-bold uppercase text-muted-foreground mb-1 block">Type</label>
                            <select
                                name="type"
                                className="w-full bg-background border rounded-xl py-2 px-3 appearance-none focus:ring-2 ring-primary outline-none"
                            >
                                <option value="match">Match</option>
                                <option value="training">Training</option>
                                <option value="appearance">Appearance</option>
                                <option value="other">Other</option>
                            </select>
                        </div>

                        <div>
                            <label className="text-xs font-bold uppercase text-muted-foreground mb-1 block">Time</label>
                            <input
                                name="start_time"
                                type="datetime-local"
                                required
                                className="w-full bg-background border rounded-xl py-2 px-3 focus:ring-2 ring-primary outline-none"
                                defaultValue={new Date().toISOString().slice(0, 16)}
                            />
                        </div>
                    </div>

                    <div>
                        <label className="text-xs font-bold uppercase text-muted-foreground mb-1 block">Location</label>
                        <div className="relative">
                            <MapPin className="absolute left-3 top-2.5 w-4 h-4 text-muted-foreground" />
                            <input
                                name="location"
                                className="w-full bg-background border rounded-xl py-2 pl-9 pr-4 focus:ring-2 ring-primary outline-none"
                                placeholder="Venue or Address"
                            />
                        </div>
                    </div>

                    {state.error && <p className="text-red-500 text-sm bg-red-500/10 p-2 rounded">{state.error}</p>}
                    {state.success && <p className="text-green-500 text-sm bg-green-500/10 p-2 rounded">Event scheduled!</p>}

                    <button
                        type="submit"
                        disabled={isPending || state.success}
                        className={cn(
                            "w-full font-bold py-3 rounded-xl flex items-center justify-center gap-2 transition-all",
                            state.success ? "bg-green-500 text-white" : "bg-primary text-primary-foreground hover:bg-primary/90"
                        )}
                    >
                        {isPending ? "Scheduling..." : state.success ? "Done" : "Confirm Event"}
                    </button>
                </form>
            </div>
        </div>
    );
}
