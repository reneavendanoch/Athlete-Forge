"use client";

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Bar, BarChart, ResponsiveContainer, XAxis, YAxis, Tooltip, Legend, Area, AreaChart, Pie, PieChart, Cell } from "recharts";
import { useEffect, useState } from "react";
import { getMonthlyHistory } from "@/app/actions/finance";
import { useGlobalContext } from "@/context/global-context";
import { ArrowUpRight, TrendingDown, Wallet } from "lucide-react";

export function FinancialOverview({
    summary,
    wealth
}: {
    summary: any,
    wealth: any
}) {
    const [history, setHistory] = useState<any[]>([]);
    const { convertAndFormat, currency } = useGlobalContext();

    useEffect(() => {
        loadHistory();
    }, []);

    const loadHistory = async () => {
        const data = await getMonthlyHistory();
        setHistory(data);
    };

    return (
        <div className="space-y-6 animate-in fade-in duration-700">
            {/* Top Level KPIs */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
                <Card className="bg-slate-900 border-none text-white overflow-hidden relative">
                    <CardHeader className="pb-2">
                        <CardTitle className="text-sm font-medium text-slate-400 uppercase tracking-wider">Total Net Worth</CardTitle>
                    </CardHeader>
                    <CardContent>
                        <div className="text-3xl font-black tracking-tight flex items-baseline gap-2">
                            {convertAndFormat(wealth.netWorth)}
                        </div>
                        <div className="mt-4 flex items-center justify-between text-xs text-slate-400">
                            <div>
                                <span className="block text-green-500 font-bold">{convertAndFormat(wealth.totalAssets)}</span>
                                <span className="text-[10px]">ASSETS</span>
                            </div>
                            <div className="text-right">
                                <span className="block text-red-500 font-bold">-{convertAndFormat(wealth.totalLiabilities)}</span>
                                <span className="text-[10px]">LIABILITIES</span>
                            </div>
                        </div>
                    </CardContent>
                </Card>

                <Card>
                    <CardHeader className="pb-2">
                        <CardTitle className="text-sm font-medium text-muted-foreground uppercase tracking-wider">Net Monthly Income</CardTitle>
                    </CardHeader>
                    <CardContent>
                        <div className="text-3xl font-black tracking-tight text-indigo-600">
                            {convertAndFormat(summary.netIncome)}
                        </div>
                        <p className="text-xs text-muted-foreground mt-2">
                            Post-Tax liquidity added to your stack.
                        </p>
                    </CardContent>
                </Card>

                {/* NEW TAX CARD */}
                <Card>
                    <CardHeader className="pb-2">
                        <CardTitle className="text-sm font-medium text-muted-foreground uppercase tracking-wider">Est. Monthly Tax</CardTitle>
                    </CardHeader>
                    <CardContent>
                        <div className="text-3xl font-black tracking-tight text-amber-600">
                            {convertAndFormat(summary.estimatedMonthlyTax)}
                        </div>
                        <p className="text-xs text-muted-foreground mt-2">
                            Set aside in Tax Vault.
                        </p>
                    </CardContent>
                </Card>

                <Card>
                    <CardHeader className="pb-2">
                        <CardTitle className="text-sm font-medium text-muted-foreground uppercase tracking-wider">Savings Rate</CardTitle>
                    </CardHeader>
                    <CardContent>
                        <div className="text-3xl font-black tracking-tight text-green-600">
                            {summary.totalMonthlyRevenue > 0
                                ? ((summary.netIncome / summary.totalMonthlyRevenue) * 100).toFixed(1)
                                : 0}%
                        </div>
                        <p className="text-xs text-muted-foreground mt-2">
                            Of gross revenue retained as profit.
                        </p>
                    </CardContent>
                </Card>
            </div>

            {/* Charts Section */}
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">

                {/* 1. Cash Flow (Income vs Expenses) */}
                <Card className="col-span-1 lg:col-span-2">
                    <CardHeader>
                        <CardTitle>Cash Flow Trends</CardTitle>
                    </CardHeader>
                    <CardContent className="h-[300px]">
                        <ResponsiveContainer width="100%" height="100%">
                            <BarChart data={history}>
                                <XAxis dataKey="name" stroke="#888888" fontSize={12} tickLine={false} axisLine={false} />
                                <YAxis stroke="#888888" fontSize={12} tickLine={false} axisLine={false} tickFormatter={(value) => convertAndFormat(value)} />
                                <Tooltip
                                    cursor={{ fill: 'transparent' }}
                                    contentStyle={{ borderRadius: '8px', border: 'none', boxShadow: '0 4px 12px rgba(0,0,0,0.1)' }}
                                    formatter={(value: number) => convertAndFormat(value)}
                                />
                                <Bar dataKey="revenue" name="Income" fill="#4f46e5" radius={[4, 4, 0, 0]} />
                                <Bar dataKey="expenses" name="Expenses" fill="#ef4444" radius={[4, 4, 0, 0]} />
                            </BarChart>
                        </ResponsiveContainer>
                    </CardContent>
                </Card>

                {/* 2. Income Distribution Pie Chart */}
                <Card className="col-span-1">
                    <CardHeader>
                        <CardTitle>Revenue Sources</CardTitle>
                    </CardHeader>
                    <CardContent className="h-[300px] flex items-center justify-center">
                        {summary.incomeDistribution && summary.incomeDistribution.length > 0 ? (
                            <ResponsiveContainer width="100%" height="100%">
                                <PieChart>
                                    <Pie
                                        data={summary.incomeDistribution}
                                        cx="50%"
                                        cy="50%"
                                        innerRadius={60}
                                        outerRadius={80}
                                        paddingAngle={5}
                                        dataKey="value"
                                    >
                                        {summary.incomeDistribution.map((entry: any, index: number) => (
                                            <Cell key={`cell-${index}`} fill={entry.color} />
                                        ))}
                                    </Pie>
                                    <Tooltip formatter={(value: number) => convertAndFormat(value)} />
                                    <Legend />
                                </PieChart>
                            </ResponsiveContainer>
                        ) : (
                            <div className="text-muted-foreground text-sm">No revenue data available</div>
                        )}
                    </CardContent>
                </Card>

                {/* 3. Profitability (Net Income) */}
                <Card className="col-span-1">
                    <CardHeader>
                        <CardTitle>Profit Growth</CardTitle>
                    </CardHeader>
                    <CardContent className="h-[300px]">
                        <ResponsiveContainer width="100%" height="100%">
                            <AreaChart data={history}>
                                <defs>
                                    <linearGradient id="colorProfit" x1="0" y1="0" x2="0" y2="1">
                                        <stop offset="5%" stopColor="#22c55e" stopOpacity={0.3} />
                                        <stop offset="95%" stopColor="#22c55e" stopOpacity={0} />
                                    </linearGradient>
                                </defs>
                                <XAxis dataKey="name" stroke="#888888" fontSize={12} tickLine={false} axisLine={false} />
                                <YAxis stroke="#888888" fontSize={12} tickLine={false} axisLine={false} tickFormatter={(value) => convertAndFormat(value)} />
                                <Tooltip
                                    contentStyle={{ borderRadius: '8px', border: 'none', boxShadow: '0 4px 12px rgba(0,0,0,0.1)' }}
                                    formatter={(value: number) => convertAndFormat(value)}
                                />
                                <Area type="monotone" dataKey="profit" stroke="#22c55e" strokeWidth={3} fillOpacity={1} fill="url(#colorProfit)" />
                            </AreaChart>
                        </ResponsiveContainer>
                    </CardContent>
                </Card>
            </div>
        </div>
    );
}
