"use client";

import { useState } from "react";
import { Youtube, Twitch, Instagram, Video, Radio } from "lucide-react";
import { cn } from "@/lib/utils";

type SocialPlatform = {
    id: string;
    name: string;
    icon: any;
    color: string;
    isLive?: boolean;
    streamUrl?: string;
};

import { VideoPlayerModal } from "./video-player-modal";

// ... (existing SOCIALS const)
const SOCIALS: SocialPlatform[] = [
    { id: "twitch", name: "Twitch", icon: Twitch, color: "#9146FF", isLive: true, streamUrl: "#" },
    { id: "youtube", name: "YouTube", icon: Youtube, color: "#FF0000", isLive: false },
    { id: "instagram", name: "Instagram", icon: Instagram, color: "#E1306C", isLive: false },
    { id: "tiktok", name: "TikTok", icon: Video, color: "#000000", isLive: false },
];

export function SocialStreamHub() {
    const [activePopup, setActivePopup] = useState<string | null>(null);
    const [isPlayerOpen, setIsPlayerOpen] = useState(false);
    const [activePlatform, setActivePlatform] = useState<SocialPlatform | null>(null);

    const openStream = (platform: SocialPlatform) => {
        if (!platform.isLive) return;
        setActivePlatform(platform);
        setIsPlayerOpen(true);
        setActivePopup(null); // Close hover popup
    };

    return (
        <>
            <div className="fixed top-24 right-6 md:right-12 z-[100] flex flex-col items-end gap-4 pointer-events-none">
                {/* Live Indicator */}
                {SOCIALS.find(s => s.isLive) && (
                    <div
                        className="flex items-center gap-2 bg-red-600 text-white px-4 py-1.5 rounded-full text-xs font-bold shadow-[0_0_15px_rgba(220,38,38,0.7)] animate-pulse mb-3 mr-1 cursor-pointer pointer-events-auto hover:scale-105 transition-transform"
                        onMouseEnter={() => setActivePopup(SOCIALS.find(s => s.isLive)?.id || null)}
                        onMouseLeave={() => setActivePopup(null)}
                        onClick={() => openStream(SOCIALS.find(s => s.isLive)!)}
                    >
                        <span className="relative flex h-3 w-3">
                            <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-white opacity-75"></span>
                            <span className="relative inline-flex rounded-full h-3 w-3 bg-white"></span>
                        </span>
                        LIVE NOW
                    </div>
                )}

                {/* Social Dock */}
                <div className="flex items-center gap-3 bg-black/40 backdrop-blur-xl border border-white/10 p-2 rounded-2xl shadow-xl pointer-events-auto transition-all duration-300 hover:bg-black/60">
                    <span className="text-white/80 text-xs font-medium px-2 uppercase tracking-wider hidden md:block">Connect</span>
                    <div className="h-4 w-px bg-white/20 hidden md:block" />

                    {SOCIALS.map((social) => (
                        <div
                            key={social.id}
                            className="relative group"
                            onMouseEnter={() => setActivePopup(social.id)}
                            onMouseLeave={() => setActivePopup(null)}
                        >
                            <button
                                onClick={() => openStream(social)}
                                className={cn(
                                    "w-10 h-10 rounded-xl flex items-center justify-center transition-all duration-300 hover:scale-110 relative",
                                    social.isLive ? "bg-white text-black ring-2 ring-red-500 ring-offset-2 ring-offset-black" : "bg-black/40 text-white hover:bg-white/20"
                                )}
                            >
                                <social.icon
                                    className={cn("w-5 h-5", social.id === "twitch" && social.isLive && "text-[#9146FF]")}
                                    fill={social.isLive && social.id === "youtube" ? "red" : "none"}
                                />
                                {social.isLive && (
                                    <span className="absolute -top-1 -right-1 w-3 h-3 bg-red-500 rounded-full border-2 border-black" />
                                )}
                            </button>

                            {/* Popup Interaction */}
                            {activePopup === social.id && (
                                <div className="absolute top-full right-0 pt-4 w-64 z-50 animate-in slide-in-from-top-2 fade-in">
                                    <div className="bg-card border text-card-foreground rounded-xl shadow-2xl p-4 cursor-auto">
                                        <div className="flex items-center justify-between mb-3 border-b pb-2">
                                            <div className="flex items-center gap-2 font-bold">
                                                <social.icon className="w-4 h-4 text-primary" />
                                                {social.name}
                                            </div>
                                        </div>

                                        {social.isLive ? (
                                            <div className="space-y-3">
                                                <div
                                                    className="relative aspect-video bg-black rounded-lg overflow-hidden group/video cursor-pointer"
                                                    onClick={() => openStream(social)}
                                                >
                                                    <div className="absolute inset-0 flex items-center justify-center">
                                                        <Video className="w-8 h-8 text-white/50 group-hover/video:text-white transition-colors" />
                                                    </div>
                                                    <div className="absolute top-2 left-2 bg-red-600 text-white text-[10px] font-bold px-1.5 rounded">LIVE</div>
                                                </div>
                                                <button
                                                    onClick={() => openStream(social)}
                                                    className="w-full bg-primary text-primary-foreground py-2 rounded-lg text-sm font-medium hover:bg-primary/90"
                                                >
                                                    Watch Stream
                                                </button>
                                            </div>
                                        ) : (
                                            <div className="text-center py-2 space-y-3">
                                                <p className="text-xs text-muted-foreground">User is offline on {social.name}.</p>
                                                <button className="w-full border py-2 rounded-lg text-sm font-medium hover:bg-muted">
                                                    Visit Profile
                                                </button>
                                            </div>
                                        )}
                                    </div>
                                </div>
                            )}
                        </div>
                    ))}
                </div>
            </div>

            {/* Video Player Modal */}
            {isPlayerOpen && activePlatform && (
                <VideoPlayerModal
                    isOpen={isPlayerOpen}
                    onClose={() => setIsPlayerOpen(false)}
                    platform={activePlatform.id as any}
                    streamerName="Sarah Jenkins"
                />
            )}
        </>
    );
}
