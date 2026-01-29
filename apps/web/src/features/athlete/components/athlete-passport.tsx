"use client";

import { Trophy, TrendingUp, AlertCircle, Clock, Briefcase, Building2, DollarSign, ArrowRight, ArrowUpRight, Lock, Crown } from "lucide-react";
import { cn } from "@/lib/utils";
import { useGlobalContext } from "@/context/global-context";
import { Area, AreaChart, ResponsiveContainer, Tooltip, XAxis, YAxis } from "recharts";
import { SubscriptionGate } from "@/components/subscription-gate";
import { useEffect, useState } from "react";
import { SubscriptionService } from "@/lib/subscription-service";

interface AthletePassportProps {
    marketValue: {
        current: number; // e.g., 500000
        currency: string;
        history: { date: string; value: number }[];
        projected: number; // e.g. 650000
    };
    contract: {
        status: 'free_agent' | 'under_contract' | 'loan';
        expiryDate: string; // ISO Date
        clubName: string;
        clubLogo?: string;
    };
    representation: {
        agentName: string;
        agencyName: string;
    };
    transferStats: {
        totalFees: number;
        count: number;
    };
}



// ... (keep interface)

export function AthletePassport({ marketValue, contract, representation, transferStats }: AthletePassportProps) {
    const { t, formatMoney } = useGlobalContext();
    const [isPremium, setIsPremium] = useState(false);

    useEffect(() => {
        // Check initial status
        const status = SubscriptionService.getStatus();
        setIsPremium(status.isActive);

        // Listen for upgrades
        const handleUpdate = () => {
            const newStatus = SubscriptionService.getStatus();
            setIsPremium(newStatus.isActive);
        };
        window.addEventListener('subscription-updated', handleUpdate);
        return () => window.removeEventListener('subscription-updated', handleUpdate);
    }, []);

    // Calculate Time Remaining
    const now = new Date();
    const expiry = new Date(contract.expiryDate);
    const monthsRemaining = (expiry.getFullYear() - now.getFullYear()) * 12 + (expiry.getMonth() - now.getMonth());

    // Badge Logic
    const isCritical = monthsRemaining <= 6;
    const isWarning = monthsRemaining <= 12 && monthsRemaining > 6;

    const projectionGrowth = ((marketValue.projected - marketValue.current) / marketValue.current) * 100;

    return (
        <div className={cn(
            "bg-card border rounded-2xl p-6 shadow-sm relative overflow-hidden transition-all duration-500",
            isPremium && "border-yellow-500/50 shadow-[0_0_30px_rgba(234,179,8,0.1)]"
        )}>
            {/* Premium Glow Effect */}
            {isPremium && (
                <div className="absolute top-0 right-0 p-[1px] bg-gradient-to-l from-yellow-500/50 to-transparent w-full h-[1px]" />
            )}

            {/* Header / Title */}
            <div className="flex items-center justify-between mb-6">
                <div className="flex items-center gap-2">
                    <div className={cn("p-2 rounded-lg transition-colors", isPremium ? "bg-yellow-500/20 text-yellow-500" : "bg-primary/10 text-primary")}>
                        {isPremium ? <Crown className="w-5 h-5 fill-current" /> : <Briefcase className="w-5 h-5" />}
                    </div>
                    <div>
                        <h2 className="font-bold text-lg leading-none flex items-center gap-2">
                            Athlete Passport
                            {isPremium && (
                                <span className="text-[10px] font-black bg-gradient-to-r from-yellow-500 to-orange-500 text-white px-2 py-0.5 rounded-full uppercase tracking-wider shadow-sm animate-in zoom-in">
                                    Premium
                                </span>
                            )}
                        </h2>
                        <p className="text-xs text-muted-foreground mt-1">Official Transfer & Contract Data</p>
                    </div>
                </div>
                <div className="text-xs font-mono text-muted-foreground bg-muted px-2 py-1 rounded">
                    ID: US-AT-8842
                </div>
            </div>

            <div className="grid md:grid-cols-2 gap-8">
                {/* LEFT: Market Value & Chart */}
                <div>
                    <div className="mb-4">
                        <div className="text-sm text-muted-foreground mb-1">{t('profile.market_value')}</div>
                        <div className="text-3xl font-black text-foreground flex items-baseline gap-2">
                            {formatMoney(marketValue.current)}
                            <span className="text-sm font-medium text-green-500 flex items-center bg-green-500/10 px-1.5 py-0.5 rounded-full">
                                <TrendingUp className="w-3 h-3 mr-1" />
                                +12%
                            </span>
                        </div>
                        <div className="text-xs text-muted-foreground mt-1">Last Update: Dec 12, 2024</div>
                    </div>

                    {/* Simple Chart */}
                    <div className="h-32 w-full -ml-4 mb-4">
                        <ResponsiveContainer width="100%" height="100%">
                            <AreaChart data={marketValue.history}>
                                <defs>
                                    <linearGradient id="colorValue" x1="0" y1="0" x2="0" y2="1">
                                        <stop offset="5%" stopColor="#f59e0b" stopOpacity={0.3} />
                                        <stop offset="95%" stopColor="#f59e0b" stopOpacity={0} />
                                    </linearGradient>
                                </defs>
                                <Tooltip
                                    contentStyle={{ background: 'hsl(var(--card))', border: '1px solid hsl(var(--border))', borderRadius: '8px' }}
                                    formatter={(value: number) => [formatMoney(value), "Value"]}
                                />
                                <Area type="monotone" dataKey="value" stroke="#f59e0b" strokeWidth={2} fillOpacity={1} fill="url(#colorValue)" />
                            </AreaChart>
                        </ResponsiveContainer>
                    </div>

                    {/* AI Projection */}
                    {/* AI Projection - LOCKED for Free Users */}
                    {/* AI Projection - LOCKED for Free Users */}
                    <SubscriptionGate minTier="pro" blur fallback={
                        <div className="bg-primary/5 border border-primary/20 rounded-xl p-3 flex items-center justify-between relative overflow-hidden">
                            {/* Sharp Header */}
                            <div>
                                <div className="text-xs font-bold text-primary uppercase tracking-wider mb-0.5 flex items-center gap-1">
                                    <Building2 className="w-3 h-3" /> AI Projected Value
                                </div>
                                <div className="text-sm text-muted-foreground">End of Season (May 2025)</div>
                            </div>

                            {/* Blurred Data + Lock */}
                            <div className="relative">
                                <div className="opacity-30 blur-sm select-none text-right">
                                    <div className="text-xl font-bold">{formatMoney(marketValue.projected)}</div>
                                    <div className="text-xs font-bold text-green-600">+{projectionGrowth.toFixed(1)}% Growth</div>
                                </div>
                                <div className="absolute inset-0 flex items-center justify-center z-10">
                                    <span className="bg-background/90 backdrop-blur-md text-primary text-[10px] font-bold px-2 py-0.5 rounded-full border border-primary/20 shadow-sm flex items-center gap-1">
                                        <Lock className="w-3 h-3" /> PRO
                                    </span>
                                </div>
                            </div>
                        </div>
                    }>
                        <div className="bg-primary/5 border border-primary/20 rounded-xl p-3 flex items-center justify-between">
                            <div>
                                <div className="text-xs font-bold text-primary uppercase tracking-wider mb-0.5 flex items-center gap-1">
                                    <Building2 className="w-3 h-3" /> AI Projected Value
                                </div>
                                <div className="text-sm text-muted-foreground">End of Season (May 2025)</div>
                            </div>
                            <div className="text-right">
                                <div className="text-xl font-bold">{formatMoney(marketValue.projected)}</div>
                                <div className="text-xs font-bold text-green-600">+{projectionGrowth.toFixed(1)}% Growth</div>
                            </div>
                        </div>
                    </SubscriptionGate>
                </div>

                {/* RIGHT: Contract & Status */}
                <div className="space-y-6">
                    {/* Contract Box - GATED */}
                    <SubscriptionGate minTier="pro" blur fallback={
                        <div className="rounded-xl p-4 border border-border bg-muted/20">
                            {/* Sharp Header */}
                            <div className="flex justify-between items-start mb-2">
                                <div className="font-bold text-sm uppercase tracking-wide opacity-80">{t('profile.contract')}</div>
                            </div>

                            {/* Blurred Data + Lock */}
                            <div className="relative">
                                <div className="opacity-40 blur-sm select-none filter">
                                    <div className="text-2xl font-bold mb-1">FC Barcelona</div>
                                    <div className="flex items-center gap-2 text-sm font-medium">
                                        <Clock className="w-4 h-4 opacity-70" />
                                        <span>Expires: June 2025</span>
                                    </div>
                                </div>
                                {/* Sharp Overlay */}
                                <div className="absolute inset-0 flex items-center justify-center z-10">
                                    <span className="bg-background/90 backdrop-blur-sm text-primary text-xs font-bold px-3 py-1.5 rounded-full border border-primary/20 shadow-sm flex items-center gap-1">
                                        <Lock className="w-3 h-3" /> Subscribers Only
                                    </span>
                                </div>
                            </div>
                        </div>
                    }>
                        <div className={cn(
                            "rounded-xl p-4 border-l-4",
                            isCritical ? "bg-red-500/10 border-l-red-500" :
                                isWarning ? "bg-yellow-500/10 border-l-yellow-500" :
                                    "bg-green-500/10 border-l-green-500"
                        )}>
                            <div className="flex justify-between items-start mb-2">
                                <div className="font-bold text-sm uppercase tracking-wide opacity-80">{t('profile.contract')}</div>
                                {isCritical && <span className="text-[10px] font-bold bg-red-500 text-white px-2 py-0.5 rounded-full animate-pulse">EXPIRING SOON</span>}
                            </div>

                            <div className="text-2xl font-bold mb-1">
                                {contract.status === 'under_contract' ? contract.clubName : t('status.free_agent')}
                            </div>

                            <div className="flex items-center gap-2 text-sm font-medium">
                                <Clock className="w-4 h-4 opacity-70" />
                                <span>Expires: {expiry.toLocaleDateString(undefined, { month: 'long', year: 'numeric' })}</span>
                            </div>

                            <div className="mt-3 text-xs font-medium opacity-80">
                                {monthsRemaining} Months Remaining
                            </div>
                        </div>
                    </SubscriptionGate>

                    {/* Representation - GATED */}
                    <SubscriptionGate minTier="pro" blur fallback={
                        <div className="flex flex-col gap-2 p-3 rounded-xl border bg-muted/20">
                            {/* Sharp Header */}
                            <div className="flex items-center justify-between">
                                <div className="text-xs text-muted-foreground uppercase font-bold">{t('profile.representation')}</div>
                                <Lock className="w-3 h-3 text-muted-foreground" />
                            </div>

                            {/* Blurred Content */}
                            <div className="relative mt-1">
                                <div className="opacity-40 blur-sm select-none flex items-center gap-4">
                                    <div className="w-10 h-10 rounded-full bg-muted flex items-center justify-center">
                                        <UserIcon />
                                    </div>
                                    <div>
                                        <div className="font-bold text-sm">Creative Artists...</div>
                                        <div className="text-xs text-muted-foreground">Hidden Agent</div>
                                    </div>
                                </div>
                                <div className="absolute inset-0 flex items-center justify-center z-10">
                                    <span className="bg-background/90 backdrop-blur-sm text-primary text-xs font-bold px-3 py-1 rounded-full border border-primary/20 shadow-sm flex items-center gap-1">
                                        Pro
                                    </span>
                                </div>
                            </div>
                        </div>
                    }>
                        <div className="flex items-center gap-4 p-3 rounded-xl border bg-muted/30">
                            <div className="w-10 h-10 rounded-full bg-muted flex items-center justify-center">
                                <UserIcon />
                            </div>
                            <div className="flex-1">
                                <div className="text-xs text-muted-foreground uppercase font-bold">{t('profile.representation')}</div>
                                <div className="font-bold text-sm">{representation.agencyName}</div>
                                <div className="text-xs text-muted-foreground">{representation.agentName}</div>
                            </div>
                            {/* Message Button inside Representation */}
                            <button className="text-xs bg-background border hover:bg-muted px-3 py-1.5 rounded-lg font-medium transition-colors">
                                {t('common.message')}
                            </button>
                        </div>
                    </SubscriptionGate>

                    {/* Transfer Stats */}
                    <div className="grid grid-cols-2 gap-3">
                        <div className="bg-muted/30 p-3 rounded-xl border">
                            <div className="text-xs text-muted-foreground mb-1">Total Transfers</div>
                            <div className="font-bold text-lg">{transferStats.count}</div>
                        </div>
                        <div className="bg-muted/30 p-3 rounded-xl border">
                            <div className="text-xs text-muted-foreground mb-1">Cumulative Fees</div>
                            <div className="font-bold text-lg">{formatMoney(transferStats.totalFees)}</div>
                        </div>
                    </div>
                </div>
            </div>

            {/* Watermark / Background Decoration */}
            <div className="absolute -top-10 -right-10 w-40 h-40 bg-primary/5 rounded-full blur-3xl pointer-events-none" />
        </div>
    );
}

function UserIcon() {
    return (
        <svg className="w-5 h-5 text-muted-foreground" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z" />
        </svg>
    )
}
