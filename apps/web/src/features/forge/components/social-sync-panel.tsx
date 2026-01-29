"use client";

import { Check, Copy, ExternalLink, Instagram, RefreshCcw, Twitter, Youtube } from "lucide-react";
import { useState } from "react";
import { cn } from "@/lib/utils";

const PLATFORMS = [
    { id: "instagram", name: "Instagram", icon: Instagram, color: "text-pink-500", connected: true },
    {
        id: "tiktok", name: "TikTok", icon: ({ className }: { className?: string }) => (
            <svg viewBox="0 0 24 24" fill="currentColor" className={className}>
                <path d="M19.59 6.69a4.83 4.83 0 0 1-3.77-4.25V2h-3.45v13.67a2.89 2.89 0 0 1-5.2 1.74 2.89 2.89 0 0 1 2.31-4.64 2.93 2.93 0 0 1 .88.13V9.4a6.84 6.84 0 0 0-1-.05A6.33 6.33 0 0 0 5 20.1a6.34 6.34 0 0 0 10.86-4.43v-7a8.16 8.16 0 0 0 4.77 1.52v-3.4a4.85 4.85 0 0 1-1-.1z" />
            </svg>
        ), color: "text-foreground", connected: false
    },
    { id: "youtube", name: "YouTube", icon: Youtube, color: "text-red-600", connected: false },
    { id: "x", name: "X (Twitter)", icon: Twitter, color: "text-blue-400", connected: true },
    {
        id: "spotify", name: "Spotify", icon: ({ className }: { className?: string }) => (
            <svg viewBox="0 0 24 24" fill="currentColor" className={className}>
                <path d="M12 2a10 10 0 1 0 10 10A10 10 0 0 0 12 2zm4.59 14.42a.63.63 0 0 1-.86.21c-2.36-1.44-5.32-1.77-8.82-.97a.64.64 0 0 1-.27-1.24c3.85-.88 7.14-.49 9.77 1.12a.63.63 0 0 1 .18.88zm1.22-2.71a.79.79 0 0 1-1.09.26c-2.73-1.68-6.9-2.17-10.13-1.19a.79.79 0 0 1-.46-1.52c3.71-1.12 8.36-.57 11.45 1.35a.79.79 0 0 1 .23 1.1zm.1-2.77c-3.27-1.94-8.67-2.12-11.79-1.17a.95.95 0 0 1-.55-1.83c3.67-1.11 9.68-.9 13.5 1.36a.95.95 0 0 1-1.16 1.64z" />
            </svg>
        ), color: "text-green-500", connected: false
    },
];

export function SocialSyncPanel() {
    const [platforms, setPlatforms] = useState(PLATFORMS);

    const toggleConnection = (id: string) => {
        setPlatforms(prev => prev.map(p =>
            p.id === id ? { ...p, connected: !p.connected } : p
        ));
    };

    return (
        <div className="space-y-6">
            <div className="flex items-center justify-between">
                <div>
                    <h3 className="text-lg font-bold">Connected Accounts</h3>
                    <p className="text-sm text-muted-foreground">Sync your content automatically.</p>
                </div>
                <button className="text-xs flex items-center gap-1.5 bg-muted hover:bg-muted/80 px-3 py-1.5 rounded-full transition-colors">
                    <RefreshCcw className="w-3 h-3" />
                    Sync Now
                </button>
            </div>

            <div className="space-y-3">
                {platforms.map((platform) => (
                    <div
                        key={platform.id}
                        className={cn(
                            "flex items-center justify-between p-4 rounded-xl border transition-all",
                            platform.connected ? "bg-card border-border" : "bg-muted/30 border-transparent opacity-80 hover:opacity-100"
                        )}
                    >
                        <div className="flex items-center gap-4">
                            <div className={cn(
                                "w-10 h-10 rounded-full flex items-center justify-center bg-background",
                                platform.color
                            )}>
                                {(() => {
                                    const Icon = platform.icon;
                                    return <Icon className="w-5 h-5" />;
                                })()}
                            </div>
                            <div>
                                <div className="font-semibold">{platform.name}</div>
                                <div className="text-xs text-muted-foreground flex items-center gap-1">
                                    {platform.connected ? (
                                        <span className="text-green-500 flex items-center gap-1">
                                            <div className="w-1.5 h-1.5 rounded-full bg-current animate-pulse" />
                                            Active Sync
                                        </span>
                                    ) : (
                                        "Not Connected"
                                    )}
                                </div>
                            </div>
                        </div>

                        <div className="flex items-center gap-3">
                            {platform.connected && (
                                <div className="flex items-center gap-2 mr-2">
                                    <span className="text-xs font-medium text-muted-foreground">Auto-Import</span>
                                    <div className="h-5 w-9 bg-primary/20 rounded-full relative cursor-pointer">
                                        <div className="absolute right-0.5 top-0.5 w-4 h-4 rounded-full bg-primary shadow-sm" />
                                    </div>
                                </div>
                            )}

                            <button
                                onClick={() => toggleConnection(platform.id)}
                                className={cn(
                                    "px-4 py-2 rounded-lg text-xs font-bold transition-all border",
                                    platform.connected
                                        ? "border-destructive/20 text-destructive hover:bg-destructive/10 bg-transparent"
                                        : "border-primary/20 text-primary hover:bg-primary/10 bg-transparent"
                                )}
                            >
                                {platform.connected ? "Disconnect" : "Connect"}
                            </button>
                        </div>
                    </div>
                ))}
            </div>

            <div className="p-4 bg-muted/30 rounded-xl border border-dashed text-center">
                <p className="text-xs text-muted-foreground mb-3">
                    Don't see your platform? Request a new integration.
                </p>
                <button className="text-xs font-medium text-primary hover:underline">
                    View Integration Roadmap
                </button>
            </div>
        </div>
    );
}
