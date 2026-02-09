"use client";

import { Bookmark, Lock, Plus } from "lucide-react";

export default function SavedPage() {
    return (
        <div className="flex-1 max-w-4xl mx-auto space-y-8 animate-in fade-in duration-500">
            <div className="flex justify-between items-center mb-6">
                <h2 className="text-2xl font-bold">My Collections</h2>
                <button className="flex items-center gap-2 px-4 py-2 bg-white text-black rounded-lg text-sm font-bold hover:scale-105 transition-transform">
                    <Plus className="w-4 h-4" />
                    New Collection
                </button>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
                {/* Special "All Saved" Collection */}
                <div className="aspect-[4/5] rounded-2xl bg-gradient-to-br from-indigo-900 to-black border border-white/10 p-6 flex flex-col justify-between cursor-pointer group hover:border-indigo-500/50 transition-colors">
                    <div>
                        <Bookmark className="w-8 h-8 text-indigo-500 mb-4" />
                        <h3 className="text-xl font-bold text-white mb-2">All Saved Items</h3>
                        <p className="text-sm text-zinc-400">Everything you've bookmarked across the platform.</p>
                    </div>
                    <div className="flex items-center gap-2 text-xs font-mono text-indigo-400">
                        <span>142 ITEMS</span>
                    </div>
                </div>

                <CollectionCard
                    title="Best Goals 2024"
                    count={24}
                    preview="https://images.unsplash.com/photo-1551958219-acbc608c6377?q=80&w=600"
                    locked={false}
                />

                <CollectionCard
                    title="Training Drills"
                    count={15}
                    preview="https://images.unsplash.com/photo-1579952363873-27f3bde9be2b?q=80&w=600"
                    locked={false}
                />

                <CollectionCard
                    title="VIP Content"
                    count={8}
                    preview="https://images.unsplash.com/photo-1517466787929-bc90951d0974?q=80&w=600"
                    locked={true}
                />

                <CollectionCard
                    title="Game Day Fits"
                    count={42}
                    preview="https://images.unsplash.com/photo-1511512578047-dfb367046420?q=80&w=600"
                    locked={false}
                />
            </div>
        </div>
    );
}

function CollectionCard({ title, count, preview, locked }: any) {
    return (
        <div className="relative aspect-[4/5] rounded-2xl overflow-hidden group cursor-pointer border border-white/5 hover:border-white/20 transition-all">
            <img src={preview} alt={title} className="absolute inset-0 w-full h-full object-cover group-hover:scale-110 transition-transform duration-700" />
            <div className="absolute inset-0 bg-gradient-to-t from-black via-black/20 to-transparent opacity-80 group-hover:opacity-60 transition-opacity" />

            <div className="absolute bottom-0 left-0 right-0 p-6">
                <div className="flex justify-between items-end">
                    <div>
                        <h3 className="text-xl font-bold text-white mb-1 group-hover:translate-x-1 transition-transform">{title}</h3>
                        <p className="text-xs text-zinc-400 font-mono">{count} ITEMS</p>
                    </div>
                    {locked && <Lock className="w-5 h-5 text-zinc-500" />}
                </div>
            </div>
        </div>
    )
}
