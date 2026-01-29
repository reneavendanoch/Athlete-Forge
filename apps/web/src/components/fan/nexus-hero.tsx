"use client";

import { motion } from "framer-motion";
import { Play, Volume2, Info, Plus } from "lucide-react";

export function NexusHero() {
    return (
        <div className="relative w-full h-[70vh] rounded-3xl overflow-hidden group">
            {/* Background Video Layer */}
            <div className="absolute inset-0 bg-black">
                <img
                    src="https://images.unsplash.com/photo-1574629810360-7efbbe195018?q=80&w=2500"
                    alt="Hero Background"
                    className="w-full h-full object-cover opacity-80 group-hover:scale-105 transition-transform duration-[2s]"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black via-transparent to-black/40" />
            </div>

            {/* Content Overlay */}
            <div className="absolute inset-0 p-12 flex flex-col justify-end pb-20">
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.2 }}
                    className="max-w-3xl"
                >
                    <div className="flex items-center gap-3 mb-4">
                        <span className="px-3 py-1 bg-red-600 text-white text-xs font-black uppercase tracking-widest rounded-md animate-pulse">
                            Live Coverage
                        </span>
                        <span className="text-white/80 text-sm font-bold tracking-wide uppercase">
                            Champions League Final
                        </span>
                    </div>

                    <h1 className="text-7xl font-black text-white leading-[0.9] mb-6 tracking-tight">
                        THE CLASH OF <br />
                        <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-500 to-purple-500">TITANS</span>
                    </h1>

                    <p className="text-xl text-white/80 mb-8 max-w-xl font-medium leading-relaxed">
                        Experience the intensity as Madrid takes on Munich in a historic showdown.
                        Live stats, multi-cam angles, and exclusive locker room access available now.
                    </p>

                    <div className="flex items-center gap-4">
                        <button className="h-14 px-8 bg-white text-black font-black text-lg rounded-xl flex items-center gap-3 hover:bg-white/90 hover:scale-105 transition-all">
                            <Play className="w-6 h-6 fill-black" />
                            WATCH STREAM
                        </button>
                        <button className="h-14 w-14 rounded-xl bg-white/10 backdrop-blur-md border border-white/20 flex items-center justify-center text-white hover:bg-white/20 transition-all">
                            <Plus className="w-6 h-6" />
                        </button>
                        <button className="h-14 w-14 rounded-xl bg-white/10 backdrop-blur-md border border-white/20 flex items-center justify-center text-white hover:bg-white/20 transition-all">
                            <Info className="w-6 h-6" />
                        </button>
                    </div>
                </motion.div>
            </div>

            {/* Sound Control */}
            <div className="absolute bottom-12 right-12">
                <button className="w-12 h-12 rounded-full bg-black/20 backdrop-blur-md border border-white/10 flex items-center justify-center text-white/50 hover:text-white transition-colors">
                    <Volume2 className="w-5 h-5" />
                </button>
            </div>
        </div>
    );
}
