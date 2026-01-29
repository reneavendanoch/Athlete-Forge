"use client";

import { ResponsiveContainer, AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ReferenceLine } from "recharts";
import { ReportDataPoint } from "@/features/admin/data/mock-bi-data";
import { cn } from "@/lib/utils";

interface ProjectionChartProps {
    data: ReportDataPoint[];
    dataKey: "revenue" | "users";
    color: string;
    className?: string;
}

export function ProjectionChart({ data, dataKey, color, className }: ProjectionChartProps) {
    const isCurrency = dataKey === "revenue";
    const projectionKey = isCurrency ? "projectedRevenue" : "projectedUsers";

    // Find the split point for the ReferenceLine (where projection starts)
    const splitPointIndex = data.findIndex(d => d[dataKey] === null && d[projectionKey] !== null) - 1;
    const splitPointLabel = splitPointIndex >= 0 ? data[splitPointIndex].date : "";

    return (
        <div className={cn("w-full h-[400px]", className)}>
            <ResponsiveContainer width="100%" height="100%">
                <AreaChart data={data} margin={{ top: 10, right: 30, left: 0, bottom: 0 }}>
                    <defs>
                        <linearGradient id={`color${dataKey}`} x1="0" y1="0" x2="0" y2="1">
                            <stop offset="5%" stopColor={color} stopOpacity={0.3} />
                            <stop offset="95%" stopColor={color} stopOpacity={0} />
                        </linearGradient>
                        <linearGradient id={`colorProjected${dataKey}`} x1="0" y1="0" x2="0" y2="1">
                            <stop offset="5%" stopColor={color} stopOpacity={0.1} />
                            <stop offset="95%" stopColor={color} stopOpacity={0} />
                        </linearGradient>
                    </defs>
                    <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="hsl(var(--border))" />
                    <XAxis
                        dataKey="date"
                        stroke="hsl(var(--muted-foreground))"
                        fontSize={12}
                        tickLine={false}
                        axisLine={false}
                        minTickGap={30}
                    />
                    <YAxis
                        stroke="hsl(var(--muted-foreground))"
                        fontSize={12}
                        tickLine={false}
                        axisLine={false}
                        tickFormatter={(value) => isCurrency ? `$${value / 1000}k` : value.toLocaleString()}
                    />
                    <Tooltip
                        contentStyle={{
                            backgroundColor: "hsl(var(--card))",
                            borderColor: "hsl(var(--border))",
                            borderRadius: "8px",
                            color: "hsl(var(--foreground))"
                        }}
                        itemStyle={{ color: "hsl(var(--foreground))" }}
                        formatter={(value: number, name: string) => [
                            isCurrency ? `$${value.toLocaleString()}` : value.toLocaleString(),
                            name === dataKey ? "Historical" : "Projected"
                        ]}
                    />
                    <Legend />

                    {/* Historical Data Area */}
                    <Area
                        type="monotone"
                        dataKey={dataKey}
                        stroke={color}
                        fill={`url(#color${dataKey})`}
                        strokeWidth={2}
                        name="Historical"
                    />

                    {/* Projected Data Area (Dashed) */}
                    <Area
                        type="monotone"
                        dataKey={projectionKey}
                        stroke={color}
                        strokeDasharray="5 5"
                        fill={`url(#colorProjected${dataKey})`}
                        strokeWidth={2}
                        name="AI Projection"
                        connectNulls={true}
                    />

                    {/* Visual marker for Today */}
                    {splitPointLabel && (
                        <ReferenceLine x={splitPointLabel} stroke="hsl(var(--muted-foreground))" strokeDasharray="3 3" label={{ position: 'top', value: 'TODAY', fill: 'hsl(var(--muted-foreground))', fontSize: 10 }} />
                    )}

                    {/* Confidence Interval (Optional: could add Area for confidenceLower/Upper here) */}
                </AreaChart>
            </ResponsiveContainer>
        </div>
    );
}
