"use client";

import { X, MessageSquare, Heart, Share2, MoreHorizontal, User, Send, Gift } from "lucide-react";
import { useState, useEffect, useRef } from "react";
import { cn } from "@/lib/utils";
import dynamic from "next/dynamic";

const ReactPlayer = dynamic(() => import("react-player"), { ssr: false });

interface VideoPlayerModalProps {
    isOpen: boolean;
    onClose: () => void;
    platform: 'twitch' | 'youtube' | 'tiktok';
    streamTitle?: string;
    streamerName: string;
}

const SAMPLE_CHAT = [
    { user: 'VolleyFan99', msg: 'Let\'s go Sarah!!' },
    { user: 'CoachMike', msg: 'Looking strong today.' },
    { user: 'SportsAddict', msg: 'Is that a new drill?' },
    { user: 'SarahStan', msg: 'Queen! 👑' },
];

export function VideoPlayerModal({ isOpen, onClose, platform, streamTitle = "Live Training Session", streamerName }: VideoPlayerModalProps) {
    const [messages, setMessages] = useState(SAMPLE_CHAT);
    const [newMessage, setNewMessage] = useState("");
    const messagesEndRef = useRef<HTMLDivElement>(null);

    useEffect(() => {
        if (isOpen) {
            document.body.style.overflow = 'hidden';
            // Simulate live chat
            const interval = setInterval(() => {
                const randomMsg = SAMPLE_CHAT[Math.floor(Math.random() * SAMPLE_CHAT.length)];
                setMessages(prev => [...prev, { ...randomMsg, id: Date.now() }]);
            }, 3000);
            return () => {
                clearInterval(interval);
                document.body.style.overflow = 'unset';
            };
        }
    }, [isOpen]);

    useEffect(() => {
        messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
    }, [messages]);

    const handleSend = (e: React.FormEvent) => {
        e.preventDefault();
        if (!newMessage.trim()) return;
        setMessages(prev => [...prev, { user: 'Me', msg: newMessage }]);
        setNewMessage("");
    };

    if (!isOpen) return null;

    return (
        <div className="fixed inset-0 z-[110] bg-black/95 flex items-center justify-center animate-in fade-in duration-200">
            <div className="w-full h-full max-w-7xl md:h-[90vh] md:rounded-2xl overflow-hidden flex flex-col md:flex-row bg-background relative border border-white/10">

                {/* Close Button (Mobile Overlay) */}
                <button onClick={onClose} className="absolute top-4 left-4 z-50 md:hidden bg-black/50 p-2 rounded-full text-white">
                    <X className="w-6 h-6" />
                </button>

                {/* Main Video Area */}
                <div className="flex-1 bg-black relative group flex flex-col">
                    <div className="flex-1 relative flex items-center justify-center bg-black">
                        <div className="absolute inset-0">
                            {/* ReactPlayer handles HLS natively for standard streams */}
                            <ReactPlayer
                                url="https://test-streams.mux.dev/x36xhzz/x36xhzz.m3u8"
                                width="100%"
                                height="100%"
                                playing
                                controls
                                config={{
                                    file: {
                                        forceHLS: true,
                                    }
                                }}
                            />
                        </div>

                        {/* Stream Overlay Controls (Optional - keeping minimal custom overlays since Player has controls) */}
                    </div>

                    {/* Stream Info Header (Desktop) */}
                    <div className="bg-card border-t p-4 flex justify-between items-start">
                        <div className="flex gap-3">
                            <div className="w-12 h-12 rounded-full bg-primary/20 flex items-center justify-center p-0.5 ring-2 ring-red-500 ring-offset-2">
                                <img src="/sarah-avatar.png" alt={streamerName} className="w-full h-full rounded-full object-cover" />
                            </div>
                            <div>
                                <h2 className="font-bold text-lg leading-none">{streamTitle}</h2>
                                <p className="text-primary text-sm font-medium mt-1">{streamerName}</p>
                                <div className="flex gap-2 mt-2">
                                    <span className="text-xs bg-secondary text-secondary-foreground px-2 py-0.5 rounded-full">Volleyball</span>
                                    <span className="text-xs bg-secondary text-secondary-foreground px-2 py-0.5 rounded-full">Training</span>
                                </div>
                            </div>
                        </div>
                        <div className="hidden md:flex gap-2">
                            <button className="flex items-center gap-2 bg-[#9146FF] hover:bg-[#9146FF]/90 text-white px-4 py-2 rounded-lg font-bold text-sm transition-colors">
                                <Heart className="w-4 h-4 fill-white" /> Follow
                            </button>
                            <button className="flex items-center gap-2 bg-pink-600 hover:bg-pink-700 text-white px-4 py-2 rounded-lg font-bold text-sm transition-colors">
                                <Gift className="w-4 h-4" /> Subscribe
                            </button>
                            <button onClick={onClose} className="p-2 hover:bg-muted rounded-lg"><X className="w-5 h-5" /></button>
                        </div>
                    </div>
                </div>

                {/* Chat Column */}
                <div className="w-full md:w-80 border-l bg-card flex flex-col h-1/3 md:h-auto">
                    <div className="p-3 border-b font-bold text-sm flex justify-between items-center bg-muted/20">
                        <span>Stream Chat</span>
                        <MoreHorizontal className="w-4 h-4 text-muted-foreground" />
                    </div>

                    <div className="flex-1 overflow-y-auto p-4 space-y-3 font-mono text-sm">
                        {messages.map((m, i) => (
                            <div key={i} className="animate-in slide-in-from-left-2 fade-in duration-200">
                                <span className={cn("font-bold mr-2",
                                    m.user === 'Me' ? 'text-primary' :
                                        m.user === 'CoachMike' ? 'text-green-500' : 'text-blue-400'
                                )}>{m.user}:</span>
                                <span className="text-foreground/80">{m.msg}</span>
                            </div>
                        ))}
                        <div ref={messagesEndRef} />
                    </div>

                    <form onSubmit={handleSend} className="p-3 border-t bg-background">
                        <div className="relative">
                            <input
                                type="text"
                                placeholder="Send a message..."
                                className="w-full pl-3 pr-10 py-2 rounded-lg bg-muted text-sm focus:ring-1 focus:ring-primary outline-none transition-all"
                                value={newMessage}
                                onChange={(e) => setNewMessage(e.target.value)}
                            />
                            <button type="submit" className="absolute right-2 top-1/2 -translate-y-1/2 text-primary hover:scale-110 transition-transform">
                                <Send className="w-4 h-4" />
                            </button>
                        </div>
                        <div className="flex justify-between items-center mt-2 px-1">
                            <div className="text-[10px] text-muted-foreground font-bold">2,405 Online</div>
                            <button type="button" className="text-xs font-bold text-primary hover:underline">Chat Rules</button>
                        </div>
                    </form>
                </div>
            </div>
        </div>
    );
}
