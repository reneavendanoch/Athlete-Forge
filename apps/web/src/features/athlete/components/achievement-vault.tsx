"use client";

import {
    Trophy, Award, Calendar, ChevronLeft, ChevronRight, Medal,
    FileText, Star, Crown, MapPin, Handshake, Newspaper,
    MonitorPlay, Activity, Stethoscope, GraduationCap, Shirt,
    Flame, Dumbbell, Shield, Pencil, Trash2 // Added Trash2
} from "lucide-react";
import { useState } from "react";
import { cn } from "@/lib/utils";


import { Achievement, INITIAL_ACHIEVEMENTS, CompetitionLevel } from "@/features/athlete/data/achievement-data";

export const getLevelColor = (level: CompetitionLevel) => {
    switch (level) {
        case 'olympic': return "bg-blue-500/10 text-blue-600 border-blue-500/20";
        case 'world_record': return "bg-purple-500/10 text-purple-600 border-purple-500/20";
        case 'pro_league': return "bg-indigo-500/10 text-indigo-600 border-indigo-500/20";
        case 'international': return "bg-pink-500/10 text-pink-600 border-pink-500/20";
        case 'national': return "bg-orange-500/10 text-orange-600 border-orange-500/20";
        case 'career_defining': return "bg-zinc-800 text-zinc-100 border-zinc-700";
        case 'milestone': return "bg-emerald-500/10 text-emerald-600 border-emerald-500/20";
        case 'personal_best': return "bg-cyan-500/10 text-cyan-600 border-cyan-500/20";
        case 'viral': return "bg-rose-500/10 text-rose-600 border-rose-500/20";
        case 'state':
        case 'interstate':
        case 'provincial': return "bg-amber-500/10 text-amber-600 border-amber-500/20";
        case 'regional': return "bg-teal-500/10 text-teal-600 border-teal-500/20";
        case 'community': return "bg-green-500/10 text-green-600 border-green-500/20";
        default: return "bg-slate-100 text-slate-600 border-slate-200";
    }
}

interface AchievementVaultProps {
    achievements?: Achievement[];
    editable?: boolean;
    onAdd?: () => void;
    onEdit?: (id: string) => void;
    onDelete?: (id: string) => void;
}

export function AchievementVault({
    achievements = INITIAL_ACHIEVEMENTS,
    editable = false,
    onAdd,
    onEdit,
    onDelete
}: AchievementVaultProps) {
    const [year, setYear] = useState(2024);
    const [view, setView] = useState<'highlights' | 'career' | 'all'>('all');

    const filteredItems = achievements.filter(item => {
        if (item.year !== year) return false;
        if (view === 'all') return true;
        if (view === 'highlights') return ['medal', 'trophy', 'viral', 'match_result', 'training_pr'].includes(item.type);
        if (view === 'career') return ['contract', 'team_history', 'education', 'injury', 'press'].includes(item.type);
        return true;
    });

    const totalPoints = achievements.filter(i => i.year === year).reduce((acc, curr) => acc + (curr.points || 0), 0);
    const hasItems = filteredItems.length > 0;

    return (
        <div className="bg-card border rounded-2xl p-6 group overflow-hidden h-full">
            {/* Header */}
            <div className="flex flex-col md:flex-row items-start md:items-center justify-between mb-6 gap-4">
                <div className="flex items-center gap-2">
                    <div className="bg-yellow-500/10 p-2 rounded-lg">
                        <Trophy className="w-5 h-5 text-yellow-500" />
                    </div>
                    <div>
                        <h3 className="font-bold text-lg leading-tight">Achievement Vault</h3>
                        <p className="text-xs text-muted-foreground">Official Ranking & History</p>
                    </div>
                </div>

                {/* Controls */}
                <div className="flex items-center gap-3 self-end md:self-auto">
                    {editable && (
                        <button
                            onClick={onAdd}
                            className="flex items-center gap-2 bg-primary text-primary-foreground px-3 py-1.5 rounded-lg text-xs font-bold hover:bg-primary/90 transition-colors shadow-sm"
                        >
                            <div className="w-4 h-4 rounded-full bg-white/20 flex items-center justify-center">
                                <span className="text-[10px]">+</span>
                            </div>
                            ADD NEW
                        </button>
                    )}

                    <div className="flex items-center gap-2 bg-muted/50 p-1 rounded-xl">
                        <button
                            onClick={() => setYear(y => y - 1)}
                            className="p-1 hover:bg-background rounded-lg transition-colors"
                        >
                            <ChevronLeft className="w-4 h-4" />
                        </button>
                        <span className="font-bold font-mono px-2 min-w-[3rem] text-center">{year}</span>
                        <button
                            onClick={() => setYear(y => y + 1)}
                            className="p-1 hover:bg-background rounded-lg transition-colors"
                        >
                            <ChevronRight className="w-4 h-4" />
                        </button>
                    </div>
                </div>
            </div>

            {/* Stats Summary Panel */}
            <div className="grid grid-cols-3 gap-2 mb-6 bg-muted/30 p-3 rounded-xl border border-muted/50">
                <div className="text-center border-r border-muted">
                    <div className="text-[10px] text-muted-foreground uppercase tracking-wider font-bold">Points</div>
                    <div className="font-black text-lg text-primary">{totalPoints}</div>
                </div>
                <div className="text-center border-r border-muted">
                    <div className="text-[10px] text-muted-foreground uppercase tracking-wider font-bold">Medals</div>
                    <div className="font-black text-lg">{achievements.filter(i => i.year === year && i.type === 'medal').length}</div>
                </div>
                <div className="text-center">
                    <div className="text-[10px] text-muted-foreground uppercase tracking-wider font-bold">Events</div>
                    <div className="font-black text-lg">{achievements.filter(i => i.year === year && i.type !== 'medal').length}</div>
                </div>
            </div>

            {/* View Tabs */}
            <div className="flex gap-4 border-b mb-6 overflow-x-auto hide-scrollbar">
                <button
                    onClick={() => setView('all')}
                    className={cn(
                        "pb-2 text-sm font-bold border-b-2 transition-colors flex items-center gap-2 whitespace-nowrap",
                        view === 'all' ? "border-primary text-primary" : "border-transparent text-muted-foreground hover:text-foreground"
                    )}
                >
                    <Crown className="w-4 h-4" />
                    All
                </button>
                <button
                    onClick={() => setView('highlights')}
                    className={cn(
                        "pb-2 text-sm font-bold border-b-2 transition-colors flex items-center gap-2 whitespace-nowrap",
                        view === 'highlights' ? "border-primary text-primary" : "border-transparent text-muted-foreground hover:text-foreground"
                    )}
                >
                    <Medal className="w-4 h-4" />
                    Highlights & PRs
                </button>
                <button
                    onClick={() => setView('career')}
                    className={cn(
                        "pb-2 text-sm font-bold border-b-2 transition-colors flex items-center gap-2 whitespace-nowrap",
                        view === 'career' ? "border-primary text-primary" : "border-transparent text-muted-foreground hover:text-foreground"
                    )}
                >
                    <FileText className="w-4 h-4" />
                    Career & Contracts
                </button>
            </div>

            {/* Content Swiper */}
            <div className="relative min-h-[160px]">
                {!hasItems ? (
                    <div className="absolute inset-0 flex flex-col items-center justify-center text-muted-foreground opacity-50">
                        <Calendar className="w-8 h-8 mb-2" />
                        <p className="text-sm font-medium">No records for {year}</p>
                    </div>
                ) : (

                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
                        {filteredItems.map((item) => {
                            // Determine Icon based on Type
                            let Icon = Trophy;
                            if (item.type === 'contract') Icon = Handshake;
                            else if (item.type === 'press') Icon = Newspaper;
                            else if (item.type === 'team_history') Icon = Shirt;
                            else if (item.type === 'training_pr') Icon = Dumbbell;
                            else if (item.type === 'injury') Icon = Stethoscope;
                            else if (item.type === 'education') Icon = GraduationCap;
                            else if (item.type === 'match_result') Icon = Flame;
                            else if (item.type === 'equipment') Icon = Shield;

                            return (
                                <div key={item.id} className="bg-background border rounded-xl p-4 hover:shadow-md transition-shadow relative overflow-hidden group/card shadow-sm flex flex-col h-full">
                                    {/* Action Buttons */}
                                    {editable && (
                                        <div className="absolute top-2 right-2 z-20 flex gap-1 opacity-0 group-hover/card:opacity-100 transition-opacity">
                                            <button
                                                onClick={(e) => {
                                                    e.stopPropagation();
                                                    onEdit?.(item.id);
                                                }}
                                                className="w-6 h-6 bg-blue-100 text-blue-600 rounded-lg flex items-center justify-center hover:bg-blue-200 transition-colors shadow-sm"
                                                title="Edit Details"
                                            >
                                                <Pencil className="w-3 h-3" />
                                            </button>
                                            <button
                                                onClick={(e) => {
                                                    e.stopPropagation();
                                                    onDelete?.(item.id);
                                                }}
                                                className="w-6 h-6 bg-red-100 text-red-600 rounded-lg flex items-center justify-center hover:bg-red-200 transition-colors shadow-sm"
                                                title="Delete Achievement"
                                            >
                                                <Trash2 className="w-3 h-3" />
                                            </button>
                                        </div>
                                    )}

                                    {/* Level Badge */}
                                    <div className={cn(
                                        "absolute top-0 right-0 text-[10px] font-bold px-2 py-0.5 rounded-bl-lg border-b border-l shadow-sm z-10 uppercase tracking-tight",
                                        getLevelColor(item.level),
                                        editable && "right-auto left-0 rounded-bl-none rounded-br-lg border-l-0 border-r"
                                    )}>
                                        {item.level.replace('_', ' ')}
                                    </div>

                                    {/* Header / Type Icon */}
                                    <div className="flex justify-between items-start mb-3 mt-4">
                                        <div className="flex flex-col">
                                            <span className="text-xs font-bold text-muted-foreground uppercase">{item.month}</span>
                                            {item.organization && (
                                                <span className="text-[10px] font-bold text-primary truncate max-w-[100px]">{item.organization}</span>
                                            )}
                                        </div>
                                        <div className={cn(
                                            "w-10 h-10 rounded-xl flex items-center justify-center font-bold text-xs border shadow-sm",
                                            item.type === 'contract' ? "bg-emerald-50 text-emerald-600 border-emerald-100" :
                                                item.type === 'injury' ? "bg-red-50 text-red-600 border-red-100" :
                                                    item.type === 'press' ? "bg-purple-50 text-purple-600 border-purple-100" :
                                                        item.rank === 1 ? "bg-yellow-100 text-yellow-700 border-yellow-200" :
                                                            "bg-slate-50 text-slate-600 border-slate-100"
                                        )}>
                                            <Icon className="w-5 h-5" />
                                        </div>
                                    </div>

                                    {/* Main Content */}
                                    <div className="space-y-1 mb-3 flex-1">
                                        <h4 className="font-bold text-sm leading-tight line-clamp-2" title={item.title}>{item.title}</h4>
                                        <p className="text-xs text-muted-foreground line-clamp-1">{item.event}</p>
                                        {item.description && (
                                            <p className="text-[10px] text-muted-foreground line-clamp-2 mt-1 italic leading-relaxed">"{item.description}"</p>
                                        )}
                                    </div>

                                    {/* Footer / Stats */}
                                    <div className="mt-auto pt-3 border-t border-dashed flex items-center justify-between gap-2">
                                        {item.stats ? (
                                            <div className="flex gap-2 overflow-x-auto hide-scrollbar">
                                                {Object.entries(item.stats).slice(0, 2).map(([key, val]) => (
                                                    <div key={key} className="bg-muted/40 px-1.5 py-0.5 rounded text-[9px] font-mono whitespace-nowrap">
                                                        <span className="text-muted-foreground mr-1">{key}:</span>
                                                        <span className="font-bold">{val}</span>
                                                    </div>
                                                ))}
                                            </div>
                                        ) : (
                                            <div className="text-[10px] text-muted-foreground flex items-center gap-1">
                                                <MapPin className="w-3 h-3" />
                                                {item.location || 'Unknown Location'}
                                            </div>
                                        )}

                                        {((item.type === 'medal' || item.type === 'trophy' || item.type === 'match_result') && item.points) && (
                                            <div className="flex items-center gap-1 text-[10px] font-black text-primary bg-primary/5 px-1.5 py-0.5 rounded ml-auto">
                                                +{item.points}
                                            </div>
                                        )}
                                    </div>
                                </div>
                            );
                        })}
                    </div>
                )}
            </div>
        </div>
    );
}

// Icon helper
function Check({ className }: { className?: string }) {
    return (
        <svg
            xmlns="http://www.w3.org/2000/svg"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="3"
            strokeLinecap="round"
            strokeLinejoin="round"
            className={className}
        >
            <polyline points="20 6 9 17 4 12" />
        </svg>
    )
}
