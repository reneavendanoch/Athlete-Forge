"use client";

import { useGlobalContext } from "@/context/global-context";
import { CLUB_ALUMNI, PENDING_CLAIMS, ACTIVE_DEALS } from "../data/mock-club-finance";
import { BadgeDollarSign, Building2, TrendingUp, AlertCircle, FileText, Globe, CheckCircle2, Clock } from "lucide-react";
import { cn } from "@/lib/utils";
import { Area, AreaChart, ResponsiveContainer, Tooltip, XAxis, YAxis, CartesianGrid } from "recharts";

export function SolidarityDashboard() {
    const { formatMoney } = useGlobalContext();

    // Calculations
    const totalClaimable = PENDING_CLAIMS.reduce((acc, curr) => curr.status === 'pending' ? acc + curr.claimAmount : acc, 0);
    const totalCollected = PENDING_CLAIMS.reduce((acc, curr) => curr.status === 'collected' ? acc + curr.claimAmount : acc, 0);

    // Mock Chart Data
    const chartData = [
        { month: 'Jan', collected: 12000, pending: 5000 },
        { month: 'Feb', collected: 18000, pending: 8000 },
        { month: 'Mar', collected: 25000, pending: 12000 },
        { month: 'Apr', collected: 45000, pending: 3000 },
        { month: 'May', collected: 80000, pending: 130000 }, // Big potential
        { month: 'Jun', collected: 95000, pending: 85000 },
    ];

    return (
        <div className="space-y-6 animate-in fade-in duration-500">
            {/* Header Stats */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                <div className="bg-card border rounded-2xl p-5 shadow-sm">
                    <div className="flex items-center gap-3 mb-2">
                        <div className="p-2 bg-yellow-500/10 rounded-lg text-yellow-600">
                            <Clock className="w-5 h-5" />
                        </div>
                        <div className="text-sm font-medium text-muted-foreground">Pending Claims</div>
                    </div>
                    <div className="text-2xl font-bold">{formatMoney(totalClaimable)}</div>
                    <div className="text-xs text-yellow-600 font-medium mt-1">Action Required</div>
                </div>

                <div className="bg-card border rounded-2xl p-5 shadow-sm">
                    <div className="flex items-center gap-3 mb-2">
                        <div className="p-2 bg-green-500/10 rounded-lg text-green-600">
                            <CheckCircle2 className="w-5 h-5" />
                        </div>
                        <div className="text-sm font-medium text-muted-foreground">Collected YTD</div>
                    </div>
                    <div className="text-2xl font-bold">{formatMoney(totalCollected)}</div>
                    <div className="text-xs text-green-600 font-medium mt-1">+12% vs last year</div>
                </div>

                <div className="bg-card border rounded-2xl p-5 shadow-sm">
                    <div className="flex items-center gap-3 mb-2">
                        <div className="p-2 bg-blue-500/10 rounded-lg text-blue-600">
                            <Globe className="w-5 h-5" />
                        </div>
                        <div className="text-sm font-medium text-muted-foreground">Alumni Active</div>
                    </div>
                    <div className="text-2xl font-bold">{CLUB_ALUMNI.length}</div>
                    <div className="text-xs text-blue-600 font-medium mt-1">Tracking global movements</div>
                </div>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
                {/* Main Content: The Radar & Claims */}
                <div className="lg:col-span-2 space-y-6">

                    {/* Active Claims Table */}
                    <div className="bg-card border rounded-2xl shadow-sm overflow-hidden">
                        <div className="p-4 border-b bg-muted/30 flex items-center justify-between">
                            <h3 className="font-bold flex items-center gap-2">
                                <BadgeDollarSign className="w-4 h-4 text-primary" />
                                Solidarity Mechanism Claims
                            </h3>
                            <button className="text-xs bg-primary text-primary-foreground px-3 py-1.5 rounded-lg font-medium hover:bg-primary/90 transition-colors">
                                Export FIFA Report
                            </button>
                        </div>
                        <div className="divide-y">
                            {PENDING_CLAIMS.map(claim => (
                                <div key={claim.id} className="p-4 flex items-center justify-between hover:bg-muted/20 transition-colors">
                                    <div className="flex items-center gap-4">
                                        <div className="w-10 h-10 rounded-full bg-muted flex items-center justify-center font-bold text-muted-foreground">
                                            {claim.athleteName.charAt(0)}
                                        </div>
                                        <div>
                                            <div className="font-bold text-sm">{claim.athleteName}</div>
                                            <div className="text-xs text-muted-foreground flex items-center gap-1">
                                                {claim.transferFrom} <TrendingUp className="w-3 h-3 mx-1" /> {claim.transferTo}
                                            </div>
                                        </div>
                                    </div>
                                    <div className="text-right">
                                        <div className="font-bold text-sm">{formatMoney(claim.claimAmount)}</div>
                                        <div className={cn("text-[10px] uppercase font-bold px-2 py-0.5 rounded-full inline-block mt-1",
                                            claim.status === 'pending' ? "bg-yellow-500/10 text-yellow-600" :
                                                claim.status === 'collected' ? "bg-green-500/10 text-green-600" : "bg-red-500/10 text-red-600"
                                        )}>
                                            {claim.status}
                                        </div>
                                    </div>
                                </div>
                            ))}
                        </div>
                        <div className="p-3 bg-muted/20 text-center text-xs text-muted-foreground font-medium hover:text-primary cursor-pointer transition-colors">
                            View All Claims
                        </div>
                    </div>

                    {/* Alumni Watchlist */}
                    <div className="bg-card border rounded-2xl shadow-sm overflow-hidden">
                        <div className="p-4 border-b bg-muted/30">
                            <h3 className="font-bold flex items-center gap-2">
                                <Globe className="w-4 h-4 text-blue-500" />
                                Alumni Watchlist (Formation Rights)
                            </h3>
                        </div>
                        <div className="p-4 grid grid-cols-1 md:grid-cols-2 gap-4">
                            {CLUB_ALUMNI.map(alum => (
                                <div key={alum.id} className="border rounded-xl p-3 flex items-center gap-3">
                                    <img src={alum.avatar} alt={alum.name} className="w-12 h-12 rounded-lg object-cover" />
                                    <div className="flex-1 min-w-0">
                                        <div className="font-bold text-sm truncate">{alum.name}</div>
                                        <div className="text-xs text-muted-foreground">{alum.currentClub}</div>
                                        <div className="text-[10px] font-medium text-blue-600 mt-0.5">
                                            Formation Rights: {alum.formationPercentage}%
                                        </div>
                                    </div>
                                    <div className="text-right shrink-0">
                                        <div className="text-xs font-bold">{formatMoney(alum.marketValue)}</div>
                                        <div className="text-[10px] text-muted-foreground">MV</div>
                                    </div>
                                </div>
                            ))}
                        </div>
                    </div>

                </div>

                {/* Sidebar: Revenue Chart & Deal Flow */}
                <div className="space-y-6">
                    {/* Chart */}
                    <div className="bg-card border rounded-2xl p-5 shadow-sm h-64 flex flex-col">
                        <h4 className="font-bold text-sm text-muted-foreground mb-4">Formation Revenue</h4>
                        <div className="flex-1 -ml-4">
                            <ResponsiveContainer width="100%" height="100%">
                                <AreaChart data={chartData}>
                                    <defs>
                                        <linearGradient id="colorPending" x1="0" y1="0" x2="0" y2="1">
                                            <stop offset="5%" stopColor="#eab308" stopOpacity={0.3} />
                                            <stop offset="95%" stopColor="#eab308" stopOpacity={0} />
                                        </linearGradient>
                                    </defs>
                                    <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="hsl(var(--border))" />
                                    <XAxis dataKey="month" axisLine={false} tickLine={false} tick={{ fontSize: 10 }} />
                                    <YAxis hide />
                                    <Tooltip
                                        contentStyle={{ background: 'hsl(var(--card))', border: '1px solid hsl(var(--border))', borderRadius: '8px' }}
                                    />
                                    <Area type="monotone" dataKey="pending" stroke="#eab308" fillOpacity={1} fill="url(#colorPending)" />
                                    <Area type="monotone" dataKey="collected" stroke="#22c55e" fill="transparent" strokeDasharray="5 5" />
                                </AreaChart>
                            </ResponsiveContainer>
                        </div>
                    </div>

                    {/* Active Deals / Offers */}
                    <div className="bg-card border rounded-2xl shadow-sm overflow-hidden">
                        <div className="p-4 border-b bg-muted/30">
                            <h3 className="font-bold text-sm flex items-center gap-2">
                                <FileText className="w-4 h-4 text-primary" />
                                Incoming Deals
                            </h3>
                        </div>
                        <div>
                            {ACTIVE_DEALS.map(deal => (
                                <div key={deal.id} className="p-4 border-b last:border-0 hover:bg-muted/10 transition-colors cursor-pointer group">
                                    <div className="flex justify-between items-start mb-2">
                                        <div className="text-xs font-bold text-primary bg-primary/10 px-2 py-0.5 rounded uppercase">{deal.type}</div>
                                        <div className="text-[10px] text-muted-foreground">{deal.date}</div>
                                    </div>
                                    <div className="font-bold mb-0.5">{deal.athleteName}</div>
                                    <div className="text-sm text-muted-foreground mb-2">Offer from <span className="text-foreground font-medium">{deal.fromClub}</span></div>

                                    <div className="flex items-center justify-between mt-2">
                                        <div className="text-lg font-bold text-green-600">{formatMoney(deal.amount)}</div>
                                        <div className="px-3 py-1 rounded-full bg-foreground text-background text-xs font-bold opacity-0 group-hover:opacity-100 transition-opacity">
                                            Review
                                        </div>
                                    </div>
                                </div>
                            ))}
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
}
