"use client";

import { Activity, ShoppingBag, Youtube, Twitch, Instagram, MapPin, Heart, DollarSign, Clock, Zap, Play, ExternalLink, Lock } from "lucide-react";
import { cn } from "@/lib/utils";
import { useState } from "react";

type ActivityType = 'social' | 'training' | 'commerce' | 'live' | 'wellness';

interface ActivityItem {
    id: string;
    type: ActivityType;
    platform: 'instagram' | 'tiktok' | 'youtube' | 'twitch' | 'strava' | 'whoop' | 'shopify' | 'garmin';
    time: string;
    title: string;
    description?: string;
    metrics?: { label: string; value: string }[];
    image?: string;
    link?: string;
    isLive?: boolean;
    isLocked?: boolean; // New: For Subscriber Only content
}

const ACTIVITIES: ActivityItem[] = [
    {
        id: "1",
        type: "live",
        platform: "twitch",
        time: "Now",
        title: "Warzone with Subscribers",
        description: "Join the squad! Giveaways every win.",
        isLive: true,
        link: "#",
        image: "https://images.unsplash.com/photo-1542751371-adc38448a05e?auto=format&fit=crop&q=80&w=300&h=200",
        metrics: [
            { label: "Viewers", value: "1.2K" },
            { label: "Uptime", value: "0:45" },
            { label: "Wins", value: "3" }
        ]
    },
    {
        id: "2",
        type: "commerce",
        platform: "shopify",
        time: "1h ago",
        title: "Signature Hoodie Drop",
        description: "Limited edition 'Stealth Black' colorway just dropped. Low stock alert.",
        image: "https://images.unsplash.com/photo-1556906781-9a412961d289?auto=format&fit=crop&q=80&w=200&h=200",
        metrics: [
            { label: "Price", value: "$59.99" },
            { label: "Stock", value: "< 20" },
            { label: "Sold", value: "142" }
        ],
        link: "#store"
    },
    {
        id: "3",
        type: "training",
        platform: "strava",
        time: "3h ago",
        title: "Recovery Run",
        description: "Austin Trail loop. Feeling fresh after the match.",
        metrics: [
            { label: "Dist", value: "5.2 km" },
            { label: "Pace", value: "4:45 /km" },
            { label: "HR", value: "135 avg" },
            { label: "Cal", value: "450" }
        ],
        isLocked: true // Locked Content
    },
    {
        id: "4",
        type: "social",
        platform: "instagram",
        time: "5h ago",
        title: "Matchday Highlights",
        description: "Great team effort yesterday. On to the finals! 🚀 #ChampionshipMindset",
        image: "https://images.unsplash.com/photo-1574629810360-7efbbe195018?auto=format&fit=crop&q=80&w=300&h=300",
        metrics: [
            { label: "Likes", value: "12.4K" },
            { label: "Comments", value: "342" },
            { label: "Shares", value: "850" }
        ]
    },
    {
        id: "5",
        type: "wellness",
        platform: "whoop",
        time: "08:30 AM",
        title: "Morning Recovery",
        description: "Ready to perform. Sleep performance was optimal.",
        metrics: [
            { label: "Recovery", value: "94%" },
            { label: "Strain", value: "4.2" },
            { label: "Sleep", value: "8h 12m" },
            { label: "HRV", value: "145" }
        ],
        isLocked: true // Locked Content
    }
];

const PlatformIcon = ({ platform }: { platform: ActivityItem['platform'] }) => {
    switch (platform) {
        case 'twitch': return <Twitch className="w-4 h-4 text-purple-500" />;
        case 'youtube': return <Youtube className="w-4 h-4 text-red-600" />;
        case 'instagram': return <Instagram className="w-4 h-4 text-pink-600" />;
        case 'strava': return <MapPin className="w-4 h-4 text-orange-500" />;
        case 'garmin': return <Clock className="w-4 h-4 text-blue-500" />;
        case 'whoop': return <Zap className="w-4 h-4 text-red-500" />;
        case 'shopify': return <ShoppingBag className="w-4 h-4 text-green-600" />;
        default: return <Activity className="w-4 h-4" />;
    }
};

export function UnifiedActivityFeed() {
    const [isSubscribed, setIsSubscribed] = useState(false); // Demo toggle for locking

    return (
        <div className="bg-card border rounded-2xl p-6 h-full flex flex-col relative overflow-hidden">
            <div className="flex items-center justify-between mb-6">
                <div>
                    <h3 className="font-bold text-lg flex items-center gap-2">
                        <Activity className="w-5 h-5 text-primary" />
                        Live Pulse
                    </h3>
                    <p className="text-xs text-muted-foreground mt-1">Real-time ecosystem tracking</p>
                </div>
                <button
                    onClick={() => setIsSubscribed(!isSubscribed)}
                    className={cn(
                        "text-[10px] font-bold px-2 py-1 rounded-full uppercase tracking-wider transition-all border",
                        isSubscribed ? "bg-green-500/10 text-green-600 border-green-200" : "bg-muted text-muted-foreground border-transparent hover:bg-muted/80"
                    )}
                >
                    {isSubscribed ? "Subscriber View" : "Public View"}
                </button>
            </div>

            <div className="relative space-y-8 pl-4">
                {/* Vertical Line */}
                <div className="absolute top-2 left-[21px] bottom-4 w-px bg-gradient-to-b from-muted-foreground/30 to-transparent" />

                {ACTIVITIES.map((item) => {
                    const isLocked = item.isLocked && !isSubscribed;

                    return (
                        <div key={item.id} className="relative pl-8 group">
                            {/* Timeline Dot */}
                            <div className={cn(
                                "absolute left-2.5 top-0 -translate-x-1/2 w-6 h-6 rounded-full border-4 border-card flex items-center justify-center bg-muted transition-colors z-10",
                                item.isLive && "bg-red-500 border-red-100 animate-pulse",
                                item.isLocked && !isSubscribed ? "bg-slate-800 text-white" : "",
                                item.platform === 'strava' && !isLocked && "group-hover:bg-[#FC4C02] group-hover:text-white",
                                item.platform === 'instagram' && !isLocked && "group-hover:bg-[#E1306C] group-hover:text-white",
                                item.platform === 'twitch' && !isLocked && "group-hover:bg-[#9146FF] group-hover:text-white",
                                item.platform === 'shopify' && !isLocked && "group-hover:bg-[#96bf48] group-hover:text-white"
                            )}>
                                {isLocked ? <Lock className="w-3 h-3" /> : <PlatformIcon platform={item.platform} />}
                            </div>

                            {/* Content Card */}
                            <div className="space-y-2 relative">
                                <div className="flex items-center gap-2 text-xs font-medium text-muted-foreground">
                                    <span className={cn(item.isLive && "text-red-500 font-bold")}>{item.time}</span>
                                    <span>•</span>
                                    <span className="capitalize">{item.platform}</span>
                                    {item.isLocked && <span className="bg-yellow-500/10 text-yellow-600 px-1.5 rounded text-[10px] uppercase font-bold border border-yellow-500/20">Premium</span>}
                                </div>

                                <div className={cn(
                                    "bg-muted/30 rounded-xl p-3 border border-transparent transition-all relative overflow-hidden",
                                    !isLocked && "hover:bg-muted/60 hover:border-border cursor-pointer",
                                    isLocked && "opacity-80 pb-8"
                                )}>
                                    {isLocked && (
                                        <div className="absolute inset-0 z-20 backdrop-blur-[2px] bg-background/50 flex flex-col items-center justify-center text-center p-4">
                                            <Lock className="w-6 h-6 text-primary mb-2" />
                                            <div className="text-sm font-bold">Subscriber Only</div>
                                            <div className="text-xs text-muted-foreground">Subscribe to view detailed stats</div>
                                        </div>
                                    )}

                                    <div className="flex justify-between items-start gap-3 filter blur-[0px]">
                                        <div className={cn("flex-1", isLocked && "blur-sm select-none")}>
                                            <h4 className="font-bold text-sm leading-tight mb-1">
                                                {isLocked ? "Hidden Analysis" : item.title}
                                            </h4>
                                            {item.description && (
                                                <p className="text-xs text-muted-foreground line-clamp-2 mb-2">
                                                    {isLocked ? "This detailed breakdown is available only to subscribers." : item.description}
                                                </p>
                                            )}

                                            {/* Metrics Row */}
                                            {item.metrics && (
                                                <div className="flex items-center gap-4 mt-3">
                                                    {item.metrics.map((metric, i) => (
                                                        <div key={i} className="flex flex-col">
                                                            <span className="text-[10px] text-muted-foreground uppercase tracking-wide opacity-70 mb-0.5">{metric.label}</span>
                                                            <div className={cn(
                                                                "text-xs font-bold font-mono",
                                                                isLocked ? "text-foreground/50" : "text-foreground"
                                                            )}>
                                                                {isLocked ? "---" : metric.value}
                                                            </div>
                                                        </div>
                                                    ))}
                                                </div>
                                            )}
                                        </div>

                                        {/* Thumbnail Image */}
                                        {item.image && (
                                            <div className={cn("w-16 h-16 shrink-0 rounded-lg overflow-hidden bg-muted relative group/img", isLocked && "blur-md")}>
                                                <img src={item.image} alt={item.title} className="w-full h-full object-cover" />
                                            </div>
                                        )}
                                    </div>
                                </div>
                            </div>
                        </div>
                    );
                })}
            </div>
        </div>
    );
}
