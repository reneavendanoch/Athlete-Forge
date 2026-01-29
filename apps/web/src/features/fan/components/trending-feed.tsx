"use client";

import { useState } from "react";
import { Heart, MessageCircle, Share2, Play, Crown, ShoppingBag, Flame, TrendingUp, Calendar } from "lucide-react";
import { cn } from "@/lib/utils";
import { Button } from "@/components/ui/button";

// Mock Data for the Feed
const TRENDING_ITEMS = [
    {
        id: '1',
        type: 'highlight',
        athlete: 'Sarah Jenkins',
        athleteAvatar: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&q=80&w=150',
        content: 'Record breaking performance last night! 🚀 #TrackAndField',
        media: 'https://images.unsplash.com/photo-1552674605-4695556602bc?auto=format&fit=crop&q=80&w=1000',
        likes: '12.5k',
        comments: '432',
        time: '2h ago'
    },
    {
        id: '2',
        type: 'drop',
        athlete: 'Marcus Johnson',
        athleteAvatar: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&q=80&w=150',
        content: 'LIMITED EDITION: Cyber-Runner Elite signature shoes just dropped. Get them before they are gone.',
        productImage: 'https://images.unsplash.com/photo-1542291026-7eec264c27ff?auto=format&fit=crop&q=80&w=1000',
        price: '$149.99',
        cta: 'Shop Now',
        time: '4h ago'
    },
    {
        id: '3',
        type: 'event',
        athlete: 'Volley Squad',
        athleteAvatar: 'https://images.unsplash.com/photo-1529156069898-49953e39b3ac?auto=format&fit=crop&q=80&w=150',
        content: 'Championship Finals this weekend! Tune in live.',
        media: 'https://images.unsplash.com/photo-1612872087720-bb876e2e67d1?auto=format&fit=crop&q=80&w=1000',
        date: 'Sat, Aug 12 • 7:00 PM',
        likes: '8.2k',
        time: '5h ago'
    },
    {
        id: '4',
        type: 'highlight',
        athlete: 'Elena Rodriguez',
        athleteAvatar: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&q=80&w=150',
        content: 'Training camp vlog is live. see what it takes to get to the next level.',
        media: 'https://images.unsplash.com/photo-1517836357463-d25dfeac3438?auto=format&fit=crop&q=80&w=1000',
        likes: '5.1k',
        comments: '128',
        time: '6h ago'
    }
];

export function TrendingFeed() {
    return (
        <div className="max-w-2xl mx-auto space-y-8 pb-20">
            {/* Feed Header */}
            <div className="flex items-center justify-between mb-8">
                <h2 className="text-2xl font-black bg-clip-text text-transparent bg-gradient-to-r from-primary to-orange-600 animate-in fade-in slide-in-from-left-4">
                    Waitlist / Live Feed
                </h2>
                <div className="flex gap-2">
                    <Button variant="ghost" size="sm" className="font-bold text-muted-foreground hover:text-foreground">
                        <Flame className="w-4 h-4 mr-1 text-orange-500" /> Hot
                    </Button>
                    <Button variant="ghost" size="sm" className="font-bold text-muted-foreground hover:text-foreground">
                        <TrendingUp className="w-4 h-4 mr-1 text-blue-500" /> Rising
                    </Button>
                </div>
            </div>

            {/* Feed Items */}
            {TRENDING_ITEMS.map((item, index) => (
                <div
                    key={item.id}
                    className="bg-card border rounded-3xl overflow-hidden shadow-sm hover:shadow-md transition-all animate-in fade-in slide-in-from-bottom-4"
                    style={{ animationDelay: `${index * 100}ms` }}
                >
                    {/* Header */}
                    <div className="p-4 flex items-center justify-between">
                        <div className="flex items-center gap-3">
                            <div className="relative">
                                <img src={item.athleteAvatar} alt={item.athlete} className="w-10 h-10 rounded-full object-cover border-2 border-background" />
                                <div className="absolute -bottom-1 -right-1 bg-primary text-white text-[8px] p-0.5 rounded-full border border-background">
                                    <Crown className="w-2.5 h-2.5" />
                                </div>
                            </div>
                            <div>
                                <h4 className="font-bold text-sm">{item.athlete}</h4>
                                <p className="text-xs text-muted-foreground">{item.time}</p>
                            </div>
                        </div>
                        <Button variant="ghost" size="icon" className="h-8 w-8 rounded-full">
                            <Share2 className="w-4 h-4" />
                        </Button>
                    </div>

                    {/* Content */}
                    <div className="px-4 pb-3">
                        <p className="font-medium text-sm leading-relaxed">{item.content}</p>
                    </div>

                    {/* Media */}
                    {item.type === 'drop' ? (
                        <div className="relative bg-muted/50 aspect-video md:aspect-[2/1] group cursor-pointer overflow-hidden mx-4 mb-4 rounded-xl border">
                            <img src={item.productImage} alt="Product" className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110" />
                            <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent flex flex-col justify-end p-6">
                                <div className="transform translate-y-2 group-hover:translate-y-0 transition-transform">
                                    <div className="flex items-center justify-between">
                                        <div>
                                            <p className="text-white/80 text-xs font-bold uppercase tracking-wider mb-1">Exclusive Drop</p>
                                            <p className="text-white text-2xl font-black">{item.price}</p>
                                        </div>
                                        <Button className="font-bold rounded-full px-6">
                                            <ShoppingBag className="w-4 h-4 mr-2" />
                                            {item.cta}
                                        </Button>
                                    </div>
                                </div>
                            </div>
                        </div>
                    ) : (
                        <div className="relative aspect-video group cursor-pointer bg-black">
                            <img src={item.media} alt="Content" className="w-full h-full object-cover opacity-90 transition-opacity group-hover:opacity-100" />
                            {item.type === 'event' && (
                                <div className="absolute top-4 right-4 bg-background/90 backdrop-blur text-foreground px-3 py-1.5 rounded-lg text-xs font-bold border shadow-lg flex items-center gap-2">
                                    <Calendar className="w-4 h-4 text-primary" />
                                    {item.date}
                                </div>
                            )}
                            {item.type === 'highlight' && (
                                <div className="absolute inset-0 flex items-center justify-center">
                                    <div className="w-16 h-16 rounded-full bg-white/20 backdrop-blur-sm flex items-center justify-center group-hover:scale-110 transition-transform">
                                        <Play className="w-6 h-6 text-white fill-white ml-1" />
                                    </div>
                                </div>
                            )}
                        </div>
                    )}

                    {/* Footer */}
                    <div className="p-3 bg-muted/20 flex items-center justify-between text-xs font-bold text-muted-foreground border-t">
                        <button className="flex items-center gap-1 hover:text-red-500 transition-colors">
                            <Heart className="w-4 h-4" /> {item.likes || '2.4k'}
                        </button>
                        <button className="flex items-center gap-1 hover:text-primary transition-colors">
                            <MessageCircle className="w-4 h-4" /> {item.comments || 'Comment'}
                        </button>
                    </div>
                </div>
            ))}

            {/* Load More Trigger */}
            <div className="flex justify-center pt-8">
                <div className="animate-bounce">
                    <div className="w-2 h-2 bg-primary rounded-full" />
                </div>
            </div>
        </div>
    );
}
