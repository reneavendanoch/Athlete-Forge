"use client";

import { MainNav } from "@/components/layout/main-nav";
import { SiteFooter } from "@/components/layout/footer";
import Link from "next/link";
import { ArrowRight, Search, Zap, Globe, TrendingUp, ShieldCheck, Lock, ChevronRight, X } from "lucide-react";
import { useState } from "react";

export default function ScoutsPage() {
    const [isFeedOpen, setIsFeedOpen] = useState(false);
    return (
        <div className="min-h-screen bg-[#0a0a0a] text-white overflow-hidden font-sans selection:bg-indigo-500/30">
            {/* Modal Overlay */}
            {isFeedOpen && (
                <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-sm animate-in fade-in duration-200">
                    <div className="bg-[#0f0f0f] w-full max-w-5xl h-[80vh] rounded-2xl border border-white/10 shadow-2xl flex flex-col overflow-hidden animate-in zoom-in-50 duration-200">
                        {/* Modal Header */}
                        <div className="p-6 border-b border-white/10 flex justify-between items-center bg-[#111]">
                            <div>
                                <h3 className="text-xl font-bold flex items-center gap-2 text-white">
                                    <Globe className="w-5 h-5 text-indigo-500" />
                                    Global Transfer Wire
                                </h3>
                                <p className="text-sm text-zinc-500 font-mono">LIVE FEED: 16,402 TRANSACTIONS TODAY</p>
                            </div>
                            <button
                                onClick={() => setIsFeedOpen(false)}
                                className="p-2 hover:bg-white/10 rounded-full transition-colors"
                            >
                                <X className="w-6 h-6 text-zinc-400" />
                            </button>
                        </div>

                        {/* Modal Content - Expanded Table */}
                        <div className="flex-1 overflow-y-auto custom-scrollbar p-0">
                            <table className="w-full text-left text-sm font-mono">
                                <thead className="bg-[#111] text-zinc-500 text-[10px] uppercase sticky top-0 z-10">
                                    <tr>
                                        <th className="p-4 border-b border-white/5">Time</th>
                                        <th className="p-4 border-b border-white/5">Athlete</th>
                                        <th className="p-4 border-b border-white/5">Type</th>
                                        <th className="p-4 border-b border-white/5">From</th>
                                        <th className="p-4 border-b border-white/5">To</th>
                                        <th className="p-4 border-b border-white/5">Fee / Value</th>
                                        <th className="p-4 border-b border-white/5">Source</th>
                                    </tr>
                                </thead>
                                <tbody className="divide-y divide-white/5 bg-[#0a0a0a]">
                                    {/* Generating more mock data for the full view */}
                                    {Array.from({ length: 50 }).map((_, i) => {
                                        const tx = [
                                            { time: "2m ago", name: "Jobe Bellingham", age: 18, type: "Transfer", from: "Sunderland", to: "Dortmund", fee: "€25.0M", source: "Auth" },
                                            { time: "5m ago", name: "Gabriel Mec", age: 16, type: "Contract", from: "Grêmio", to: "Grêmio", fee: "Renewal (2027)", source: "Official" },
                                            { time: "12m ago", name: "Francesco Camarda", age: 16, type: "Loan", from: "AC Milan", to: "Monza", fee: "No Fee", source: "Verified" },
                                            { time: "18m ago", name: "Archie Gray", age: 18, type: "Transfer", from: "Leeds", to: "Tottenham", fee: "€45.0M", source: "Auth" },
                                            { time: "24m ago", name: "Lennon Miller", age: 17, type: "Interest", from: "Motherwell", to: "Celtic", fee: "Est. €4M", source: "Rumor" },
                                            { time: "32m ago", name: "Assan Ouédraogo", age: 18, type: "Transfer", from: "Schalke 04", to: "RB Leipzig", fee: "€10.0M", source: "Auth" },
                                            { time: "45m ago", name: "Ethan Nwaneri", age: 17, type: "Promotion", from: "Arsenal U21", to: "Arsenal", fee: "First Team", source: "Official" },
                                            { time: "1h ago", name: "Chris Rigg", age: 17, type: "Scout Report", from: "Sunderland", to: "Man Utd", fee: "Target", source: "Internal" },
                                            { time: "1h 10m", name: "Desiré Doué", age: 19, type: "Transfer", from: "Rennes", to: "PSG", fee: "€50.0M", source: "Auth" },
                                            { time: "1h 45m", name: "Szekely R.", age: 15, type: "Academy", from: "Unknown", to: "Rapid Vienna", fee: "Free", source: "External" },
                                            { time: "2h ago", name: "Geovany Quenda", age: 17, type: "Release", from: "Sporting CP", to: "Market", fee: "€100M Clause", source: "Agent" },
                                            { time: "2h 30m", name: "M. Darvich", age: 17, type: "Loan", from: "Barcelona B", to: "Girona", fee: "Dev Loan", source: "Verified" },
                                            { time: "3h ago", name: "Lamine Yamal", age: 16, type: "Bonus", from: "Barcelona", to: "Barcelona", fee: "Perf. Met", source: "Official" },
                                            { time: "3h 15m", name: "Endrick", age: 17, type: "Arrival", from: "Palmeiras", to: "Real Madrid", fee: "Completed", source: "Official" },
                                            { time: "4h ago", name: "Warren Zaire-Emery", age: 18, type: "Contract", from: "PSG", to: "PSG", fee: "Extension", source: "Auth" },
                                        ][i % 15]; // Cycle through the mock data

                                        return (
                                            <tr key={i} className="hover:bg-white/5 transition-colors group text-zinc-300">
                                                <td className="p-4 text-zinc-500 whitespace-nowrap">{tx.time}</td>
                                                <td className="p-4 font-bold text-white flex flex-col">
                                                    <span>{tx.name}</span>
                                                    <span className="text-[10px] text-zinc-500 font-normal">{tx.age} yrs • Midfielder</span>
                                                </td>
                                                <td className="p-4">
                                                    <span className={`px-2 py-0.5 rounded text-[10px] border ${tx.type === 'Transfer' ? 'bg-emerald-500/10 text-emerald-400 border-emerald-500/20' :
                                                        tx.type === 'Scout Report' ? 'bg-indigo-500/10 text-indigo-400 border-indigo-500/20' :
                                                            'bg-zinc-800 text-zinc-400 border-zinc-700'
                                                        }`}>
                                                        {tx.type.toUpperCase()}
                                                    </span>
                                                </td>
                                                <td className="p-4 text-zinc-400">{tx.from}</td>
                                                <td className="p-4 text-white font-medium flex items-center gap-1">
                                                    {tx.to}
                                                    <ArrowRight className="w-3 h-3 text-zinc-600" />
                                                </td>
                                                <td className="p-4 text-white font-bold">{tx.fee}</td>
                                                <td className="p-4">
                                                    <div className="flex items-center gap-1 text-[10px] opacity-60">
                                                        {sourceIcon(tx.source)}
                                                        {tx.source}
                                                    </div>
                                                </td>
                                            </tr>
                                        )
                                    })}
                                </tbody>
                            </table>
                        </div>
                    </div>
                </div>
            )}

            <div className="fixed inset-0 bg-[url('https://images.unsplash.com/photo-1519750783826-e2420f4d687f?q=80&w=2000')] bg-cover bg-center opacity-10 pointer-events-none" />
            <div className="fixed inset-0 bg-gradient-to-b from-black/20 via-black/80 to-[#0a0a0a] pointer-events-none" />

            <div className="relative z-10">
                <MainNav className="border-b border-white/5 bg-black/50 backdrop-blur-md" theme="dark" />

                {/* Hero Section */}
                <div className="container mx-auto px-4 pt-32 pb-20">
                    <div className="max-w-5xl mx-auto text-center">
                        <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-indigo-500/10 text-indigo-400 text-xs font-mono border border-indigo-500/20 mb-8 animate-in fade-in slide-in-from-bottom-4 duration-500">
                            <span className="relative flex h-2 w-2">
                                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-indigo-400 opacity-75"></span>
                                <span className="relative inline-flex rounded-full h-2 w-2 bg-indigo-500"></span>
                            </span>
                            LIVE MARKET DATA: 140,000+ PROFILES INDEXED
                        </div>

                        <h1 className="text-6xl md:text-8xl font-black tracking-tighter mb-8 leading-[0.9] text-transparent bg-clip-text bg-gradient-to-b from-white to-white/40">
                            THE <span className="text-indigo-500">BLOOMBERG</span> <br />
                            FOR SPORTS AGENTS.
                        </h1>

                        <p className="text-xl md:text-2xl text-zinc-400 max-w-3xl mx-auto mb-12 font-light leading-relaxed">
                            Stop scouting with spreadsheets. Start trading talent with <span className="text-white font-medium">Wall Street-grade analytics</span>. Identify undervalued assets before the market catches up.
                        </p>

                        <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
                            <Link href="/login" className="w-full sm:w-auto px-8 py-4 bg-indigo-600 hover:bg-indigo-500 text-white font-bold rounded-lg text-lg transition-all flex items-center justify-center gap-3">
                                <Zap className="w-5 h-5 fill-current" />
                                Start Free Trial
                            </Link>
                            <Link href="/contact" className="w-full sm:w-auto px-8 py-4 bg-white/5 hover:bg-white/10 text-white font-bold rounded-lg text-lg transition-all border border-white/10 flex items-center justify-center gap-3">
                                Request Demo
                                <ChevronRight className="w-5 h-5" />
                            </Link>
                        </div>
                    </div>
                </div>

                {/* Ticker Tape */}
                <div className="border-y border-white/5 bg-black/40 backdrop-blur overflow-hidden py-3 mb-24">
                    <div className="flex animate-marquee whitespace-nowrap gap-12 text-sm font-mono text-zinc-500">
                        <span className="flex items-center gap-2"><TrendingUp className="w-4 h-4 text-emerald-500" /> <b className="text-white">L. YAMAL</b> $120M (+15%)</span>
                        <span className="flex items-center gap-2"><TrendingUp className="w-4 h-4 text-emerald-500" /> <b className="text-white">E. ENDRICK</b> $45M (+8%)</span>
                        <span className="flex items-center gap-2 decoration-red-500 line-through"><b className="text-white">J. FELIX</b> $30M (-5%)</span>
                        <span className="flex items-center gap-2"><TrendingUp className="w-4 h-4 text-emerald-500" /> <b className="text-white">A. GULER</b> $28M (+12%)</span>
                        <span className="flex items-center gap-2"><TrendingUp className="w-4 h-4 text-emerald-500" /> <b className="text-white">K. MAINOO</b> $35M (+22%)</span>
                        <span className="flex items-center gap-2"><TrendingUp className="w-4 h-4 text-emerald-500" /> <b className="text-white">L. YAMAL</b> $120M (+15%)</span>
                        <span className="flex items-center gap-2"><TrendingUp className="w-4 h-4 text-emerald-500" /> <b className="text-white">E. ENDRICK</b> $45M (+8%)</span>
                        <span className="flex items-center gap-2 decoration-red-500 line-through"><b className="text-white">J. FELIX</b> $30M (-5%)</span>
                        <span className="flex items-center gap-2"><TrendingUp className="w-4 h-4 text-emerald-500" /> <b className="text-white">A. GULER</b> $28M (+12%)</span>
                        <span className="flex items-center gap-2"><TrendingUp className="w-4 h-4 text-emerald-500" /> <b className="text-white">K. MAINOO</b> $35M (+22%)</span>
                    </div>
                </div>

                {/* Global Heatmap & Traction Section */}
                <div className="container mx-auto px-4 mb-32">
                    <div className="text-center mb-16">
                        <h2 className="text-3xl font-bold mb-4">Global Deal Flow</h2>
                        <p className="text-zinc-500">Real-time transaction activity monitored across 142 regions.</p>
                    </div>

                    <div className="grid lg:grid-cols-3 gap-8">
                        {/* Transaction Volume Chart */}
                        <div className="lg:col-span-1 bg-black/40 border border-white/10 p-6 rounded-2xl">
                            <div className="flex items-center justify-between mb-6">
                                <h3 className="font-bold text-white flex items-center gap-2">
                                    <TrendingUp className="w-4 h-4 text-indigo-500" />
                                    Transaction Volume
                                </h3>
                                <select className="bg-black border border-white/20 rounded text-xs px-2 py-1 text-zinc-400">
                                    <option>Last 30 Days</option>
                                    <option>YTD</option>
                                </select>
                            </div>
                            <div className="space-y-4">
                                <div className="flex items-end gap-2 h-48 px-2 pb-2 border-b border-white/5">
                                    {[30, 45, 35, 60, 55, 75, 80, 70, 90, 85, 95, 100].map((h, i) => (
                                        <div key={i} className="flex-1 bg-indigo-500/20 hover:bg-indigo-500 transition-all rounded-t relative group" style={{ height: `${h}%` }}>
                                            <div className="absolute -top-8 left-1/2 -translate-x-1/2 bg-white text-black text-[10px] px-2 py-1 rounded opacity-0 group-hover:opacity-100 transition-opacity">
                                                ${(h * 0.5).toFixed(1)}M
                                            </div>
                                        </div>
                                    ))}
                                </div>
                                <div className="flex justify-between text-xs text-zinc-600 font-mono">
                                    <span>JAN</span>
                                    <span>DEC</span>
                                </div>
                            </div>
                            <div className="mt-6 grid grid-cols-2 gap-4">
                                <div className="bg-white/5 p-3 rounded-lg">
                                    <div className="text-[10px] text-zinc-500 mb-1">TOTAL VOL (24H)</div>
                                    <div className="text-xl font-mono text-white">$14.2M</div>
                                </div>
                                <div className="bg-white/5 p-3 rounded-lg">
                                    <div className="text-[10px] text-zinc-500 mb-1">ACTIVE BIDS</div>
                                    <div className="text-xl font-mono text-emerald-400">842</div>
                                </div>
                            </div>
                        </div>

                        {/* Regional Heatmap (Visual) */}
                        <div className="lg:col-span-2 bg-[#050505] border border-white/10 rounded-2xl p-8 relative overflow-hidden group">
                            <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,_var(--tw-gradient-stops))] from-indigo-900/20 via-black to-black pointer-events-none" />

                            <div className="relative z-10 h-full flex flex-col">
                                <div className="flex justify-between items-start mb-8">
                                    <div>
                                        <h3 className="font-bold text-white mb-2">Market Liquidity Map</h3>
                                        <p className="text-sm text-zinc-500">High-frequency trading zones highlighted.</p>
                                    </div>
                                    <div className="flex gap-2">
                                        <span className="flex items-center gap-1 text-[10px] text-emerald-400 bg-emerald-500/10 px-2 py-1 rounded border border-emerald-500/20">
                                            <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 animate-pulse" />
                                            LATAM: HIGH ACTIVITY
                                        </span>
                                        <span className="flex items-center gap-1 text-[10px] text-orange-400 bg-orange-500/10 px-2 py-1 rounded border border-orange-500/20">
                                            EU: MARKET OPEN
                                        </span>
                                    </div>
                                </div>

                                {/* Abstract Dot Map */}
                                <div className="flex-1 grid grid-cols-12 grid-rows-6 gap-2 opacity-60">
                                    {Array.from({ length: 72 }).map((_, i) => {
                                        // Simulate "Hot Zones" (randomly roughly map-shaped or just clusters)
                                        const isHot = [15, 16, 17, 26, 27, 28, 29, 30, 40, 41, 52, 53, 54].includes(i);
                                        const color = isHot ? "bg-indigo-500 shadow-[0_0_10px_rgba(99,102,241,0.5)]" : "bg-white/5";
                                        const pulse = isHot ? "animate-pulse" : "";

                                        return (
                                            <div key={i} className={`rounded-full w-1.5 h-1.5 mx-auto my-auto ${color} ${pulse}`} />
                                        )
                                    })}
                                </div>

                                {/* Floating Stats */}
                                <div className="absolute bottom-6 right-6 text-right">
                                    <div className="text-xs text-zinc-500 mb-1">TOP REGION (YTD)</div>
                                    <div className="text-2xl font-black text-white">BRAZIL</div>
                                    <div className="text-sm text-emerald-400 font-mono">+18% vs 2024</div>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>

                {/* Trending Assets Table */}
                <div className="container mx-auto px-4 mb-32">
                    <div className="border border-white/10 rounded-2xl bg-black/40 overflow-hidden">
                        <div className="p-6 border-b border-white/5 flex flex-col md:flex-row justify-between items-center gap-4">
                            <div>
                                <h3 className="text-xl font-bold flex items-center gap-2">
                                    <Zap className="w-5 h-5 text-yellow-500" />
                                    Market Movers
                                </h3>
                                <p className="text-sm text-zinc-500">Top 5 assets by validation velocity (24h)</p>
                            </div>
                            <div className="flex gap-2">
                                <button className="px-4 py-2 bg-white/5 text-xs font-bold rounded hover:bg-white/10 transition-colors">Forwards</button>
                                <button className="px-4 py-2 bg-white/5 text-xs font-bold rounded hover:bg-white/10 transition-colors">Midfielders</button>
                                <button className="px-4 py-2 bg-white/5 text-xs font-bold rounded hover:bg-white/10 transition-colors">Defenders</button>
                            </div>
                        </div>

                        <div className="overflow-x-auto">
                            <table className="w-full text-left text-sm">
                                <thead className="bg-white/5 text-zinc-400 font-mono text-xs uppercase">
                                    <tr>
                                        <th className="p-4">Asset Name</th>
                                        <th className="p-4">Age</th>
                                        <th className="p-4">Club</th>
                                        <th className="p-4">OVR Score</th>
                                        <th className="p-4">Market Val</th>
                                        <th className="p-4">24h Change</th>
                                        <th className="p-4">Action</th>
                                    </tr>
                                </thead>
                                <tbody className="divide-y divide-white/5">
                                    {[
                                        { name: "Estevão Willian", age: 17, club: "Palmeiras", ovr: 78, val: "$45.0M", change: "+4.2%", trend: "up" },
                                        { name: "Franco Mastantuono", age: 16, club: "River Plate", ovr: 72, val: "$12.5M", change: "+12.1%", trend: "up" },
                                        { name: "Kendry Páez", age: 17, club: "Ind. del Valle", ovr: 75, val: "$28.0M", change: "+1.5%", trend: "up" },
                                        { name: "Claudio Echeverri", age: 18, club: "River Plate", ovr: 74, val: "$18.0M", change: "-0.8%", trend: "down" },
                                        { name: "Luis Guilherme", age: 18, club: "Palmeiras", ovr: 73, val: "$15.0M", change: "+2.4%", trend: "up" },
                                    ].map((player, i) => (
                                        <tr key={i} className="hover:bg-white/5 transition-colors group">
                                            <td className="p-4 font-bold text-white flex items-center gap-3">
                                                <div className="w-8 h-8 rounded-full bg-zinc-800 flex items-center justify-center text-xs">
                                                    {player.name.charAt(0)}
                                                </div>
                                                {player.name}
                                            </td>
                                            <td className="p-4 text-zinc-400">{player.age}</td>
                                            <td className="p-4 text-zinc-400">{player.club}</td>
                                            <td className="p-4">
                                                <span className="px-2 py-1 rounded bg-indigo-500/20 text-indigo-300 font-bold text-xs border border-indigo-500/30">
                                                    {player.ovr}
                                                </span>
                                            </td>
                                            <td className="p-4 font-mono text-white">{player.val}</td>
                                            <td className={`p-4 font-mono font-bold ${player.trend === 'up' ? 'text-emerald-400' : 'text-red-400'}`}>
                                                <span className="flex items-center gap-1">
                                                    {player.trend === 'up' ? '▲' : '▼'} {player.change}
                                                </span>
                                            </td>
                                            <td className="p-4">
                                                <button className="opacity-0 group-hover:opacity-100 transition-opacity px-3 py-1.5 bg-white text-black text-xs font-bold rounded hover:scale-105 active:scale-95">
                                                    Bid
                                                </button>
                                            </td>
                                        </tr>
                                    ))}
                                </tbody>
                            </table>
                        </div>
                    </div>
                </div>

                {/* Feature Grid - Transfermarkt Style Data */}
                <div className="container mx-auto px-4 mb-32">
                    <div className="grid md:grid-cols-2 gap-12 items-center">
                        <div className="space-y-8">
                            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-emerald-500/10 text-emerald-400 text-xs font-bold uppercase tracking-wider border border-emerald-500/20">
                                <Search className="w-3 h-3" />
                                Moneyball Algorithms
                            </div>
                            <h2 className="text-4xl md:text-5xl font-bold tracking-tight text-white leading-tight">
                                Find the <span className="text-emerald-400">Undervalued</span> Assets.
                            </h2>
                            <p className="text-lg text-zinc-400 font-light">
                                Our proprietary AI scans 50+ data points (Performance, Social Sentiment, Contract Status) to calculate the <b>Real Market Value</b> of any player.
                            </p>

                            <ul className="space-y-4">
                                <li className="flex items-start gap-4">
                                    <div className="w-6 h-6 rounded-full bg-emerald-500/20 flex items-center justify-center mt-1">
                                        <ShieldCheck className="w-3 h-3 text-emerald-400" />
                                    </div>
                                    <div>
                                        <h4 className="text-white font-bold">Risk Analysis</h4>
                                        <p className="text-sm text-zinc-500">Probability of injury or performance regression based on biometric data.</p>
                                    </div>
                                </li>
                                <li className="flex items-start gap-4">
                                    <div className="w-6 h-6 rounded-full bg-emerald-500/20 flex items-center justify-center mt-1">
                                        <TrendingUp className="w-3 h-3 text-emerald-400" />
                                    </div>
                                    <div>
                                        <h4 className="text-white font-bold">Growth Projection</h4>
                                        <p className="text-sm text-zinc-500">AI forecasts player value 12, 24, and 36 months into the future.</p>
                                    </div>
                                </li>
                            </ul>
                        </div>

                        {/* Visual Mockup */}
                        <div className="bg-black/40 border border-white/10 rounded-2xl p-6 relative group hover:border-emerald-500/30 transition-colors">
                            <div className="absolute -top-4 -right-4 bg-emerald-500 text-black font-bold px-4 py-2 rounded-lg text-sm shadow-xl shadow-emerald-500/20 animate-bounce">
                                +340% ROI Potential
                            </div>

                            <div className="space-y-4 font-mono text-sm">
                                <div className="flex justify-between items-center pb-4 border-b border-white/5">
                                    <span className="text-zinc-500">ASSET_ID: #8492</span>
                                    <span className="text-emerald-400 font-bold">BUY SIGNAL STRONG</span>
                                </div>

                                <div className="grid grid-cols-2 gap-4">
                                    <div className="bg-white/5 p-4 rounded-lg">
                                        <div className="text-zinc-500 text-xs mb-1">CURRENT CLUB</div>
                                        <div className="text-white font-bold">Santos FC U19</div>
                                    </div>
                                    <div className="bg-white/5 p-4 rounded-lg">
                                        <div className="text-zinc-500 text-xs mb-1">CONTRACT EXP</div>
                                        <div className="text-red-400 font-bold">July 2026 (6mo)</div>
                                    </div>
                                </div>

                                <div className="bg-white/5 p-4 rounded-lg">
                                    <div className="flex justify-between items-center mb-2">
                                        <div className="text-zinc-500 text-xs">MARKET VALUE HISTORY</div>
                                        <div className="text-emerald-400 text-xs">+12.4% (Last 30d)</div>
                                    </div>

                                    {/* Mock Chart Bar */}
                                    <div className="h-32 flex items-end gap-2">
                                        {[40, 45, 30, 60, 75, 80, 95].map((h, i) => (
                                            <div key={i} className="flex-1 bg-indigo-500/20 hover:bg-emerald-500 transition-colors rounded-t-sm relative group/bar" style={{ height: `${h}%` }}>
                                            </div>
                                        ))}
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>

                {/* Global Transfer Wire */}
                <div className="container mx-auto px-4 mb-32">
                    <div className="border border-white/10 rounded-2xl bg-[#050505] overflow-hidden">
                        <div className="p-6 border-b border-white/5 flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
                            <div>
                                <h3 className="text-xl font-bold flex items-center gap-2 text-white">
                                    <Globe className="w-5 h-5 text-indigo-500" />
                                    Global Transfer Wire
                                </h3>
                                <p className="text-sm text-zinc-500">Real-time feed of confirmed transactions, loans, and contract renewals from 150+ leagues.</p>
                            </div>
                            <div className="flex gap-2">
                                <span className="flex items-center gap-1.5 px-3 py-1 rounded bg-black border border-white/10 text-[10px] font-mono text-zinc-400">
                                    <div className="w-1.5 h-1.5 rounded-full bg-emerald-500 animate-pulse" />
                                    LIVE FEED
                                </span>
                            </div>
                        </div>

                        <div className="max-h-[600px] overflow-y-auto custom-scrollbar">
                            <table className="w-full text-left text-sm font-mono">
                                <thead className="bg-white/5 text-zinc-500 text-[10px] uppercase sticky top-0 backdrop-blur-md">
                                    <tr>
                                        <th className="p-4">Time</th>
                                        <th className="p-4">Athlete</th>
                                        <th className="p-4">Type</th>
                                        <th className="p-4">From</th>
                                        <th className="p-4">To</th>
                                        <th className="p-4">Fee / Value</th>
                                        <th className="p-4">Source</th>
                                    </tr>
                                </thead>
                                <tbody className="divide-y divide-white/5">
                                    {[
                                        { time: "2m ago", name: "Jobe Bellingham", age: 18, type: "Transfer", from: "Sunderland", to: "Dortmund", fee: "€25.0M", source: "Auth" },
                                        { time: "5m ago", name: "Gabriel Mec", age: 16, type: "Contract", from: "Grêmio", to: "Grêmio", fee: "Renewal (2027)", source: "Official" },
                                        { time: "12m ago", name: "Francesco Camarda", age: 16, type: "Loan", from: "AC Milan", to: "Monza", fee: "No Fee", source: "Verified" },
                                        { time: "18m ago", name: "Archie Gray", age: 18, type: "Transfer", from: "Leeds", to: "Tottenham", fee: "€45.0M", source: "Auth" },
                                        { time: "24m ago", name: "Lennon Miller", age: 17, type: "Interest", from: "Motherwell", to: "Celtic", fee: "Est. €4M", source: "Rumor" },
                                        { time: "32m ago", name: "Assan Ouédraogo", age: 18, type: "Transfer", from: "Schalke 04", to: "RB Leipzig", fee: "€10.0M", source: "Auth" },
                                        { time: "45m ago", name: "Ethan Nwaneri", age: 17, type: "Promotion", from: "Arsenal U21", to: "Arsenal", fee: "First Team", source: "Official" },
                                        { time: "1h ago", name: "Chris Rigg", age: 17, type: "Scout Report", from: "Sunderland", to: "Man Utd", fee: "Target", source: "Internal" },
                                        { time: "1h 10m", name: "Desiré Doué", age: 19, type: "Transfer", from: "Rennes", to: "PSG", fee: "€50.0M", source: "Auth" },
                                        { time: "1h 45m", name: "Szekely R.", age: 15, type: "Academy", from: "Unknown", to: "Rapid Vienna", fee: "Free", source: "External" },
                                        { time: "2h ago", name: "Geovany Quenda", age: 17, type: "Release", from: "Sporting CP", to: "Market", fee: "€100M Clause", source: "Agent" },
                                        { time: "2h 30m", name: "M. Darvich", age: 17, type: "Loan", from: "Barcelona B", to: "Girona", fee: "Dev Loan", source: "Verified" },
                                    ].map((tx, i) => (
                                        <tr key={i} className="hover:bg-white/5 transition-colors group text-zinc-300">
                                            <td className="p-4 text-zinc-500 whitespace-nowrap">{tx.time}</td>
                                            <td className="p-4 font-bold text-white flex flex-col">
                                                <span>{tx.name}</span>
                                                <span className="text-[10px] text-zinc-500 font-normal">{tx.age} yrs • Midfielder</span>
                                            </td>
                                            <td className="p-4">
                                                <span className={`px-2 py-0.5 rounded text-[10px] border ${tx.type === 'Transfer' ? 'bg-emerald-500/10 text-emerald-400 border-emerald-500/20' :
                                                    tx.type === 'Scout Report' ? 'bg-indigo-500/10 text-indigo-400 border-indigo-500/20' :
                                                        'bg-zinc-800 text-zinc-400 border-zinc-700'
                                                    }`}>
                                                    {tx.type.toUpperCase()}
                                                </span>
                                            </td>
                                            <td className="p-4 text-zinc-400">{tx.from}</td>
                                            <td className="p-4 text-white font-medium flex items-center gap-1">
                                                {tx.to}
                                                <ArrowRight className="w-3 h-3 text-zinc-600" />
                                            </td>
                                            <td className="p-4 text-white font-bold">{tx.fee}</td>
                                            <td className="p-4">
                                                <div className="flex items-center gap-1 text-[10px] opacity-60">
                                                    {sourceIcon(tx.source)}
                                                    {tx.source}
                                                </div>
                                            </td>
                                        </tr>
                                    ))}
                                </tbody>
                            </table>
                            {/* Fade out bottom */}
                            <div className="absolute bottom-0 left-0 right-0 h-12 bg-gradient-to-t from-[#050505] to-transparent pointer-events-none" />
                        </div>

                        <div className="p-3 bg-white/5 border-t border-white/5 text-center">
                            <button
                                onClick={() => setIsFeedOpen(true)}
                                className="text-xs text-indigo-400 hover:text-indigo-300 transition-colors uppercase font-bold tracking-wider flex items-center justify-center gap-2 w-full py-2"
                            >
                                View Full Global Feed (16,402 Today)
                                <ChevronRight className="w-3 h-3" />
                            </button>
                        </div>
                    </div>
                </div>

                {/* Final CTA */}
                <div className="bg-indigo-950/20 border-y border-white/5 py-24 text-center">
                    <div className="container mx-auto px-4">
                        <Lock className="w-12 h-12 text-zinc-500 mx-auto mb-6" />
                        <h2 className="text-3xl md:text-4xl font-bold text-white mb-6">Restricted Access: Enterprise Only</h2>
                        <p className="text-zinc-400 max-w-xl mx-auto mb-8">
                            The AthleteForge Scout Terminal is currently available by invitation only for accredited agencies and club directors.
                        </p>
                        <form className="max-w-md mx-auto flex gap-2">
                            <input type="email" placeholder="Enter work email..." className="flex-1 bg-black/50 border border-white/10 rounded-lg px-4 py-3 text-white focus:outline-none focus:border-indigo-500 transition-colors" />
                            <button type="submit" className="bg-white text-black font-bold px-6 py-3 rounded-lg hover:bg-zinc-200 transition-colors">Request Access</button>
                        </form>
                    </div>
                </div>

                <SiteFooter />
            </div>
        </div>
    );
}

function sourceIcon(type: string) {
    switch (type) {
        case 'Auth': return <ShieldCheck className="w-3 h-3 text-emerald-500" />;
        case 'Official': return <ShieldCheck className="w-3 h-3 text-blue-500" />;
        case 'Rumor': return <Zap className="w-3 h-3 text-yellow-500" />;
        default: return <Globe className="w-3 h-3 text-zinc-500" />;
    }
}
