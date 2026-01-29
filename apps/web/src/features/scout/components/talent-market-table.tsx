"use client";

import { type AthleteResult } from "@/actions/scout";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { cn } from "@/lib/utils";
import { ArrowUpRight, TrendingUp, BadgeCheck, Activity, Brain, Lock, MapPin, Zap, Check, Plus } from "lucide-react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useToast } from "@/components/ui/use-toast";
import { addToTargets } from "@/actions/scout";

interface TalentMarketTableProps {
    athletes: AthleteResult[];
    userPlan?: "guest" | "free" | "independent" | "agency"; // To handle gating visual
    onSelect?: (athlete: AthleteResult) => void;
}

export function TalentMarketTable({ athletes, userPlan = "agency", onSelect }: TalentMarketTableProps) {
    const router = useRouter();
    const { toast } = useToast();

    const handleScout = async (e: React.MouseEvent, athleteId: string) => {
        e.stopPropagation();
        e.preventDefault();

        try {
            const result = await addToTargets(athleteId);
            if (result.success) {
                toast({
                    title: "Added to Targets",
                    description: "Athlete has been added to your contact list.",
                    variant: "default",
                });
            } else {
                toast({
                    title: "Action Failed",
                    description: result.message || result.error,
                    variant: "destructive"
                });
            }
        } catch (error) {
            toast({
                title: "Error",
                description: "Something went wrong.",
                variant: "destructive"
            });
        }
    };

    const handleRowClick = (e: React.MouseEvent, athlete: AthleteResult) => {
        if ((e.target as HTMLElement).closest("a") || (e.target as HTMLElement).closest("button")) {
            return;
        }
        if (onSelect) {
            onSelect(athlete);
        } else {
            router.push(`/athlete/${athlete.username}`);
        }
    };

    return (
        <div className="w-full bg-slate-900 border border-slate-800 rounded-xl overflow-hidden animation-in fade-in duration-500">
            <div className="overflow-x-auto">
                <table className="w-full text-left text-sm">
                    <thead>
                        <tr className="border-b border-slate-800 bg-slate-950/50">
                            <th className="px-6 py-4 font-medium text-slate-400">Athlete / Market</th>
                            <th className="px-6 py-4 font-medium text-slate-400 text-right">Score</th>
                            <th className="px-6 py-4 font-medium text-slate-400 text-right">Est. Value</th>
                            <th className="px-6 py-4 font-medium text-slate-400 text-right">Biometrics</th>
                            <th className="px-6 py-4 font-medium text-slate-400 text-right">Contract</th>
                            <th className="px-6 py-4 font-medium text-slate-400 text-right">Trend (7d)</th>
                            <th className="px-6 py-4 font-medium text-slate-400"></th>
                        </tr>
                    </thead>
                    <tbody>
                        {athletes.map((athlete) => {
                            const score = Math.round(athlete.metrics?.total_score || 0);
                            const isHighValue = (athlete.marketValue?.current || 0) > 500000;
                            const isSigned = athlete.contract?.status === "signed";
                            const profileUrl = `/athlete/${athlete.username}`;

                            return (
                                <tr
                                    key={athlete.id}
                                    onClick={(e) => handleRowClick(e, athlete)}
                                    className="border-b border-slate-800/50 hover:bg-slate-800/30 transition-colors group cursor-pointer"
                                >
                                    {/* Athlete Identity */}
                                    <td className="px-6 py-4">
                                        <div className="flex items-center gap-3">
                                            <div className="relative">
                                                <Avatar className="h-10 w-10 border border-slate-700">
                                                    <AvatarImage src={athlete.avatar_url || ""} />
                                                    <AvatarFallback className="bg-slate-800 text-slate-400">
                                                        {athlete.full_name.substring(0, 2).toUpperCase()}
                                                    </AvatarFallback>
                                                </Avatar>
                                                {/* Subscription Badge */}
                                                <div className={cn(
                                                    "absolute -bottom-1 -right-1 w-4 h-4 rounded-full border border-slate-900 flex items-center justify-center text-[8px] font-bold",
                                                    athlete.subscriptionPlan === "Elite" ? "bg-purple-500 text-white" :
                                                        athlete.subscriptionPlan === "Pro" ? "bg-blue-500 text-white" :
                                                            "bg-slate-500 text-white"
                                                )}>
                                                    {athlete.subscriptionPlan ? athlete.subscriptionPlan[0] : 'B'}
                                                </div>
                                            </div>

                                            <div>
                                                <div className="font-bold text-white flex items-center gap-2">
                                                    {athlete.full_name}
                                                    {['Elite', 'Pro'].includes(athlete.subscriptionPlan || '') && <BadgeCheck className="w-3.5 h-3.5 text-blue-400" />}
                                                </div>
                                                <div className="text-slate-500 text-xs mt-0.5 font-mono uppercase tracking-wide flex items-center gap-2">
                                                    <span>{athlete.sport}</span>
                                                    <span className="text-slate-700">•</span>
                                                    <span>{athlete.location}</span>
                                                </div>
                                            </div>
                                        </div>
                                    </td>

                                    {/* Score */}
                                    <td className="px-6 py-4 text-right">
                                        <div className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-md bg-slate-800 border border-slate-700">
                                            <Activity className={cn("w-3.5 h-3.5",
                                                score >= 90 ? "text-purple-400" :
                                                    score >= 80 ? "text-emerald-400" :
                                                        "text-blue-400"
                                            )} />
                                            <span className="font-mono font-bold text-white">{score}</span>
                                        </div>
                                    </td>

                                    {/* Market Value - Gated-ish style */}
                                    <td className="px-6 py-4 text-right">
                                        <div className="font-mono font-medium text-slate-300">
                                            ${(athlete.marketValue?.current || 0).toLocaleString()}
                                        </div>
                                    </td>

                                    {/* Biometrics - Highlight Key Stat */}
                                    <td className="px-6 py-4 text-right">
                                        {athlete.biometrics ? (
                                            <div className="flex flex-col items-end">
                                                <span className="text-xs font-bold text-slate-400 uppercase tracking-wider">{athlete.biometrics.label}</span>
                                                <div className="flex items-center gap-2">
                                                    <span className="font-mono text-white">{athlete.biometrics.value}</span>
                                                    <span className={cn(
                                                        "text-[10px] px-1.5 py-0.5 rounded font-bold",
                                                        athlete.biometrics.percentile > 90 ? "bg-purple-500/20 text-purple-400" : "bg-emerald-500/20 text-emerald-400"
                                                    )}>
                                                        {Math.round(athlete.biometrics.percentile)}th
                                                    </span>
                                                </div>
                                            </div>
                                        ) : (
                                            <span className="text-slate-600 text-xs">-</span>
                                        )}
                                    </td>

                                    {/* Contract Status */}
                                    <td className="px-6 py-4 text-right">
                                        <span className={cn(
                                            "text-xs px-2 py-1 rounded border font-medium",
                                            isSigned
                                                ? "bg-slate-800 border-slate-700 text-slate-400"
                                                : "bg-emerald-500/10 border-emerald-500/20 text-emerald-400 animate-pulse"
                                        )}>
                                            {isSigned ? "Signed" : "Free Agent"}
                                        </span>
                                    </td>

                                    {/* Trend - Sparkline Simulation */}
                                    <td className="px-6 py-4 text-right">
                                        <div className={cn("flex items-center justify-end gap-1 font-mono text-xs font-bold",
                                            (athlete.marketValue?.trend || 0) >= 0 ? "text-emerald-400" : "text-rose-400"
                                        )}>
                                            {(athlete.marketValue?.trend || 0) >= 0 ? <TrendingUp className="w-3 h-3" /> : <TrendingUp className="w-3 h-3 rotate-180" />}
                                            {Math.abs(athlete.marketValue?.trend || 0).toFixed(1)}%
                                        </div>
                                    </td>

                                    {/* Actions */}
                                    <td className="px-6 py-4">
                                        <div className="flex justify-end opacity-0 group-hover:opacity-100 transition-opacity">
                                            <button
                                                onClick={(e) => handleScout(e, athlete.id)}
                                                className="px-3 py-1.5 bg-blue-600 hover:bg-blue-500 text-white text-xs font-bold rounded-lg shadow-lg shadow-blue-500/20 transition-all flex items-center gap-1.5"
                                            >
                                                Contact
                                                <Plus className="w-3 h-3" />
                                            </button>
                                        </div>
                                    </td>
                                </tr>
                            );
                        })}
                    </tbody>
                </table>
            </div>
        </div>
    );
}
