"use client";

import { motion, AnimatePresence } from "framer-motion";
import { X, Mic, Image as ImageIcon, Send, Lock, Hash, Radio, Zap, ChevronRight, User } from "lucide-react";
import { useState, useEffect } from "react";
import { NexusEngine, IdolContext, ChatChannel } from "@/lib/fan/nexus-engine";

interface IdolConnectProps {
    idolId: string;
    isOpen: boolean;
    onClose: () => void;
}

export function IdolConnect({ idolId, isOpen, onClose }: IdolConnectProps) {
    const [context, setContext] = useState<IdolContext | null>(null);
    const [activeChannelId, setActiveChannelId] = useState<string>('');

    useEffect(() => {
        if (isOpen && idolId) {
            const data = NexusEngine.getIdolChatContext(idolId);
            setContext(data);
            setActiveChannelId(data.channels[0]?.id || '');
        }
    }, [isOpen, idolId]);

    const activeChannel = context?.channels.find(c => c.id === activeChannelId);

    // Render AnimatePresence at root so standard exit animations work
    return (
        <AnimatePresence mode="wait">
            {isOpen && (
                <>
                    {/* Backdrop */}
                    <motion.div
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        exit={{ opacity: 0 }}
                        onClick={onClose}
                        className="fixed inset-0 bg-black/60 backdrop-blur-md z-[60]"
                    />

                    {/* Main Window */}
                    <motion.div
                        initial={{ opacity: 0, scale: 0.95, y: 20 }}
                        animate={{ opacity: 1, scale: 1, y: 0 }}
                        exit={{ opacity: 0, scale: 0.95, y: 20 }}
                        className="fixed inset-0 md:inset-auto md:top-1/2 md:left-1/2 md:-translate-x-1/2 md:-translate-y-1/2 md:w-[900px] md:h-[600px] bg-[#0F0F12] border border-white/10 rounded-2xl shadow-2xl z-[70] overflow-hidden flex flex-col md:flex-row"
                    >
                        {/* Sidebar */}
                        <div className="w-full md:w-64 bg-black/40 border-r border-white/5 p-4 flex flex-col">
                            {/* Header */}
                            <div className="flex items-center gap-3 mb-8">
                                <div className="w-10 h-10 rounded-full bg-gradient-to-tr from-yellow-500 to-orange-500 flex items-center justify-center font-bold text-black border border-white/20">
                                    {context?.name.charAt(0)}
                                </div>
                                <div>
                                    <h3 className="font-bold text-sm leading-tight">{context?.name}</h3>
                                    <span className="text-[10px] uppercase tracking-wider text-white/40">
                                        {context?.tier === 'elite' ? 'Gold Subscriber' : 'Rookie Access'}
                                    </span>
                                </div>
                            </div>

                            {/* Channels */}
                            <div className="space-y-1 flex-1">
                                {context?.channels.map((channel) => (
                                    <button
                                        key={channel.id}
                                        onClick={() => setActiveChannelId(channel.id)}
                                        className={`w-full flex items-center justify-between p-3 rounded-xl text-left transition-all ${activeChannelId === channel.id
                                            ? 'bg-white/10 text-white shadow-lg'
                                            : 'text-white/40 hover:text-white hover:bg-white/5'
                                            } group`}
                                    >
                                        <div className="flex items-center gap-3">
                                            {channel.type === 'broadcast' && <Radio className="w-4 h-4 ml-1" />}
                                            {channel.type === 'group' && <Hash className="w-4 h-4 ml-1" />}
                                            {channel.type === 'dm' && <Zap className="w-4 h-4 ml-1 text-yellow-500" />}
                                            <span className="text-sm font-medium">{channel.name}</span>
                                        </div>
                                        {channel.locked && <Lock className="w-3 h-3 text-white/20" />}
                                    </button>
                                ))}
                            </div>

                            {/* Close Mobile Only */}
                            <button onClick={onClose} className="md:hidden mt-4 text-center py-3 bg-white/10 rounded-lg text-sm">Close</button>
                        </div>

                        {/* Chat Area */}
                        <div className="flex-1 flex flex-col bg-[#050505]/50 relative">
                            {/* Close Desktop */}
                            <button onClick={onClose} className="absolute top-4 right-4 p-2 hover:bg-white/10 rounded-full transition-colors hidden md:block z-10">
                                <X className="w-5 h-5 text-white/40 hover:text-white" />
                            </button>

                            {/* Channel Header */}
                            <div className="h-16 border-b border-white/5 flex items-center px-6">
                                <h2 className="font-bold text-lg flex items-center gap-2">
                                    {activeChannel?.name}
                                    {activeChannel?.locked && <span className="text-xs bg-white/10 text-white/40 px-2 py-0.5 rounded ml-2 font-normal">LOCKED</span>}
                                </h2>
                            </div>

                            {/* Messages */}
                            <div className="flex-1 overflow-y-auto p-6 space-y-6">
                                {activeChannel?.locked ? (
                                    <div className="h-full flex flex-col items-center justify-center text-center max-w-sm mx-auto opacity-60">
                                        <Lock className="w-12 h-12 mb-4 text-white/20" />
                                        <h3 className="text-xl font-bold mb-2">Access Restricted</h3>
                                        <p className="text-sm text-white/50 mb-6">Upgrade your subscription tier to access {activeChannel.name}.</p>
                                        <button className="bg-white text-black font-bold py-2 px-6 rounded-full hover:scale-105 transition-transform">
                                            Upgrade Plan
                                        </button>
                                    </div>
                                ) : (
                                    activeChannel?.messages.map((msg) => (
                                        <div key={msg.id} className={`flex gap-4 ${msg.sender === 'user' ? 'flex-row-reverse' : ''}`}>
                                            {msg.sender !== 'user' && (
                                                <div className="w-8 h-8 rounded-full bg-white/10 border border-white/5 flex items-center justify-center shrink-0">
                                                    {msg.sender === 'idol' ? (
                                                        <div className="w-full h-full rounded-full bg-gradient-to-tr from-yellow-500 to-orange-500 flex items-center justify-center text-[10px] text-black font-bold">L</div>
                                                    ) : (
                                                        <User className="w-4 h-4 text-white/40" />
                                                    )}
                                                </div>
                                            )}

                                            <div className={`flex flex-col ${msg.sender === 'user' ? 'items-end' : 'items-start'}`}>
                                                <div className="flex items-center gap-2 mb-1">
                                                    <span className={`text-xs font-bold ${msg.sender === 'idol' ? 'text-yellow-500' : 'text-white/40'}`}>
                                                        {msg.sender === 'idol' ? 'LeBron James' : msg.sender === 'user' ? 'You' : msg.sender}
                                                    </span>
                                                    <span className="text-[10px] text-white/20">{msg.timestamp}</span>
                                                </div>

                                                {msg.type === 'voice' ? (
                                                    <div className={`p-3 rounded-2xl flex items-center gap-3 min-w-[200px] ${msg.sender === 'user' ? 'bg-blue-600 rounded-tr-none' : 'bg-white/10 rounded-tl-none'}`}>
                                                        <button className="w-8 h-8 rounded-full bg-white/20 flex items-center justify-center hover:bg-white/30 transition-colors">
                                                            <div className="w-0 h-0 border-t-[5px] border-t-transparent border-l-[8px] border-l-white border-b-[5px] border-b-transparent ml-1" />
                                                        </button>
                                                        <div className="flex-1 h-8 flex items-center gap-0.5 opacity-50">
                                                            {[...Array(12)].map((_, i) => (
                                                                <div key={i} className="w-1 bg-white rounded-full" style={{ height: Math.random() * 16 + 4 + "px" }} />
                                                            ))}
                                                        </div>
                                                        <span className="text-xs font-mono opacity-60">{msg.meta?.duration}</span>
                                                    </div>
                                                ) : (
                                                    <div className={`p-3 px-4 rounded-2xl text-sm leading-relaxed max-w-md ${msg.sender === 'user'
                                                        ? 'bg-blue-600 text-white rounded-tr-none'
                                                        : msg.sender === 'idol'
                                                            ? 'bg-gradient-to-br from-yellow-500/20 to-orange-500/20 border border-yellow-500/30 text-yellow-100 rounded-tl-none box-shadow-glow'
                                                            : 'bg-white/10 text-white/80 rounded-tl-none'
                                                        }`}>
                                                        {msg.text}
                                                    </div>
                                                )}
                                            </div>
                                        </div>
                                    ))
                                )}
                            </div>

                            {/* Input Area */}
                            {!activeChannel?.locked && activeChannel?.type !== 'broadcast' && (
                                <div className="p-4 border-t border-white/5">
                                    <div className="bg-black/40 border border-white/10 rounded-full p-1 pl-4 flex items-center gap-2">
                                        <input
                                            type="text"
                                            placeholder={`Message ${activeChannel?.name}...`}
                                            className="flex-1 bg-transparent text-sm text-white placeholder:text-white/20 focus:outline-none h-10"
                                        />
                                        <div className="flex items-center gap-1 pr-1">
                                            <button className="w-8 h-8 rounded-full hover:bg-white/10 flex items-center justify-center text-white/40 hover:text-white transition-colors">
                                                <Mic className="w-4 h-4" />
                                            </button>
                                            <button className="w-8 h-8 rounded-full hover:bg-white/10 flex items-center justify-center text-white/40 hover:text-white transition-colors">
                                                <ImageIcon className="w-4 h-4" />
                                            </button>
                                            <button className="w-9 h-9 rounded-full bg-blue-600 hover:bg-blue-500 flex items-center justify-center text-white shadow-lg transition-colors">
                                                <Send className="w-4 h-4 ml-0.5" />
                                            </button>
                                        </div>
                                    </div>
                                </div>
                            )}

                            {/* Broadcast Only Footer */}
                            {!activeChannel?.locked && activeChannel?.type === 'broadcast' && (
                                <div className="p-4 border-t border-white/5 text-center">
                                    <span className="text-xs text-white/20 uppercase tracking-widest">Broadcast Channel • Reply Disabled</span>
                                </div>
                            )}
                        </div>
                    </motion.div>
                </>
            )}
        </AnimatePresence>
    );
}
