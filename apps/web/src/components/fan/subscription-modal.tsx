"use client";

import { motion, AnimatePresence } from "framer-motion";
import { X, CreditCard, RotateCcw, Pause, Play, Trash2, ShieldCheck, Zap } from "lucide-react";
import { useState } from "react";
import { cn } from "@/lib/utils";

// Mock Data for Subscriptions
const INITIAL_SUBS = [
    { id: 1, athlete: "LeBron James", tier: "Platinum", cost: 25.00, status: "active", icon: "https://i.pravatar.cc/150?u=lebron", features: ["Exclusive Content", "DM Access"] },
    { id: 2, athlete: "Neymar Jr", tier: "Gold", cost: 15.00, status: "active", icon: "https://i.pravatar.cc/150?u=neymar", features: ["Behind the Scenes"] },
    { id: 3, athlete: "Lewis Hamilton", tier: "Silver", cost: 5.00, status: "paused", icon: "https://i.pravatar.cc/150?u=lewis", features: ["Race Recaps"] },
];

interface SubscriptionModalProps {
    isOpen: boolean;
    onClose: () => void;
}

export function SubscriptionModal({ isOpen, onClose }: SubscriptionModalProps) {
    const [subs, setSubs] = useState(INITIAL_SUBS);

    const togglePause = (id: number) => {
        setSubs(prev => prev.map(s =>
            s.id === id ? { ...s, status: s.status === 'active' ? 'paused' : 'active' } : s
        ));
    };

    const deleteSub = (id: number) => {
        setSubs(prev => prev.filter(s => s.id !== id));
    };

    const totalSpend = subs.filter(s => s.status === 'active').reduce((acc, s) => acc + s.cost, 0);

    return (
        <AnimatePresence>
            {isOpen && (
                <>
                    {/* Backdrop */}
                    <motion.div
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        exit={{ opacity: 0 }}
                        onClick={onClose}
                        className="fixed inset-0 bg-black/80 backdrop-blur-sm z-[60]"
                    />

                    {/* Modal */}
                    <motion.div
                        initial={{ opacity: 0, scale: 0.95, y: 20 }}
                        animate={{ opacity: 1, scale: 1, y: 0 }}
                        exit={{ opacity: 0, scale: 0.95, y: 20 }}
                        className="fixed inset-0 m-auto w-full max-w-2xl h-[600px] bg-[#111] border border-white/10 rounded-3xl z-[70] overflow-hidden flex flex-col shadow-2xl shadow-indigo-500/10"
                    >
                        {/* Header */}
                        <div className="p-6 border-b border-white/10 flex justify-between items-start bg-gradient-to-r from-indigo-900/20 to-purple-900/20">
                            <div>
                                <h2 className="text-2xl font-black text-white italic tracking-tighter">COMMAND CENTRE</h2>
                                <p className="text-white/50 text-sm">Manage your contracts and financial flow.</p>
                            </div>
                            <button onClick={onClose} className="p-2 hover:bg-white/10 rounded-full transition-colors">
                                <X className="w-5 h-5 text-white" />
                            </button>
                        </div>

                        {/* Content */}
                        <div className="flex-1 overflow-y-auto p-6 space-y-6 scrollbar-hide">

                            {/* Wallet Summary */}
                            <div className="grid grid-cols-2 gap-4">
                                <div className="p-4 rounded-2xl bg-white/5 border border-white/5">
                                    <div className="text-white/40 text-xs font-bold uppercase tracking-widest mb-1">Monthly Burn</div>
                                    <div className="text-3xl font-black text-white flex items-baseline gap-1">
                                        ${totalSpend.toFixed(2)} <span className="text-sm font-medium text-white/40">/mo</span>
                                    </div>
                                </div>
                                <div className="p-4 rounded-2xl bg-white/5 border border-white/5">
                                    <div className="text-white/40 text-xs font-bold uppercase tracking-widest mb-1">Wallet Balance</div>
                                    <div className="text-3xl font-black text-green-500 flex items-baseline gap-1">
                                        $124.50
                                    </div>
                                </div>
                            </div>

                            {/* Active Contracts */}
                            <div>
                                <h3 className="text-sm font-bold text-white/60 mb-4 flex items-center gap-2">
                                    <ShieldCheck className="w-4 h-4" /> Active Contracts
                                </h3>
                                <div className="space-y-3">
                                    {subs.map((sub) => (
                                        <div key={sub.id} className="group relative overflow-hidden bg-white/5 border border-white/10 rounded-xl p-4 transition-all hover:bg-white/10">
                                            <div className="flex items-center justify-between">
                                                <div className="flex items-center gap-4">
                                                    <div className="relative">
                                                        <img src={sub.icon} className={cn("w-12 h-12 rounded-full object-cover ring-2", sub.status === 'active' ? "ring-green-500 grayscale-0" : "ring-white/20 grayscale")} />
                                                        <div className={cn("absolute -bottom-1 -right-1 w-4 h-4 rounded-full border-2 border-black flex items-center justify-center", sub.status === 'active' ? "bg-green-500" : "bg-orange-500")}>
                                                            <Zap className="w-2 h-2 text-black fill-black" />
                                                        </div>
                                                    </div>
                                                    <div>
                                                        <h4 className="font-bold text-white text-lg leading-none mb-1">{sub.athlete}</h4>
                                                        <div className="flex items-center gap-2">
                                                            <span className={cn("text-xs font-bold px-2 py-0.5 rounded text-black",
                                                                sub.tier === 'Platinum' ? "bg-indigo-400" :
                                                                    sub.tier === 'Gold' ? "bg-yellow-400" : "bg-gray-300"
                                                            )}>{sub.tier}</span>
                                                            <span className="text-xs text-white/50">${sub.cost}/mo</span>
                                                        </div>
                                                    </div>
                                                </div>

                                                <div className="flex items-center gap-2">
                                                    <button
                                                        onClick={() => togglePause(sub.id)}
                                                        className={cn("p-2 rounded-lg transition-colors", sub.status === 'active' ? "bg-white/5 hover:bg-orange-500/20 text-orange-400" : "bg-green-500/20 text-green-400")}
                                                        title={sub.status === 'active' ? "Pause Subscription" : "Resume Subscription"}
                                                    >
                                                        {sub.status === 'active' ? <Pause className="w-4 h-4" /> : <Play className="w-4 h-4" />}
                                                    </button>
                                                    <button
                                                        onClick={() => deleteSub(sub.id)}
                                                        className="p-2 rounded-lg bg-white/5 hover:bg-red-500/20 text-white/40 hover:text-red-500 transition-colors"
                                                        title="Cancel Contract"
                                                    >
                                                        <Trash2 className="w-4 h-4" />
                                                    </button>
                                                </div>
                                            </div>
                                        </div>
                                    ))}
                                    {subs.length === 0 && (
                                        <div className="text-center py-8 text-white/30 italic">
                                            No active contracts. Time to scout?
                                        </div>
                                    )}
                                </div>
                            </div>

                        </div>

                        {/* Footer */}
                        <div className="p-4 border-t border-white/10 bg-[#0a0a0a] flex justify-between items-center">
                            <span className="text-xs text-white/30">Secure payments via Stripe</span>
                            <button className="flex items-center gap-2 px-4 py-2 bg-white text-black font-bold rounded-lg hover:bg-gray-200 transition-colors">
                                <CreditCard className="w-4 h-4" /> Add Funds
                            </button>
                        </div>
                    </motion.div>
                </>
            )}
        </AnimatePresence>
    );
}
