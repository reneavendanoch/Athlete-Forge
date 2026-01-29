"use client";

import { LivePulseManager } from "@/features/athlete/components/live-pulse-manager";
import { SocialFeed } from "@/features/athlete/components/social-feed";
import { BroadcastComposer } from "@/features/athlete/components/broadcast-composer";
import { Zap } from "lucide-react";

export default function LivePulsePage() {
    return (
        <div className="flex-1 space-y-8 p-8 pt-6">
            <div className="flex items-center justify-between space-y-2">
                <h2 className="text-3xl font-bold tracking-tight">Live Pulse</h2>
                <BroadcastComposer />
            </div>

            {/* Connection Manager */}
            <LivePulseManager />

            {/* Unified Social Feed */}
            <div className="space-y-6">
                <div className="flex items-center gap-2 border-b pb-4">
                    <div className="p-2 bg-yellow-500/10 rounded-lg text-yellow-600">
                        <Zap className="w-5 h-5" />
                    </div>
                    <div>
                        <h3 className="font-bold text-xl">Unified Feed</h3>
                        <p className="text-xs text-muted-foreground">Live updates from all your connected platforms.</p>
                    </div>
                </div>
                <SocialFeed />
            </div>
        </div>
    );
}
