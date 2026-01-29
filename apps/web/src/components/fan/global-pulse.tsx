"use client";

import { motion } from "framer-motion";
import { Zap, Globe, TrendingUp } from "lucide-react";

export function GlobalPulse() {
    return (
        <div className="bg-black/80 backdrop-blur-md border-b border-white/10 text-white h-10 flex items-center overflow-hidden relative z-50">
            <div className="px-4 flex items-center gap-2 text-xs font-bold text-red-500 uppercase tracking-widest shrink-0 border-r border-white/10 h-full bg-black/50">
                <div className="w-2 h-2 rounded-full bg-red-500 animate-pulse" />
                Live Pulse
            </div>

            <div className="flex-1 overflow-hidden relative group">
                {/* Infinite Scroll Container */}
                <motion.div
                    className="flex items-center gap-12 whitespace-nowrap"
                    animate={{ x: [0, -1000] }}
                    transition={{
                        repeat: Infinity,
                        ease: "linear",
                        duration: 30
                    }}
                >
                    <TickerItem icon={Zap} label="BREAKING" text="Mbappé spotted in Madrid training facility" />
                    <TickerItem icon={Globe} label="WORLD" text="Tokyo 2025 Olympic Committee announces new e-sports category" />
                    <TickerItem icon={TrendingUp} label="MARKET" text="Vintage Jordan 1s hit record high of $45,000" />
                    <TickerItem icon={Zap} label="LIVE" text="Lakers vs Warriors [102-98] Q4 2:30" />
                    <TickerItem icon={Globe} label="TRANSFER" text="Manchester City accepts bid for De Bruyne" />
                    {/* Duplicate for seamless loop */}
                    <TickerItem icon={Zap} label="BREAKING" text="Mbappé spotted in Madrid training facility" />
                    <TickerItem icon={Globe} label="WORLD" text="Tokyo 2025 Olympic Committee announces new e-sports category" />
                    <TickerItem icon={TrendingUp} label="MARKET" text="Vintage Jordan 1s hit record high of $45,000" />
                </motion.div>

                {/* Gradient Masks */}
                <div className="absolute left-0 top-0 bottom-0 w-8 bg-gradient-to-r from-black/80 to-transparent pointer-events-none" />
                <div className="absolute right-0 top-0 bottom-0 w-8 bg-gradient-to-l from-black/80 to-transparent pointer-events-none" />
            </div>
        </div>
    );
}

function TickerItem({ icon: Icon, label, text }: { icon: any, label: string, text: string }) {
    return (
        <div className="flex items-center gap-3 text-sm">
            <span className="flex items-center gap-1 text-white/50 text-[10px] font-black uppercase tracking-wider">
                <Icon className="w-3 h-3" />
                {label}
            </span>
            <span className="font-medium text-white/90">{text}</span>
        </div>
    )
}
