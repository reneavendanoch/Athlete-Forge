"use client";

import { useState } from "react";
import { Shield, Calendar, MapPin, Award, ChevronRight, Plus, Edit2, Globe } from "lucide-react";
import { cn } from "@/lib/utils";

// Mock Data for Club History
const CLUB_HISTORY = [
    {
        id: 1,
        name: "Volley Pro Italia",
        logo: "https://images.unsplash.com/photo-1599305445671-ac291c95aaa9?w=100&h=100&fit=crop",
        country: "Italy",
        period: "2023 - Present",
        category: "Pro",
        compensation: false // Current club
    },
    {
        id: 2,
        name: "Berlin VC",
        logo: "https://images.unsplash.com/photo-1561037404-61cd46aa615b?w=100&h=100&fit=crop",
        country: "Germany",
        period: "2021 - 2023",
        category: "Pro",
        compensation: true // Eligible for solidarity/training comp
    },
    {
        id: 3,
        name: "Youth Academy",
        logo: "https://images.unsplash.com/photo-1546519638-68e109498ee2?w=100&h=100&fit=crop",
        country: "USA",
        period: "2018 - 2021",
        category: "Development",
        compensation: true // Eligible for training comp
    }
];

export function ClubHistoryWidget() {
    const [history, setHistory] = useState(CLUB_HISTORY);

    return (
        <div className="bg-card border rounded-3xl overflow-hidden shadow-sm flex flex-col">
            {/* Header */}
            <div className="p-6 border-b flex items-center justify-between bg-muted/20">
                <h3 className="font-bold flex items-center gap-2 text-primary">
                    <Shield className="w-5 h-5" />
                    Club Career
                </h3>
                <button className="p-2 hover:bg-background rounded-full transition-colors text-muted-foreground hover:text-primary">
                    <Edit2 className="w-4 h-4" />
                </button>
            </div>

            {/* Current Club Highlight */}
            <div className="p-6 bg-gradient-to-br from-primary/5 to-transparent border-b">
                <p className="text-xs font-bold text-muted-foreground uppercase tracking-widest mb-3">Current Team</p>
                <div className="flex items-center gap-4">
                    <div className="w-16 h-16 bg-white rounded-2xl shadow-sm border p-2 flex items-center justify-center">
                        <img
                            src={CLUB_HISTORY[0].logo}
                            alt={CLUB_HISTORY[0].name}
                            className="w-full h-full object-contain rounded-lg"
                        />
                    </div>
                    <div>
                        <h4 className="font-black text-xl leading-tight">{CLUB_HISTORY[0].name}</h4>
                        <div className="flex items-center gap-2 text-sm text-muted-foreground mt-1">
                            <MapPin className="w-3 h-3" />
                            <span>{CLUB_HISTORY[0].country}</span>
                            <span className="text-primary font-bold bg-primary/10 px-2 py-0.5 rounded text-[10px] uppercase">
                                {CLUB_HISTORY[0].category}
                            </span>
                        </div>
                    </div>
                </div>
            </div>

            {/* History List (Formation Rights) */}
            <div className="flex-1 p-0">
                <div className="px-6 py-4 bg-muted/20 border-b flex items-center justify-between">
                    <p className="text-xs font-bold text-muted-foreground uppercase tracking-widest">Formation History</p>
                    <button className="text-xs font-bold text-primary flex items-center gap-1 hover:underline">
                        <Plus className="w-3 h-3" /> Add
                    </button>
                </div>

                <div className="divide-y">
                    {history.slice(1).map((club) => (
                        <div key={club.id} className="p-4 hover:bg-muted/30 transition-colors flex items-center gap-3 group cursor-pointer">
                            <div className="w-10 h-10 bg-white rounded-lg border p-1 shrink-0">
                                <img
                                    src={club.logo}
                                    alt={club.name}
                                    className="w-full h-full object-contain rounded"
                                />
                            </div>
                            <div className="flex-1 min-w-0">
                                <div className="flex items-center justify-between mb-0.5">
                                    <h5 className="font-bold text-sm truncate">{club.name}</h5>
                                    {club.compensation && (
                                        <span className="text-[10px] bg-green-500/10 text-green-600 font-bold px-1.5 py-0.5 rounded border border-green-500/20" title="Formation Rights / Solidarity Eligible">
                                            Rights Owed
                                        </span>
                                    )}
                                </div>
                                <div className="flex items-center gap-2 text-xs text-muted-foreground">
                                    <span className="flex items-center gap-1">
                                        <Calendar className="w-3 h-3" />
                                        {club.period}
                                    </span>
                                    <span>•</span>
                                    <span>{club.country}</span>
                                </div>
                            </div>
                            <ChevronRight className="w-4 h-4 text-muted-foreground/50 group-hover:text-primary transition-colors" />
                        </div>
                    ))}
                </div>
            </div>

            {/* Footer Action */}
            <div className="p-4 bg-muted/20 text-center border-t">
                <button className="text-xs font-bold text-muted-foreground hover:text-primary transition-colors flex items-center justify-center gap-1 w-full">
                    <Globe className="w-3 h-3" />
                    View FIFA Passport
                </button>
            </div>
        </div>
    );
}
