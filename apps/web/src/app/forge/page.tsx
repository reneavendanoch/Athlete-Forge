"use client";

import { Activity, ArrowRight, BarChart3, Clock, FileText, Globe, LayoutGrid, Lock, Shield, Smartphone, Sparkles, TrendingUp, Users } from "lucide-react";
import Link from "next/link";
import { cn } from "@/lib/utils";

export default function ForgeDashboard() {
    return (
        <div className="space-y-10 animate-in fade-in slide-in-from-bottom-4 duration-700">
            {/* Header Section */}
            <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
                <div>
                    <h1 className="text-3xl font-black text-foreground tracking-tight flex items-center gap-3">
                        <Sparkles className="w-6 h-6 text-yellow-500" />
                        Welcome back, Elena.
                    </h1>
                    <p className="text-muted-foreground mt-1">System Status: <span className="text-green-500 font-bold">Optimal</span> • All systems nominal.</p>
                </div>
                <div className="flex items-center gap-2 text-xs font-bold bg-muted/50 border border-border px-4 py-2 rounded-full text-muted-foreground">
                    <Clock className="w-4 h-4" />
                    Last Sync: Just now
                </div>
            </div>

            {/* Core Systems Grid */}
            <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-4 gap-6">
                {/* Profile System */}
                <Link href="/forge/profile" className="group relative overflow-hidden bg-gradient-to-br from-card to-muted border border-border rounded-3xl p-6 hover:border-primary/50 transition-all hover:shadow-2xl hover:shadow-blue-500/10">
                    <div className="absolute top-0 right-0 p-4 opacity-10 group-hover:opacity-20 transition-opacity">
                        <Users className="w-24 h-24 text-primary" />
                    </div>
                    <div className="relative z-10 space-y-4">
                        <div className="w-12 h-12 rounded-2xl bg-blue-500/10 text-blue-500 flex items-center justify-center border border-blue-500/10">
                            <Smartphone className="w-6 h-6" />
                        </div>
                        <div>
                            <h2 className="text-xl font-bold text-foreground mb-1">Profile System</h2>
                            <p className="text-sm text-muted-foreground">Manage bio, vitals, and public appearance.</p>
                        </div>
                        <div className="pt-4 border-t border-border flex items-center justify-between">
                            <span className="text-xs font-bold text-green-500 flex items-center gap-1.5">
                                <span className="w-1.5 h-1.5 rounded-full bg-green-500 animate-pulse" />
                                100% Complete
                            </span>
                            <ArrowRight className="w-4 h-4 text-muted-foreground group-hover:text-primary transition-colors" />
                        </div>
                    </div>
                </Link>

                {/* Content Engine */}
                <Link href="/forge/content" className="group relative overflow-hidden bg-gradient-to-br from-card to-muted border border-border rounded-3xl p-6 hover:border-primary/50 transition-all hover:shadow-2xl hover:shadow-purple-500/10">
                    <div className="absolute top-0 right-0 p-4 opacity-10 group-hover:opacity-20 transition-opacity">
                        <LayoutGrid className="w-24 h-24 text-primary" />
                    </div>
                    <div className="relative z-10 space-y-4">
                        <div className="w-12 h-12 rounded-2xl bg-purple-500/10 text-purple-500 flex items-center justify-center border border-purple-500/10">
                            <Globe className="w-6 h-6" />
                        </div>
                        <div>
                            <h2 className="text-xl font-bold text-foreground mb-1">Content Engine</h2>
                            <p className="text-sm text-muted-foreground">Upload media, sync socials, and track engagement.</p>
                        </div>
                        <div className="pt-4 border-t border-border flex items-center justify-between">
                            <span className="text-xs font-bold text-muted-foreground flex items-center gap-1.5">
                                <span className="w-1.5 h-1.5 rounded-full bg-zinc-500" />
                                3 Scheduled
                            </span>
                            <ArrowRight className="w-4 h-4 text-muted-foreground group-hover:text-primary transition-colors" />
                        </div>
                    </div>
                </Link>

                {/* The Vault */}
                <Link href="/forge/vault" className="group relative overflow-hidden bg-gradient-to-br from-card to-muted border border-border rounded-3xl p-6 hover:border-primary/50 transition-all hover:shadow-2xl hover:shadow-emerald-500/10">
                    <div className="absolute top-0 right-0 p-4 opacity-10 group-hover:opacity-20 transition-opacity">
                        <Shield className="w-24 h-24 text-primary" />
                    </div>
                    <div className="relative z-10 space-y-4">
                        <div className="w-12 h-12 rounded-2xl bg-emerald-500/10 text-emerald-500 flex items-center justify-center border border-emerald-500/10">
                            <Lock className="w-6 h-6" />
                        </div>
                        <div>
                            <h2 className="text-xl font-bold text-foreground mb-1">The Vault</h2>
                            <p className="text-sm text-muted-foreground">Secure storage for contracts and sensitive data.</p>
                        </div>
                        <div className="pt-4 border-t border-border flex items-center justify-between">
                            <span className="text-xs font-bold text-emerald-500 flex items-center gap-1.5">
                                <Shield className="w-3 h-3" />
                                Encrypted
                            </span>
                            <ArrowRight className="w-4 h-4 text-muted-foreground group-hover:text-primary transition-colors" />
                        </div>
                    </div>
                </Link>

                {/* Financial Command */}
                <Link href="/forge/finance" className="group relative overflow-hidden bg-gradient-to-br from-card to-muted border border-border rounded-3xl p-6 hover:border-primary/50 transition-all hover:shadow-2xl hover:shadow-blue-500/10">
                    <div className="absolute top-0 right-0 p-4 opacity-10 group-hover:opacity-20 transition-opacity">
                        <TrendingUp className="w-24 h-24 text-primary" />
                    </div>
                    <div className="relative z-10 space-y-4">
                        <div className="w-12 h-12 rounded-2xl bg-blue-500/10 text-blue-500 flex items-center justify-center border border-blue-500/10">
                            <TrendingUp className="w-6 h-6" />
                        </div>
                        <div>
                            <h2 className="text-xl font-bold text-foreground mb-1">Finance</h2>
                            <p className="text-sm text-muted-foreground">Track net worth, income streams, and payouts.</p>
                        </div>
                        <div className="pt-4 border-t border-border flex items-center justify-between">
                            <span className="text-xs font-bold text-blue-500 flex items-center gap-1.5">
                                <span className="w-1.5 h-1.5 rounded-full bg-blue-500 animate-pulse" />
                                Live
                            </span>
                            <ArrowRight className="w-4 h-4 text-muted-foreground group-hover:text-primary transition-colors" />
                        </div>
                    </div>
                </Link>
            </div>

            {/* Performance Inteilligence */}
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                <div className="bg-card border border-border rounded-3xl p-8 shadow-sm">
                    <div className="flex items-center justify-between mb-6">
                        <h3 className="text-lg font-bold text-foreground flex items-center gap-2">
                            <Activity className="w-5 h-5 text-indigo-500" />
                            Performance Intelligence
                        </h3>
                        <div className="text-xs font-bold text-muted-foreground uppercase">Last 7 Days</div>
                    </div>
                    <div className="grid grid-cols-2 gap-4">
                        <div className="bg-muted/50 rounded-2xl p-4 border border-border">
                            <div className="text-sm text-muted-foreground mb-1">Profile Views</div>
                            <div className="text-2xl font-black text-foreground">42.5k</div>
                            <div className="text-xs text-green-500 font-bold mt-1 flex items-center gap-1">
                                <TrendingUp className="w-3 h-3" /> +14%
                            </div>
                        </div>
                        <div className="bg-muted/50 rounded-2xl p-4 border border-border">
                            <div className="text-sm text-muted-foreground mb-1">Engagement Rate</div>
                            <div className="text-2xl font-black text-foreground">6.8%</div>
                            <div className="text-xs text-green-500 font-bold mt-1 flex items-center gap-1">
                                <TrendingUp className="w-3 h-3" /> +2.1%
                            </div>
                        </div>
                        <div className="bg-muted/50 rounded-2xl p-4 border border-border">
                            <div className="text-sm text-muted-foreground mb-1">Scout Appearances</div>
                            <div className="text-2xl font-black text-foreground">18</div>
                            <div className="text-xs text-muted-foreground font-bold mt-1">Avg. Top 5%</div>
                        </div>
                        <div className="bg-muted/50 rounded-2xl p-4 border border-border">
                            <div className="text-sm text-muted-foreground mb-1">Market Value</div>
                            <div className="text-2xl font-black text-foreground">$1.2M</div>
                            <div className="text-xs text-blue-400 font-bold mt-1">Updated Today</div>
                        </div>
                    </div>
                </div>

                {/* Recent Events / Feed */}
                <div className="bg-card border border-border rounded-3xl p-8 shadow-sm">
                    <div className="flex items-center justify-between mb-6">
                        <h3 className="text-lg font-bold text-foreground flex items-center gap-2">
                            <BarChart3 className="w-5 h-5 text-orange-500" />
                            Live Activity Feed
                        </h3>
                        <button className="text-xs font-bold text-muted-foreground hover:text-foreground transition-colors uppercase">View All</button>
                    </div>
                    <div className="space-y-4">
                        {[
                            { icon: Users, color: "text-blue-400", title: "New Scout Follower", desc: "Manchester United Scout #42 started following you.", time: "2m ago" },
                            { icon: FileText, color: "text-emerald-400", title: "Contract View", desc: "Your agent accessed 'Nike Agreement 2024'.", time: "1h ago" },
                            { icon: Globe, color: "text-purple-400", title: "Content viral", desc: "Your latest workout reel hit 10k views.", time: "3h ago" },
                            { icon: Lock, color: "text-red-400", title: "Security Alert", desc: "New login detected from London, UK.", time: "5h ago" },
                        ].map((item, i) => (
                            <div key={i} className="flex items-start gap-4 p-3 rounded-xl hover:bg-muted transition-colors cursor-pointer group">
                                <div className={cn("w-8 h-8 rounded-lg bg-muted flex items-center justify-center shrink-0 border border-border", item.color)}>
                                    <item.icon className="w-4 h-4" />
                                </div>
                                <div className="flex-1">
                                    <div className="flex items-center justify-between">
                                        <div className="font-bold text-sm text-foreground group-hover:text-primary transition-colors">{item.title}</div>
                                        <div className="text-[10px] font-bold text-muted-foreground">{item.time}</div>
                                    </div>
                                    <p className="text-xs text-muted-foreground mt-0.5">{item.desc}</p>
                                </div>
                            </div>
                        ))}
                    </div>
                </div>
            </div>
        </div>
    );
}
