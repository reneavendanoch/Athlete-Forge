"use client";

import { cn } from "@/lib/utils";
import { ArrowUpRight, Plus, LucideIcon } from "lucide-react";
import Link from "next/link";

interface KPICardProps {
    title: string;
    value: string | number;
    subValue?: string;
    icon: LucideIcon;
    trend?: string;
    trendUp?: boolean;
    href?: string;
    onAction?: (e: React.MouseEvent) => void;
    actionLabel?: string;
    className?: string;
    variant?: 'default' | 'primary' | 'secondary' | 'accent';
}

export function KPICard({
    title,
    value,
    subValue,
    icon: Icon,
    trend,
    trendUp,
    href,
    onAction,
    actionLabel = "Add",
    className,
    variant = 'default'
}: KPICardProps) {

    const variants = {
        default: "from-card to-card/50 border-border/50 hover:border-primary/50",
        primary: "from-blue-500/10 to-blue-600/5 border-blue-500/20 hover:border-blue-500/50",
        secondary: "from-emerald-500/10 to-emerald-600/5 border-emerald-500/20 hover:border-emerald-500/50",
        accent: "from-purple-500/10 to-purple-600/5 border-purple-500/20 hover:border-purple-500/50",
    };

    const iconColors = {
        default: "text-muted-foreground",
        primary: "text-blue-500",
        secondary: "text-emerald-500",
        accent: "text-purple-500",
    };

    const containerClasses = cn(
        "relative overflow-hidden rounded-3xl border bg-gradient-to-br transition-all duration-300 group hover:shadow-2xl hover:shadow-primary/5 hover:-translate-y-1 block h-full",
        variants[variant],
        className
    );

    return (
        <div className={containerClasses}>
            {href && (
                <Link href={href} className="absolute inset-0 z-10" />
            )}

            <div className="relative h-full flex flex-col justify-between p-6 pointer-events-none">
                <div className="flex justify-between items-start">
                    <div className={cn("p-2 rounded-xl bg-background/50 backdrop-blur-sm border border-white/5", iconColors[variant])}>
                        <Icon className="w-6 h-6" />
                    </div>
                    {onAction && (
                        <button
                            onClick={(e) => {
                                e.stopPropagation();
                                // e.preventDefault() not needed since it's not in a form or link anymore
                                onAction(e);
                            }}
                            className="pointer-events-auto p-2 hover:bg-background/80 rounded-full transition-colors text-muted-foreground hover:text-foreground z-20 group/btn relative"
                            title={actionLabel}
                        >
                            <Plus className="w-5 h-5 group-hover/btn:rotate-90 transition-transform" />
                        </button>
                    )}
                    {href && !onAction && (
                        <div className="p-2 opacity-0 group-hover:opacity-100 transition-opacity text-muted-foreground">
                            <ArrowUpRight className="w-5 h-5" />
                        </div>
                    )}
                </div>

                <div className="mt-4">
                    <h3 className="text-sm font-medium text-muted-foreground uppercase tracking-wider mb-1">{title}</h3>
                    <div className="flex items-baseline gap-2">
                        <span className="text-3xl font-black tracking-tight">{value}</span>
                        {subValue && <span className="text-sm font-bold text-muted-foreground/80">{subValue}</span>}
                    </div>
                    {trend && (
                        <div className={cn("flex items-center gap-1 text-xs font-bold mt-2", trendUp ? "text-emerald-500" : "text-red-500")}>
                            {trendUp ? "↑" : "↓"} {trend}
                            <span className="text-muted-foreground font-normal ml-1">vs last month</span>
                        </div>
                    )}
                </div>
            </div>

            {/* Glossy overlay effect */}
            <div className="absolute inset-0 bg-gradient-to-br from-white/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity pointer-events-none border border-white/10 rounded-3xl" />
        </div>
    );
}
