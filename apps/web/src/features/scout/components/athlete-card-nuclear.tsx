"use client";

import { motion } from "framer-motion";
import Link from "next/link";
import { MapPin, Trophy, Activity, Zap } from "lucide-react";
import { type AthleteResult } from "@/actions/scout";
import { cn } from "@/lib/utils";

interface AthleteCardNuclearProps {
    athlete: AthleteResult;
    index: number;
    onClick?: () => void;
    isFavorite?: boolean;
    onToggleFavorite?: (e: React.MouseEvent) => void;
}

export function AthleteCardNuclear({ athlete, index, onClick, isFavorite = false, onToggleFavorite }: AthleteCardNuclearProps) {
    return (
        <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: index * 0.05, duration: 0.4 }}
        >
            <div
                onClick={onClick}
                className="group block h-full cursor-pointer"
            >
                <div className="relative h-full bg-black/40 backdrop-blur-sm border border-white/10 rounded-2xl overflow-hidden hover:border-cyan-400/50 transition-all duration-300 hover:shadow-[0_0_30px_rgba(34,211,238,0.2)]">

                    {/* Image / Header */}
                    <div className="relative h-48 bg-slate-900 overflow-hidden">
                        <div className="absolute inset-0 bg-gradient-to-t from-slate-950 via-transparent to-transparent z-10" />

                        {athlete.avatar_url ? (
                            <img
                                src={athlete.avatar_url}
                                alt={athlete.full_name}
                                className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                            />
                        ) : (
                            <div className="flex items-center justify-center w-full h-full bg-slate-800 text-slate-600">
                                <Trophy className="w-16 h-16 opacity-20" />
                            </div>
                        )}

                        {/* Favorite Button */}
                        <div className="absolute top-3 left-3 z-30">
                            <button
                                onClick={(e) => {
                                    e.stopPropagation();
                                    onToggleFavorite?.(e);
                                }}
                                className={cn(
                                    "p-2 rounded-full backdrop-blur-md transition-all duration-300",
                                    isFavorite
                                        ? "bg-yellow-400 text-slate-900 shadow-[0_0_15px_rgba(250,204,21,0.5)]"
                                        : "bg-black/30 text-white/50 hover:bg-black/50 hover:text-white"
                                )}
                            >
                                <svg
                                    xmlns="http://www.w3.org/2000/svg"
                                    viewBox="0 0 24 24"
                                    fill={isFavorite ? "currentColor" : "none"}
                                    stroke="currentColor"
                                    strokeWidth="2"
                                    strokeLinecap="round"
                                    strokeLinejoin="round"
                                    className="w-4 h-4"
                                >
                                    <polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2" />
                                </svg>
                            </button>
                        </div>

                        {/* Score Badge */}
                        <div className="absolute top-3 right-3 z-20">
                            <div className="flex items-center gap-1 bg-gradient-to-r from-blue-600 to-blue-500 px-3 py-1 rounded-lg border border-blue-400/30 text-xs font-mono font-bold text-white shadow-lg">
                                <Activity className="w-3 h-3" />
                                <span>{Math.round(athlete.metrics?.total_score || 0)}</span>
                            </div>
                        </div>
                    </div>

                    {/* Content */}
                    <div className="p-4 relative z-20 -mt-6">
                        <div className="flex items-center justify-between mb-2">
                            <div className="inline-block px-3 py-1 rounded-full bg-gradient-to-r from-blue-600 to-cyan-500 text-white text-[10px] font-bold uppercase tracking-wider shadow-lg border border-white/10">
                                {athlete.sport || 'Athlete'}
                            </div>
                            {athlete.languages && athlete.languages.length > 0 && (
                                <div className="flex -space-x-1.5">
                                    {athlete.languages.map((lang, i) => (
                                        <div key={i} className="w-5 h-5 rounded-full bg-slate-800 border border-slate-600 flex items-center justify-center text-[8px] font-bold text-slate-300 uppercase overflow-hidden" title={lang}>
                                            {lang}
                                        </div>
                                    ))}
                                </div>
                            )}
                        </div>

                        <h3 className="text-lg font-bold text-white mb-1 group-hover:text-cyan-400 transition-colors truncate">
                            {athlete.full_name}
                        </h3>

                        <div className="flex items-center gap-4 text-xs text-slate-300 mb-4">
                            <div className="flex items-center gap-1.5">
                                <Trophy className="w-3 h-3 text-amber-500" />
                                <span>{athlete.league || 'Free Agent'}</span>
                            </div>
                            <div className="flex items-center gap-1.5">
                                <MapPin className="w-3 h-3 text-slate-400" />
                                <span>{athlete.location || 'Global'}</span>
                            </div>
                        </div>

                        {/* Rich Stats Grid */}
                        <div className="grid grid-cols-2 gap-2 mt-2">
                            <div className="bg-white/5 rounded-lg p-2.5 border border-white/5 group-hover:border-white/10 transition-colors">
                                <span className="block text-[10px] text-slate-400 uppercase font-bold tracking-wider">Market Value</span>
                                <div className="flex items-center gap-1.5 text-sm font-black text-white mt-1">
                                    <span className="text-emerald-400">$</span>
                                    {new Intl.NumberFormat('en-US', { notation: "compact", maximumFractionDigits: 1 }).format(athlete.marketValue?.current || 0)}
                                </div>
                            </div>
                            <div className="bg-white/5 rounded-lg p-2.5 border border-white/5 group-hover:border-white/10 transition-colors">
                                <span className="block text-[10px] text-slate-400 uppercase font-bold tracking-wider">Last Season</span>
                                <div className="flex items-center gap-1.5 text-sm font-bold text-white mt-1">
                                    <Activity className="w-3.5 h-3.5 text-blue-400" />
                                    <span>{athlete.metrics?.total_score ? `${athlete.metrics.total_score} OVR` : 'N/A'}</span>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </motion.div>
    );
}
