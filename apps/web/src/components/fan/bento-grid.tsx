"use client";

import { motion } from "framer-motion";
import { cn } from "@/lib/utils";
import { ShoppingBag, Ticket, Star, MessageCircle, Share2, Heart, Play, ArrowRight, TrendingUp, Trophy } from "lucide-react";
import { NexusItem } from "@/lib/fan/nexus-engine";

export function BentoGrid({ items }: { items: NexusItem[] }) {
    if (!items || items.length === 0) {
        return (
            <div className="flex flex-col items-center justify-center py-20 text-white/50">
                <Ticket className="w-12 h-12 mb-4 opacity-50" />
                <p>No active signals found for this sector.</p>
            </div>
        )
    }

    return (
        <div className="grid grid-cols-1 md:grid-cols-4 gap-4 max-w-[1800px] mx-auto auto-rows-[300px]">
            {/* Always inject a "Trending" header if we have content, mostly for visual flair? No, stick to pure cards for now. */}
            {items.map((item, i) => (
                <DynamicCard key={item.id} item={item} index={i} />
            ))}
        </div>
    )
}

function DynamicCard({ item, index }: { item: NexusItem, index: number }) {
    // Helper to determine span based on size
    const spanClass =
        item.size === 'large' ? "md:col-span-2 md:row-span-2" :
            item.size === 'wide' ? "md:col-span-2" :
                item.size === 'tall' ? "md:row-span-1 md:row-span-2" :
                    "md:col-span-1";

    return (
        <BentoCard className={cn(spanClass, "group relative overflow-hidden bg-[#111] border border-white/10")}>

            {/* --- INTELLIGENCE MODULES (NEW) --- */}

            {/* TRANSFER MARKET */}
            {item.type === 'transfer' && (
                <div className="h-full flex flex-col items-center justify-center relative p-6 bg-gradient-to-br from-blue-900 to-black">
                    <div className="absolute top-4 left-4 flex gap-2">
                        <span className="bg-white/20 backdrop-blur text-xs font-bold px-2 py-1 rounded text-white flex items-center gap-1">
                            <TrendingUp className="w-3 h-3" /> TRANSFER ALERT
                        </span>
                    </div>

                    <div className="flex items-center gap-4 mb-6 z-10 w-full justify-center">
                        <div className="text-center">
                            <div className="text-xl font-black text-white/50">{item.meta?.from}</div>
                        </div>
                        <ArrowRight className="w-8 h-8 text-white animate-pulse" />
                        <div className="text-center">
                            <div className="text-xl font-black text-white">{item.meta?.to}</div>
                        </div>
                    </div>

                    <h3 className="text-2xl font-black text-white text-center z-10 mb-2">{item.title}</h3>
                    <p className="text-white/60 text-sm z-10">{item.meta?.fee}</p>

                    {/* Background FX */}
                    <div className="absolute inset-0 bg-[url('https://www.transparenttextures.com/patterns/carbon-fibre.png')] opacity-20" />
                </div>
            )}

            {/* MVP SPOTLIGHT */}
            {item.type === 'mvp' && (
                <div className="h-full relative p-6 bg-gradient-to-b from-yellow-600/20 to-black border-2 border-yellow-500/20">
                    <div className="absolute top-0 right-4 w-8 h-10 bg-yellow-500 flex items-center justify-center font-black text-black text-lg shadow-lg shadow-yellow-500/50 clip-path-banner">
                        #{item.meta?.rank}
                    </div>

                    <div className="mt-8 flex flex-col h-full">
                        <h3 className="text-xs text-yellow-500 font-bold tracking-widest uppercase mb-1">MVP Ladder</h3>
                        <h2 className="text-3xl font-black text-white mb-4 leading-none">{item.meta?.player}</h2>

                        {item.meta?.stats ? (
                            <div className="space-y-3 mt-auto mb-8">
                                {item.meta.stats.map((stat: any, i: number) => (
                                    <div key={i} className="flex justify-between items-end border-b border-white/10 pb-1">
                                        <span className="text-white/60 text-sm font-bold">{stat.label}</span>
                                        <span className="text-white font-mono text-xl leading-none">{stat.value}</span>
                                    </div>
                                ))}
                            </div>
                        ) : (
                            <div className="text-white/60 text-sm mt-4">{item.meta?.record}</div>
                        )}
                    </div>

                    <img src={item.image} className="absolute -bottom-10 -right-10 w-48 h-48 object-cover rounded-full opacity-50 blur-sm mix-blend-overlay" />
                </div>
            )}


            {/* --- STANDARD CONTENT --- */}

            {/* HERO / NEWS / MATCH */}
            {(item.type === 'news' || item.type === 'match') && (
                <>
                    <img src={item.image} className="absolute inset-0 w-full h-full object-cover transition-transform duration-700 group-hover:scale-110 opacity-60" />
                    <div className="absolute inset-0 bg-gradient-to-t from-black via-black/40 to-transparent" />
                    <div className="absolute bottom-6 left-6 right-6">
                        {item.type === 'match' && <div className="inline-block px-2 py-1 bg-red-600 text-white text-xs font-bold rounded mb-2 animate-pulse">{item.meta?.status || 'LIVE'}</div>}
                        <h3 className={cn("font-black text-white leading-tight mb-2", item.size === 'large' ? "text-3xl" : "text-xl")}>
                            {item.title}
                        </h3>
                        <p className="text-white/70 text-sm font-medium">{item.subtitle}</p>
                    </div>
                </>
            )}

            {/* MERCH */}
            {item.type === 'merch' && (
                <div className="h-full flex flex-col justify-between p-6">
                    <div className="flex justify-between items-start z-10">
                        <span className="text-xs font-black text-white/50 uppercase tracking-widest">Store Drop</span>
                        <Heart className="w-5 h-5 text-white/50 hover:text-red-500 cursor-pointer" />
                    </div>
                    <div className="absolute inset-0 flex items-center justify-center">
                        {item.image && <img src={item.image} className="w-[80%] object-contain drop-shadow-2xl group-hover:-translate-y-4 transition-transform duration-500" />}
                    </div>
                    <div className="z-10 mt-auto">
                        <h3 className="text-white font-bold mb-1">{item.title}</h3>
                        <div className="flex justify-between items-center">
                            <span className="text-white/60 text-sm">{item.subtitle}</span>
                            <button className="h-8 px-4 bg-white text-black font-bold rounded-lg text-xs flex items-center gap-1 hover:scale-105 transition-transform">
                                {item.meta?.price}
                            </button>
                        </div>
                    </div>
                </div>
            )}

            {/* HIGHLIGHTS */}
            {item.type === 'highlight' && (
                <div className="h-full w-full cursor-pointer">
                    {item.video ? (
                        <video
                            src={item.video}
                            className="absolute inset-0 w-full h-full object-cover opacity-80 group-hover:opacity-100 transition-opacity"
                            muted loop autoPlay playsInline
                        />
                    ) : (
                        <img src={item.image} className="absolute inset-0 w-full h-full object-cover opacity-80" />
                    )}
                    <div className="absolute inset-0 bg-gradient-to-b from-transparent to-black/80" />
                    <div className="absolute bottom-4 left-4">
                        <span className="text-white font-bold text-sm block">{item.title}</span>
                        <span className="text-xs text-white/60">{item.meta?.views} views</span>
                    </div>
                    <div className="absolute top-4 right-4 bg-white/10 backdrop-blur-md p-2 rounded-full">
                        <Play className="w-4 h-4 text-white fill-white" />
                    </div>
                </div>
            )}

            {/* POLLS */}
            {item.type === 'poll' && (
                <div className="p-6 h-full flex flex-col justify-center bg-[#1a1a1a]">
                    <h3 className="text-white font-bold text-lg mb-4 text-center">{item.title}</h3>
                    <div className="space-y-2 w-full">
                        {item.meta?.options?.map((opt: string, i: number) => (
                            <div key={i} className="h-8 bg-white/5 rounded flex items-center px-3 text-xs text-white/70 hover:bg-white/10 cursor-pointer transition-colors">
                                {opt}
                            </div>
                        ))}
                    </div>
                    <div className="mt-4 text-center text-xs text-white/40">{item.meta?.votes} votes</div>
                </div>
            )}

        </BentoCard>
    )
}

function BentoCard({ children, className }: { children: React.ReactNode, className?: string }) {
    return (
        <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            whileInView={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.4 }}
            viewport={{ once: true }}
            className={cn("rounded-3xl overflow-hidden", className)}
        >
            {children}
        </motion.div>
    )
}
