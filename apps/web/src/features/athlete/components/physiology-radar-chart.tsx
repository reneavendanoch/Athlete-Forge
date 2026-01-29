"use client";

import { PolarAngleAxis, PolarGrid, Radar, RadarChart, ResponsiveContainer, PolarRadiusAxis, Tooltip } from "recharts";

type MetricData = {
    subject: string;
    A: number;
    fullMark: number;
};

interface PhysiologyRadarChartProps {
    metrics: { label: string; value: number }[];
}

export function PhysiologyRadarChart({ metrics }: PhysiologyRadarChartProps) {
    const data: MetricData[] = metrics.map(m => ({
        subject: m.label,
        A: m.value,
        fullMark: 100
    }));

    return (
        <div className="w-full h-[300px]">
            <ResponsiveContainer width="100%" height="100%">
                <RadarChart cx="50%" cy="50%" outerRadius="75%" data={data}>
                    <PolarGrid stroke="var(--muted-foreground)" strokeOpacity={0.2} />
                    <PolarAngleAxis
                        dataKey="subject"
                        tick={{ fill: "var(--foreground)", fontSize: 11, fontWeight: 600 }}
                    />
                    <PolarRadiusAxis angle={30} domain={[0, 100]} tick={false} axisLine={false} />
                    <Tooltip
                        cursor={{ strokeOpacity: 0.5 }}
                        contentStyle={{
                            backgroundColor: 'var(--card)',
                            borderColor: 'var(--border)',
                            borderRadius: '12px',
                            padding: '8px 12px',
                            boxShadow: '0 4px 12px rgba(0,0,0,0.1)'
                        }}
                        itemStyle={{ color: 'var(--primary)', fontWeight: 'bold' }}
                        formatter={(value: number) => [`${value}/100`, "Score"]}
                    />
                    <Radar
                        name="Physiology"
                        dataKey="A"
                        stroke="var(--primary)"
                        strokeWidth={3}
                        fill="var(--primary)"
                        fillOpacity={0.4}
                        isAnimationActive={true}
                    />
                </RadarChart>
            </ResponsiveContainer>
        </div>
    );
}
