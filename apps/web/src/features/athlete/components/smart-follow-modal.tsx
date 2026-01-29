"use client";

import { Check, ChevronDown, Heart, Dumbbell, Trophy, Video, ShoppingBag } from "lucide-react";
import { useState, useEffect } from "react";
import { cn } from "@/lib/utils";

export const CHANNELS = [
    {
        id: 'training',
        label: 'The Grind',
        icon: Dumbbell,
        color: 'text-orange-500',
        description: 'Workouts, Strava logs, nutrition & recovery.'
    },
    {
        id: 'gameday',
        label: 'Gameday',
        icon: Trophy,
        color: 'text-yellow-500',
        description: 'Match scores, highlights & verified stats.'
    },
    {
        id: 'lifestyle',
        label: 'Lifestyle',
        icon: Video,
        color: 'text-purple-500',
        description: 'Vlogs, behind-the-scenes & daily updates.'
    },
    {
        id: 'drops',
        label: 'Gear & Drops',
        icon: ShoppingBag,
        color: 'text-pink-500',
        description: 'Merch drops, gear reviews & exclusive offers.'
    }
];

interface SmartFollowModalProps {
    isOpen: boolean;
    onClose: () => void;
    activeChannels: string[];
    onUpdateChannels: (channels: string[]) => void;
    onUnfollow: () => void;
}

export function SmartFollowModal({ isOpen, onClose, activeChannels, onUpdateChannels, onUnfollow }: SmartFollowModalProps) {
    if (!isOpen) return null;

    const toggleChannel = (id: string) => {
        onUpdateChannels(
            activeChannels.includes(id)
                ? activeChannels.filter(c => c !== id)
                : [...activeChannels, id]
        );
    };

    return (
        <div className="fixed inset-0 z-[100] flex items-center justify-center p-4">
            {/* Backdrop */}
            <div
                className="absolute inset-0 bg-black/60 backdrop-blur-sm animate-in fade-in duration-200"
                onClick={onClose}
            />

            {/* Modal Content */}
            <div className="relative w-full max-w-md bg-card border-none rounded-3xl shadow-2xl overflow-hidden animate-in zoom-in-95 fade-in duration-200">
                {/* Header with visual */}
                <div className="relative bg-gradient-to-br from-primary/10 to-primary/5 p-6 border-b">
                    <div className="flex justify-between items-start">
                        <div>
                            <h4 className="text-xl font-bold mb-1 flex items-center gap-2">
                                <Heart className="w-5 h-5 text-primary fill-primary" />
                                Tailor Your Feed
                            </h4>
                            <p className="text-sm text-muted-foreground">Select what you want to see from Sarah.</p>
                        </div>
                        <button
                            onClick={onClose}
                            className="p-1 hover:bg-black/5 rounded-full transition-colors"
                        >
                            <ChevronDown className="w-5 h-5 text-muted-foreground" />
                        </button>
                    </div>
                </div>

                <div className="p-4 space-y-2 bg-background">
                    {CHANNELS.map(channel => {
                        const isActive = activeChannels.includes(channel.id);
                        return (
                            <button
                                key={channel.id}
                                onClick={() => toggleChannel(channel.id)}
                                className={cn(
                                    "w-full flex items-center gap-4 p-4 rounded-2xl transition-all text-left group/btn relative overflow-hidden border",
                                    isActive
                                        ? "bg-primary/5 border-primary/20 shadow-sm"
                                        : "bg-card border-transparent hover:bg-muted hover:border-border/50"
                                )}
                            >
                                <div className={cn(
                                    "p-3 rounded-full shrink-0 transition-all",
                                    isActive ? "bg-background shadow-md scale-110" : "bg-muted"
                                )}>
                                    <channel.icon className={cn("w-5 h-5", isActive ? channel.color : "text-muted-foreground")} />
                                </div>
                                <div className="flex-1 relative z-10">
                                    <div className="font-bold text-base flex items-center gap-2">
                                        {channel.label}
                                        {isActive && <Check className="w-4 h-4 text-primary animate-in zoom-in" />}
                                    </div>
                                    <p className="text-sm text-muted-foreground leading-tight mt-0.5">
                                        {channel.description}
                                    </p>
                                </div>
                                {isActive && (
                                    <div className="absolute left-0 top-0 bottom-0 w-1.5 bg-primary" />
                                )}
                            </button>
                        )
                    })}
                </div>

                <div className="p-4 border-t bg-muted/30 flex justify-between items-center gap-4">
                    <button
                        onClick={onUnfollow}
                        className="text-sm font-bold text-muted-foreground hover:text-red-500 hover:bg-red-500/10 px-4 py-2.5 rounded-xl transition-all"
                    >
                        Unfollow
                    </button>
                    <button
                        onClick={onClose}
                        className="flex-1 text-sm font-bold bg-primary text-primary-foreground px-4 py-2.5 rounded-xl hover:bg-primary/90 transition-all shadow-lg shadow-primary/20"
                    >
                        Save Preferences
                    </button>
                </div>
            </div>
        </div>
    );
}
