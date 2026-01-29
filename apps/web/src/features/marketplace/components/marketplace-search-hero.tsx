
"use client";

import { Search, MapPin, ChevronDown } from "lucide-react";
import { SmartOmnibar } from "@/components/search/smart-omnibar";

export function MarketplaceSearchHero() {
    return (
        <section className="relative h-[500px] flex items-center justify-center bg-zinc-900 z-20">
            {/* Background Image with Overlay */}
            <div className="absolute inset-0 z-0 overflow-hidden">
                <img
                    src="https://images.unsplash.com/photo-1541534741688-6078c6bfb5c5?auto=format&fit=crop&q=80&w=1920"
                    alt="Stadium Background"
                    className="w-full h-full object-cover opacity-40"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-zinc-900 via-zinc-900/50 to-transparent" />
            </div>

            {/* Search Widget Container */}
            <div className="relative z-10 w-full max-w-5xl px-4">
                <div className="text-center mb-8">
                    <h1 className="text-4xl md:text-6xl font-black text-white tracking-tight mb-4 drop-shadow-lg">
                        FIND YOUR <span className="text-primary">ATHLETE</span>
                    </h1>
                    <p className="text-xl text-gray-200 font-medium drop-shadow-md">
                        The #1 Marketplace for Global Sports Talent
                    </p>
                </div>

                {/* Smart Omnibar Container */}
                <div className="w-full flex justify-center mb-12">
                    <SmartOmnibar />
                </div>

                {/* Quick Toggle Types */}
                <div className="flex flex-wrap justify-center gap-4 md:gap-6 mt-2 text-sm font-semibold text-white/80">
                    <button className="flex items-center gap-2 hover:text-white transition-colors bg-black/20 backdrop-blur-sm px-4 py-2 rounded-full border border-white/10 hover:bg-white/10">
                        <span className="w-2 h-2 rounded-full bg-green-500 shadow-[0_0_10px_rgba(34,197,94,0.8)]" />
                        Active Free Agents
                    </button>
                    <button className="flex items-center gap-2 hover:text-white transition-colors bg-black/20 backdrop-blur-sm px-4 py-2 rounded-full border border-white/10 hover:bg-white/10">
                        <span className="w-2 h-2 rounded-full bg-blue-500 shadow-[0_0_10px_rgba(59,130,246,0.8)]" />
                        Academy Graduates
                    </button>
                    <button className="flex items-center gap-2 hover:text-white transition-colors bg-black/20 backdrop-blur-sm px-4 py-2 rounded-full border border-white/10 hover:bg-white/10">
                        <span className="w-2 h-2 rounded-full bg-yellow-500 shadow-[0_0_10px_rgba(234,179,8,0.8)]" />
                        Top Rated Prospects
                    </button>
                </div>
            </div>
        </section>
    );
}
