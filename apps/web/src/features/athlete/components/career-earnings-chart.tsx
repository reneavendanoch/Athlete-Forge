"use client";

import { PieChart, Pie, Cell, ResponsiveContainer, Tooltip, Legend, AreaChart, Area, XAxis, YAxis, CartesianGrid } from "recharts";
import { DollarSign, TrendingUp, Info, Plus } from "lucide-react";
import { useGlobalContext } from "@/context/global-context";
import { useState } from "react";
import { AddEarningModal } from "./add-earning-modal";



export interface EarningsData {
    year: string;
    salary: number;
    sponsorship: number;
    content: number;
}


interface CareerEarningsChartProps {
    data: EarningsData[];
    currency?: string;
}

const COLORS = {
    salary: "#3b82f6", // Blue
    sponsorship: "#10b981", // Green
    content: "#f59e0b" // Amber
};



export function CareerEarningsChart({ data }: { data: EarningsData[] }) {
    const { t, formatMoney } = useGlobalContext();

    // Calculate totals for summary card
    const lastYear = data[data.length - 1];

    return (
        <div className="h-full w-full relative bg-gradient-to-b from-card/50 to-card/10 backdrop-blur-sm p-6 flex flex-col">
            <div className="flex items-center justify-between mb-4 z-10 relative">
                <div>
                    <h3 className="font-bold text-lg flex items-center gap-2">
                        <DollarSign className="w-5 h-5 text-primary" />
                        {t('profile.earnings')}
                    </h3>
                </div>
                <div className="text-right">
                    <div className="text-2xl font-black text-foreground">{lastYear ? formatMoney(lastYear.salary + lastYear.sponsorship + lastYear.content) : '$0'}</div>
                    <div className="text-xs text-muted-foreground uppercase font-bold tracking-wider">Total Revenue</div>
                </div>
            </div>

            <div className="flex-1 w-full min-h-0">
                <ResponsiveContainer width="100%" height="100%">
                    <AreaChart data={data} margin={{ top: 10, right: 0, left: -20, bottom: 0 }}>
                        <defs>
                            <linearGradient id="colorSalary" x1="0" y1="0" x2="0" y2="1">
                                <stop offset="5%" stopColor={COLORS.salary} stopOpacity={0.5} />
                                <stop offset="95%" stopColor={COLORS.salary} stopOpacity={0} />
                            </linearGradient>
                            <linearGradient id="colorSponsor" x1="0" y1="0" x2="0" y2="1">
                                <stop offset="5%" stopColor={COLORS.sponsorship} stopOpacity={0.5} />
                                <stop offset="95%" stopColor={COLORS.sponsorship} stopOpacity={0} />
                            </linearGradient>
                            <linearGradient id="colorContent" x1="0" y1="0" x2="0" y2="1">
                                <stop offset="5%" stopColor={COLORS.content} stopOpacity={0.5} />
                                <stop offset="95%" stopColor={COLORS.content} stopOpacity={0} />
                            </linearGradient>
                        </defs>
                        <XAxis dataKey="year" stroke="#888888" fontSize={10} tickLine={false} axisLine={false} />
                        <YAxis stroke="#888888" fontSize={10} tickLine={false} axisLine={false} tickFormatter={(val) => `${val / 1000}k`} />
                        <CartesianGrid strokeDasharray="3 3" vertical={false} opacity={0.1} />
                        <Tooltip
                            contentStyle={{ background: 'rgba(0,0,0,0.8)', border: 'none', borderRadius: '12px', fontSize: '12px', color: 'white' }}
                            itemStyle={{ color: 'rgba(255,255,255,0.8)' }}
                            labelStyle={{ color: 'rgba(255,255,255,0.5)', marginBottom: '4px' }}
                            formatter={(value: number, name: string) => [formatMoney(value), name.toUpperCase()]}
                        />
                        <Area type="monotone" dataKey="content" stackId="1" stroke={COLORS.content} strokeWidth={2} fill="url(#colorContent)" />
                        <Area type="monotone" dataKey="sponsorship" stackId="1" stroke={COLORS.sponsorship} strokeWidth={2} fill="url(#colorSponsor)" />
                        <Area type="monotone" dataKey="salary" stackId="1" stroke={COLORS.salary} strokeWidth={2} fill="url(#colorSalary)" />
                    </AreaChart>
                </ResponsiveContainer>
            </div>
        </div>
    );
}
