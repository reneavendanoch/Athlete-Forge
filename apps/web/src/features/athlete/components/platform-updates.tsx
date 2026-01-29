"use client";

import { Bell, Megaphone, Wrench, Sparkles, ChevronRight } from "lucide-react";
import { cn } from "@/lib/utils";

export interface PlatformUpdate {
    id: string;
    title: string;
    content: string;
    type: 'feature' | 'maintenance' | 'announcement';
    created_at: string;
}

const getIcon = (type: PlatformUpdate['type']) => {
    switch (type) {
        case 'feature': return Sparkles;
        case 'maintenance': return Wrench;
        default: return Megaphone;
    }
};

const getColor = (type: PlatformUpdate['type']) => {
    switch (type) {
        case 'feature': return "text-purple-500 bg-purple-500/10";
        case 'maintenance': return "text-amber-500 bg-amber-500/10";
        default: return "text-blue-500 bg-blue-500/10";
    }
};

export function PlatformUpdates({ updates }: { updates: PlatformUpdate[] }) {
    if (!updates || updates.length === 0) {
        return (
            <div className="bg-card border rounded-2xl p-6 shadow-sm">
                <div className="flex items-center gap-2 mb-4">
                    <Bell className="w-5 h-5 text-primary" />
                    <h3 className="font-bold text-lg">Platform Updates</h3>
                </div>
                <p className="text-sm text-muted-foreground">No new updates at this time.</p>
            </div>
        );
    }

    return (
        <div className="bg-card border rounded-2xl p-6 shadow-sm">
            <div className="flex items-center justify-between mb-4">
                <div className="flex items-center gap-2">
                    <Bell className="w-5 h-5 text-primary" />
                    <h3 className="font-bold text-lg">Platform Updates</h3>
                </div>
                <span className="text-xs bg-primary/10 text-primary px-2 py-1 rounded-full font-bold">New</span>
            </div>

            <div className="space-y-4">
                {updates.map((update) => {
                    const Icon = getIcon(update.type);
                    return (
                        <div key={update.id} className="flex gap-3 group cursor-pointer">
                            <div className={cn("w-8 h-8 rounded-full flex items-center justify-center shrink-0 mt-0.5", getColor(update.type))}>
                                <Icon className="w-4 h-4" />
                            </div>
                            <div className="flex-1">
                                <h4 className="text-sm font-bold leading-tight group-hover:text-primary transition-colors flex items-center gap-1">
                                    {update.title}
                                    <ChevronRight className="w-3 h-3 opacity-0 group-hover:opacity-100 transition-opacity" />
                                </h4>
                                <p className="text-xs text-muted-foreground mt-1 line-clamp-2">{update.content}</p>
                                <div className="text-[10px] text-muted-foreground mt-1 uppercase font-bold tracking-wider opacity-60">
                                    {new Date(update.created_at).toLocaleDateString()} • {update.type}
                                </div>
                            </div>
                        </div>
                    );
                })}
            </div>

            <button className="w-full mt-4 text-xs font-bold text-muted-foreground hover:text-primary transition-colors text-center py-2">
                View All Updates
            </button>
        </div>
    );
}
