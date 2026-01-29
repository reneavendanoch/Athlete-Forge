"use client";

import { motion } from "framer-motion";
import { Search, Trophy } from "lucide-react";
import { cn } from "@/lib/utils";

interface ScoutHeroProps {
    searchQuery: string;
    onSearchChange: (value: string) => void;
}

export function ScoutHero({ searchQuery, onSearchChange }: ScoutHeroProps) {
    return (
        <div className="relative w-full h-[300px] mb-8 rounded-2xl overflow-hidden bg-slate-950 flex items-center justify-center border border-white/10 shadow-2xl">
            {/* Abstract Background */}
            <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_50%,rgba(56,189,248,0.1),transparent_50%)]" />
            <div className="absolute inset-0 opacity-10 bg-[url('data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHdpZHRoPSIyMDAiIGhlaWdodD0iMjAwIj48ZmlsdGVyIGlkPSJuIj48ZmVUdXJidWxlbmNlIHR5cGU9ImZyYWN0YWxOb2lzZSIgYmFzZUZyZXF1ZW5jeT0iMC41IiBzdGl0Y2hUaWxlcz0ic3RpdGNoIi8+PC9maWx0ZXI+PHJlY3Qgd2lkdGg9IjEwMCUiIGhlaWdodD0iMTAwJSIgZmlsdGVyPSJ1cmwoI24pIiBvcGFjaXR5PSIwLjUiLz48L3N2Zz4=')] bg-repeat" />

            {/* Content */}
            <div className="relative z-10 w-full max-w-3xl px-4 text-center">
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.6 }}
                >
                    <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-blue-500/10 border border-blue-500/20 text-xs font-bold text-cyan-400 mb-4 backdrop-blur-md shadow-[0_0_10px_rgba(34,211,238,0.2)]">
                        <Trophy className="w-3 h-3 text-cyan-400" />
                        <span>Talent Nexus v2.0</span>
                    </div>

                    <h1 className="text-4xl md:text-5xl font-black text-white mb-6 tracking-tight">
                        Discover the Next <span className="text-transparent bg-clip-text bg-gradient-to-r from-cyan-400 to-blue-500 drop-shadow-[0_0_10px_rgba(34,211,238,0.5)]">Generation</span>
                    </h1>

                    <div className="relative max-w-xl mx-auto group">
                        <div className="absolute inset-0 bg-blue-500/20 blur-xl group-focus-within:bg-cyan-500/30 transition-all duration-300 rounded-full" />
                        <div className="relative bg-black/60 backdrop-blur-xl border border-white/10 rounded-full flex items-center px-6 py-4 shadow-lg ring-1 ring-white/5 group-focus-within:ring-cyan-400/50 group-focus-within:border-cyan-400/50 transition-all">
                            <Search className="w-5 h-5 text-slate-400 mr-3 group-focus-within:text-cyan-400 transition-colors" />
                            <input
                                type="text"
                                placeholder="Search by name, role, or unique trait..."
                                className="bg-transparent border-none outline-none text-white w-full placeholder:text-slate-500 text-lg group-focus-within:placeholder:text-slate-400"
                                value={searchQuery}
                                onChange={(e) => onSearchChange(e.target.value)}
                            />
                        </div>
                    </div>
                </motion.div>
            </div>

            {/* Decorative Grids */}
            <div className="absolute bottom-0 w-full h-px bg-gradient-to-r from-transparent via-blue-500/50 to-transparent" />
            <div className="absolute grid grid-cols-12 gap-4 inset-0 pointer-events-none opacity-10">
                {Array.from({ length: 12 }).map((_, i) => (
                    <div key={i} className="h-full border-r border-white/5" />
                ))}
            </div>
        </div>
    );
}
