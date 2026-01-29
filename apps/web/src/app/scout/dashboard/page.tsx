"use client";

import Link from "next/link";
import {
    Users,
    Search,
    ArrowRight,
    Activity,
    Star,
    TrendingUp,
    Shield,
    Zap,
    Globe,
    Bell
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { MarketTicker } from "@/features/scout/components/dashboard/market-ticker";
import { AIInsights } from "@/features/scout/components/dashboard/ai-insights";
import { cn } from "@/lib/utils";

// Mock Grid Items
const BentoCard = ({
    children,
    className,
    href,
    title,
    icon: Icon,
    gradient = "from-slate-800 to-slate-900",
    delay = 0
}: {
    children: React.ReactNode;
    className?: string;
    href?: string;
    title?: string;
    icon?: any;
    gradient?: string;
    delay?: number;
}) => {
    const Content = (
        <div className={cn(
            "relative h-full overflow-hidden rounded-3xl border border-white/10 bg-slate-950/50 backdrop-blur-xl transition-all duration-500 hover:border-white/20 group",
            className
        )} style={{ animationDelay: `${delay}ms` }}>

            {/* Background Gradient */}
            <div className={cn("absolute inset-0 opacity-20 bg-gradient-to-br transition-opacity duration-500 group-hover:opacity-30", gradient)} />

            {/* Hover Glow */}
            <div className="absolute -inset-1 bg-gradient-to-r from-transparent via-white/5 to-transparent -translate-x-full group-hover:translate-x-full transition-transform duration-1000 ease-in-out" />

            <div className="relative h-full p-6 flex flex-col z-10">
                {title && (
                    <div className="flex items-center justify-between mb-4">
                        <h3 className="text-lg font-bold text-white flex items-center gap-2">
                            {Icon && <Icon className="w-5 h-5 text-slate-400 group-hover:text-white transition-colors" />}
                            {title}
                        </h3>
                        {href && <ArrowRight className="w-5 h-5 text-slate-500 -rotate-45 group-hover:rotate-0 group-hover:text-cyan-400 transition-all duration-300" />}
                    </div>
                )}
                {children}
            </div>
        </div>
    );

    return href ? (
        <Link href={href} className={cn("block h-full animate-in fade-in zoom-in-95 duration-500 fill-mode-backwards")}>
            {Content}
        </Link>
    ) : (
        <div className={cn("h-full animate-in fade-in zoom-in-95 duration-500 fill-mode-backwards")} style={{ animationDelay: `${delay}ms` }}>
            {Content}
        </div>
    );
};

export default function ScoutDashboardPage() {
    return (
        <div className="min-h-screen bg-slate-950 text-slate-200">
            {/* Header Area */}
            <div className="relative z-10 border-b border-white/5 bg-black/20 backdrop-blur-md pt-8 pb-0">
                <div className="px-8 mb-8 flex items-end justify-between">
                    <div>
                        <div className="text-xs font-mono text-cyan-500 mb-2 flex items-center gap-2">
                            <span className="relative flex h-2 w-2">
                                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-cyan-400 opacity-75"></span>
                                <span className="relative inline-flex rounded-full h-2 w-2 bg-cyan-500"></span>
                            </span>
                            SYSTEM ONLINE // WELCOME BACK, COMMANDER
                        </div>
                        <h1 className="text-5xl font-black text-white tracking-tight">
                            Scout<span className="text-transparent bg-clip-text bg-gradient-to-r from-cyan-400 to-blue-600">Pro</span>
                        </h1>
                    </div>

                    <div className="flex items-center gap-4">
                        <div className="text-right hidden md:block">
                            <div className="text-xs text-slate-500 font-mono uppercase">Global Database</div>
                            <div className="text-xl font-bold text-white tabular-nums">142,857 <span className="text-emerald-500 text-sm font-normal">+124 today</span></div>
                        </div>
                        <Button variant="outline" className="border-white/10 hover:bg-white/5 hover:text-white bg-black/40 backdrop-blur-md">
                            <Bell className="w-4 h-4 mr-2" />
                            Alerts (3)
                        </Button>
                    </div>
                </div>

                {/* Ticker */}
                <MarketTicker />
            </div>

            {/* Main Content Grid */}
            <div className="p-6 max-w-[1600px] mx-auto">
                <div className="grid grid-cols-1 md:grid-cols-4 lg:grid-cols-6 gap-6 grid-rows-[auto_auto_auto]">

                    {/* 1. TALENT DISCOVERY (Large, Promote) - Spans 4 cols */}
                    <div className="md:col-span-4 lg:col-span-4 row-span-2 h-[400px]">
                        <BentoCard
                            href="/scout/dashboard/talent"
                            className="bg-[url('/world-map-dots.svg')] bg-cover bg-center items-center justify-center relative group" // Placeholder BG
                            gradient="from-blue-900/40 to-cyan-900/40"
                            title="Talent Discovery"
                            icon={Globe}
                        >
                            <div className="absolute inset-0 bg-blue-500/5 mix-blend-overlay" />
                            <div className="flex-1 flex flex-col justify-center max-w-lg">
                                <h2 className="text-4xl font-black text-white mb-4 leading-tight">
                                    Find the next <br />
                                    <span className="text-transparent bg-clip-text bg-gradient-to-r from-cyan-400 via-blue-400 to-purple-400 animate-gradient">Generational Talent</span>
                                </h2>
                                <p className="text-slate-400 text-lg mb-8 max-w-sm">
                                    Advanced filtering, biometric verification, and AI-predicted career trajectories.
                                </p>

                                <div className="bg-black/40 backdrop-blur-md border border-white/10 rounded-full p-2 pl-6 flex items-center justify-between group-hover:border-cyan-500/50 transition-colors w-full shadow-2xl">
                                    <span className="text-slate-500">Search by Name, Region, or Stats...</span>
                                    <div className="bg-cyan-500 text-black rounded-full p-2.5 shadow-[0_0_20px_rgba(6,182,212,0.5)] group-hover:scale-105 transition-transform">
                                        <Search className="w-5 h-5" />
                                    </div>
                                </div>
                            </div>
                        </BentoCard>
                    </div>

                    {/* 2. AI INSIGHTS (Vertical) - Spans 2 cols, 2 rows */}
                    <div className="md:col-span-2 lg:col-span-2 row-span-2">
                        <BentoCard
                            gradient="from-purple-900/20 to-pink-900/10"
                            delay={100}
                        >
                            <AIInsights />
                        </BentoCard>
                    </div>

                    {/* 3. ROSTER / PORTFOLIO - Spans 2 cols */}
                    <div className="md:col-span-2 lg:col-span-2 h-[200px]">
                        <BentoCard
                            href="/scout/dashboard/portfolio"
                            title="Active Roster"
                            icon={Users}
                            gradient="from-emerald-900/20 to-teal-900/10"
                            delay={200}
                        >
                            <div className="flex items-end gap-2 mt-4">
                                <span className="text-4xl font-black text-white">12</span>
                                <span className="text-sm text-slate-500 mb-2">Athletes Signed</span>
                            </div>
                            <div className="w-full bg-emerald-950/30 h-2 rounded-full mt-4 overflow-hidden">
                                <div className="bg-emerald-500 h-full w-[65%] rounded-full shadow-[0_0_10px_rgba(16,185,129,0.5)]" />
                            </div>
                            <p className="text-xs text-emerald-400 mt-2 font-mono flex items-center gap-1">
                                <Zap className="w-3 h-3" />
                                3 Performance Bonuses Met
                            </p>
                        </BentoCard>
                    </div>

                    {/* 4. KEY METRICS - Spans 2 cols */}
                    <div className="md:col-span-2 lg:col-span-2 h-[200px]">
                        <BentoCard
                            title="Market Watch"
                            icon={TrendingUp}
                            gradient="from-amber-900/20 to-orange-900/10"
                            delay={300}
                        >
                            <div className="flex items-end gap-2 mt-4">
                                <span className="text-4xl font-black text-white">$42.5M</span>
                                <span className="text-sm text-slate-500 mb-2">Total Valuation</span>
                            </div>
                            <div className="mt-4 flex gap-1 items-end h-[40px] w-full opacity-50">
                                {[40, 65, 50, 80, 55, 90, 70, 95].map((h, i) => (
                                    <div key={i} className="flex-1 bg-amber-500 rounded-t-sm" style={{ height: `${h}%` }} />
                                ))}
                            </div>
                        </BentoCard>
                    </div>

                    {/* 5. WATCHLIST MINI - Spans 1 col */}
                    <div className="md:col-span-1 lg:col-span-1 h-[200px]">
                        <BentoCard
                            title="Watchlist"
                            icon={Star}
                            gradient="from-slate-800 to-slate-900"
                            delay={400}
                        >
                            <div className="space-y-4 mt-2">
                                <div className="flex items-center justify-between">
                                    <span className="font-bold text-white">L. Yamal</span>
                                    <span className="text-[10px] bg-red-500/20 text-red-400 px-1.5 py-0.5 rounded font-bold uppercase">Hot</span>
                                </div>
                                <div className="flex items-center justify-between">
                                    <span className="font-bold text-slate-400">O. Piastri</span>
                                    <span className="text-[10px] bg-blue-500/20 text-blue-400 px-1.5 py-0.5 rounded font-bold uppercase">Cool</span>
                                </div>
                            </div>
                        </BentoCard>
                    </div>

                    {/* 6. COMMS RELAY - Spans 1 col */}
                    <div className="md:col-span-1 lg:col-span-1 h-[200px]">
                        <BentoCard
                            href="/scout/dashboard/messages"
                            title="Comms"
                            icon={Bell}
                            gradient="from-cyan-900/20 to-blue-900/10"
                            delay={450}
                        >
                            <div className="text-3xl font-black text-white mt-4">3</div>
                            <div className="text-xs text-cyan-400 font-bold uppercase tracking-wider mb-2">Unread Messages</div>
                            <div className="flex -space-x-2">
                                {[1, 2, 3].map(i => (
                                    <div key={i} className="w-6 h-6 rounded-full bg-slate-800 border-2 border-slate-950" />
                                ))}
                            </div>
                        </BentoCard>
                    </div>

                </div>
            </div>
        </div>
    );
}

// Add these keyframes to your global CSS or config if not present
// @keyframes ticker {
//   0% { transform: translateX(0); }
//   100% { transform: translateX(-50%); }
// }
// .animate-ticker { animation: ticker 20s linear infinite; }
