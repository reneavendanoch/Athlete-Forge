"use client";

import { motion, AnimatePresence } from "framer-motion";
import { X, Trophy, MapPin, Activity, ExternalLink, UserPlus, Star, Shield, Zap, TrendingUp } from "lucide-react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useState } from "react";
import { type AthleteResult, connectAndMessage } from "@/actions/scout";
import { cn } from "@/lib/utils";

interface AthletePreviewModalProps {
    isOpen: boolean;
    onClose: () => void;
    athlete: AthleteResult | null;
    isFavorite?: boolean;
    onToggleFavorite?: () => void;
}

export function AthletePreviewModal({ isOpen, onClose, athlete, isFavorite = false, onToggleFavorite }: AthletePreviewModalProps) {
    const router = useRouter();
    const [isConnecting, setIsConnecting] = useState(false);

    const handleConnect = async () => {
        if (!athlete) return;
        setIsConnecting(true);

        try {
            const result = await connectAndMessage(athlete.id);
            if (result.success && result.conversationId) {
                // Redirect to targets page to see the new connection
                onClose();
                router.push('/scout/dashboard/targets');
            } else {
                console.error("Failed to connect:", result.error);
                setIsConnecting(false);
                // Optionally show error toast here
            }
        } catch (error) {
            console.error("Connection error:", error);
            setIsConnecting(false);
        }
    };

    if (!athlete) return null;

    return (
        <AnimatePresence>
            {isOpen && (
                <div className="fixed inset-0 z-[100] flex items-center justify-center p-4">
                    {/* Backdrop */}
                    <motion.div
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        exit={{ opacity: 0 }}
                        onClick={onClose}
                        className="absolute inset-0 bg-black/80 backdrop-blur-sm"
                    />

                    {/* Modal Content */}
                    <motion.div
                        initial={{ opacity: 0, scale: 0.95, y: 20 }}
                        animate={{ opacity: 1, scale: 1, y: 0 }}
                        exit={{ opacity: 0, scale: 0.95, y: 20 }}
                        className="relative w-full max-w-4xl bg-slate-950 border border-white/10 rounded-2xl overflow-hidden shadow-2xl flex flex-col md:flex-row max-h-[85vh]"
                    >
                        {/* Close Button */}
                        <button
                            onClick={onClose}
                            className="absolute top-4 right-4 z-50 p-2 bg-black/50 hover:bg-black/80 text-white/60 hover:text-white rounded-full backdrop-blur-md transition-colors"
                        >
                            <X className="w-5 h-5" />
                        </button>

                        {/* Left Column: Visuals & Core Info */}
                        <div className="w-full md:w-2/5 relative bg-slate-900 flex flex-col">
                            {/* Hero Image */}
                            <div className="h-64 md:h-1/2 relative overflow-hidden group">
                                <div className="absolute inset-0 bg-gradient-to-t from-slate-900 via-transparent to-transparent z-10" />
                                <div className="absolute inset-0 bg-blue-500/10 mix-blend-overlay z-10" />
                                {athlete.avatar_url ? (
                                    <img
                                        src={athlete.avatar_url}
                                        alt={athlete.full_name}
                                        className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                                    />
                                ) : (
                                    <div className="w-full h-full flex items-center justify-center bg-slate-800">
                                        <Trophy className="w-16 h-16 text-slate-700" />
                                    </div>
                                )}

                                <div className="absolute bottom-4 left-4 z-20">
                                    <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-blue-500/20 border border-blue-500/30 text-blue-300 text-xs font-bold uppercase backdrop-blur-md mb-2">
                                        <Trophy className="w-3 h-3" />
                                        {athlete.league || athlete.sport}
                                    </div>
                                    <h2 className="text-2xl font-black text-white leading-tight">{athlete.full_name}</h2>
                                    <div className="flex items-center gap-2 text-slate-400 text-sm mt-1">
                                        <MapPin className="w-3.5 h-3.5" />
                                        {athlete.location || "Global"}
                                    </div>
                                </div>
                            </div>

                            {/* Key Metrics Summary (Left Panel Bottom) */}
                            <div className="p-6 flex-1 flex flex-col justify-end space-y-4 bg-slate-900/50">
                                <div className="grid grid-cols-2 gap-3">
                                    <div className="p-3 bg-slate-800/50 rounded-xl border border-white/5">
                                        <div className="text-xs text-slate-500 font-bold uppercase mb-1">Market Value</div>
                                        <div className="text-lg font-black text-white flex items-center gap-1">
                                            <span className="text-emerald-500">$</span>
                                            {new Intl.NumberFormat('en-US', { notation: "compact", maximumFractionDigits: 1 }).format(athlete.marketValue?.current || 0)}
                                        </div>
                                    </div>
                                    <div className="p-3 bg-slate-800/50 rounded-xl border border-white/5">
                                        <div className="text-xs text-slate-500 font-bold uppercase mb-1">OVR Score</div>
                                        <div className="text-lg font-black text-white flex items-center gap-1">
                                            <Activity className="w-4 h-4 text-blue-500" />
                                            {Math.round(athlete.metrics?.total_score || 0)}
                                        </div>
                                    </div>
                                </div>

                                <div className="space-y-2">
                                    <div className="text-xs font-bold text-slate-500 uppercase">Languages</div>
                                    <div className="flex gap-2">
                                        {athlete.languages?.map((lang) => (
                                            <div key={lang} className="px-3 py-1 bg-slate-800 rounded-md text-xs font-medium text-slate-300 uppercase border border-slate-700">
                                                {lang}
                                            </div>
                                        ))}
                                        {!athlete.languages?.length && <span className="text-slate-600 text-xs italic">Not listed</span>}
                                    </div>
                                </div>
                            </div>
                        </div>

                        {/* Right Column: Detailed Stats & Actions */}
                        <div className="w-full md:w-3/5 p-6 md:p-8 bg-slate-950 flex flex-col overflow-y-auto">

                            {/* Stats Grid */}
                            <div className="space-y-6 mb-8">
                                <div>
                                    <h3 className="text-sm font-bold text-slate-400 uppercase tracking-wider mb-4 flex items-center gap-2">
                                        <Activity className="w-4 h-4" />
                                        Performance Metrics
                                    </h3>
                                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                                        <div className="p-4 rounded-xl bg-slate-900/50 border border-white/5 flex items-start gap-4">
                                            <div className="p-2 rounded-lg bg-emerald-500/10 text-emerald-500">
                                                <TrendingUp className="w-5 h-5" />
                                            </div>
                                            <div>
                                                <div className="text-xs text-slate-500 font-bold uppercase">Trend</div>
                                                <div className={`text-lg font-bold ${athlete.marketValue?.trend && athlete.marketValue.trend >= 0 ? 'text-emerald-400' : 'text-slate-400'}`}>
                                                    {athlete.marketValue?.trend && athlete.marketValue.trend > 0 ? '+' : ''}
                                                    {athlete.marketValue?.trend !== undefined ? athlete.marketValue.trend.toFixed(1) : '0.0'}%
                                                </div>
                                                <div className="text-[10px] text-slate-600">Last 30 days</div>
                                            </div>
                                        </div>
                                        <div className="p-4 rounded-xl bg-slate-900/50 border border-white/5 flex items-start gap-4">
                                            <div className="p-2 rounded-lg bg-indigo-500/10 text-indigo-500">
                                                <Shield className="w-5 h-5" />
                                            </div>
                                            <div>
                                                <div className="text-xs text-slate-500 font-bold uppercase">Contract</div>
                                                <div className="text-lg font-bold text-white capitalize">
                                                    {athlete.contract?.status ? athlete.contract.status.replace('_', ' ') : 'Unknown'}
                                                </div>
                                                <div className="text-[10px] text-slate-600">
                                                    Expires: {athlete.contract?.expiry || 'N/A'}
                                                </div>
                                            </div>
                                        </div>
                                    </div>
                                </div>

                                <div>
                                    <h3 className="text-sm font-bold text-slate-400 uppercase tracking-wider mb-4 flex items-center gap-2">
                                        <Zap className="w-4 h-4" />
                                        Biometrics & Attributes
                                    </h3>
                                    <div className="grid grid-cols-2 gap-3">
                                        {athlete.biometrics && (
                                            <div className="p-3 bg-slate-900/30 rounded-lg border border-white/5">
                                                <div className="text-[10px] text-slate-500 uppercase">{athlete.biometrics.label}</div>
                                                <div className="text-sm font-bold text-white">{athlete.biometrics.value}</div>
                                                <div className="text-[10px] text-blue-400 font-mono">Top {100 - Math.round(athlete.biometrics.percentile)}%</div>
                                            </div>
                                        )}
                                        {/* Mock Attributes */}
                                        <div className="p-3 bg-slate-900/30 rounded-lg border border-white/5">
                                            <div className="text-[10px] text-slate-500 uppercase">Dominant Side</div>
                                            <div className="text-sm font-bold text-white">Right</div>
                                        </div>
                                        <div className="p-3 bg-slate-900/30 rounded-lg border border-white/5">
                                            <div className="text-[10px] text-slate-500 uppercase">Age</div>
                                            <div className="text-sm font-bold text-white">22</div>
                                        </div>
                                    </div>
                                </div>
                            </div>

                            {/* Action Footer */}
                            <div className="mt-auto pt-6 border-t border-white/10 flex flex-col sm:flex-row gap-3">
                                <Link
                                    href={`/athlete/${athlete.username}`}
                                    className="flex-1 bg-white text-slate-950 hover:bg-slate-200 font-bold py-3 px-6 rounded-xl flex items-center justify-center gap-2 transition-colors"
                                >
                                    <ExternalLink className="w-4 h-4" />
                                    View Full Profile
                                </Link>
                                <div className="flex gap-3">
                                    <button
                                        onClick={handleConnect}
                                        disabled={isConnecting}
                                        className="flex-1 sm:flex-none bg-indigo-600/10 hover:bg-indigo-600/20 text-indigo-400 border border-indigo-500/50 font-bold py-3 px-6 rounded-xl flex items-center justify-center gap-2 transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
                                    >
                                        {isConnecting ? (
                                            <div className="w-4 h-4 border-2 border-current border-t-transparent rounded-full animate-spin" />
                                        ) : (
                                            <UserPlus className="w-4 h-4" />
                                        )}
                                        {isConnecting ? 'Connecting...' : 'Connect'}
                                    </button>
                                    <button
                                        onClick={onToggleFavorite}
                                        className={cn(
                                            "p-3 rounded-xl border transition-colors",
                                            isFavorite
                                                ? "bg-yellow-400/10 border-yellow-400/50 text-yellow-400 hover:bg-yellow-400/20"
                                                : "border-white/10 hover:bg-white/5 text-slate-400 hover:text-white"
                                        )}
                                    >
                                        <Star className={cn("w-5 h-5", isFavorite && "fill-current")} />
                                    </button>
                                </div>
                            </div>

                        </div>
                    </motion.div>
                </div>
            )}
        </AnimatePresence>
    );
}
