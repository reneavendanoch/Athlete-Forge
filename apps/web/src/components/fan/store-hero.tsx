"use client";

import { motion } from "framer-motion";
import { StoreProduct } from "@/lib/fan/nexus-engine";
import { Timer, Zap, ShoppingBag, ExternalLink } from "lucide-react";

interface StoreHeroProps {
    drops: StoreProduct[];
}

export function StoreHero({ drops }: StoreHeroProps) {
    // Show only drops (items with limited stock or drop time)
    const featured = drops.filter(d => d.dropTime || d.limitedStock);

    if (featured.length === 0) return null;

    return (
        <div className="relative w-full h-[400px] rounded-3xl overflow-hidden group mb-8">
            <div className="absolute inset-0 bg-gradient-to-r from-black via-black/50 to-transparent z-10" />

            <img
                src={featured[0].image}
                className="absolute inset-0 w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                alt="Featured Drop"
            />

            <div className="absolute bottom-0 left-0 p-8 z-20 max-w-xl">
                <div className="flex items-center gap-2 mb-3">
                    <span className="px-3 py-1 bg-red-600 text-white text-xs font-bold rounded-full uppercase tracking-wider flex items-center gap-1">
                        <Zap className="w-3 h-3 fill-white" />
                        Exclusive Drop
                    </span>
                    {featured[0].dropTime && (
                        <span className="px-3 py-1 bg-black/60 backdrop-blur-md border border-white/20 text-white text-xs font-mono rounded-full flex items-center gap-2">
                            <Timer className="w-3 h-3" />
                            DROPS IN 02:45:12
                        </span>
                    )}
                </div>

                <h1 className="text-4xl font-black text-white leading-tight mb-2 drop-shadow-lg">
                    {featured[0].title}
                </h1>

                <p className="text-white/80 text-lg mb-6 line-clamp-2">
                    Official authentic merchandise directly from the athlete's collection. Verified by Nexus.
                </p>

                <div className="flex items-center gap-4">
                    {featured[0].dropTime ? (
                        <button className="px-8 py-3 bg-white text-black font-bold rounded-full hover:scale-105 transition-transform flex items-center gap-2">
                            <ShoppingBag className="w-4 h-4" />
                            Set Reminder
                        </button>
                    ) : (
                        <a
                            href={featured[0].purchaseUrl}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="px-8 py-3 bg-white text-black font-bold rounded-full hover:scale-105 transition-transform flex items-center gap-2"
                        >
                            <ShoppingBag className="w-4 h-4" />
                            Buy on Official Store
                            <ExternalLink className="w-4 h-4 ml-1" />
                        </a>
                    )}
                    {featured[0].discountPrice && (
                        <div className="text-sm">
                            <span className="text-white/40 line-through mr-2">${featured[0].price}</span>
                            <span className="text-green-400 font-bold">${featured[0].discountPrice} for Pros</span>
                        </div>
                    )}
                </div>
            </div>
        </div>
    );
}
