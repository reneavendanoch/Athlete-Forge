"use client";

import { PolarAngleAxis, PolarGrid, Radar, RadarChart, ResponsiveContainer, PolarRadiusAxis, Tooltip } from "recharts";

type ScoreData = {
    subject: string;
    A: number;
    fullMark: number;
};

export function AthleteRadarChart({ scores }: { scores: Record<string, number> }) {
    const data: ScoreData[] = [
        { subject: "Performance", A: scores.ranking, fullMark: 100 },
        { subject: "Growth", A: scores.matchImprovement, fullMark: 100 },
        { subject: "Physical", A: scores.biometrics, fullMark: 100 },
        { subject: "Durability", A: scores.injuries, fullMark: 100 },
        { subject: "Mentality", A: scores.mental, fullMark: 100 },
        { subject: "Discipline", A: scores.expenditure, fullMark: 100 },
        { subject: "Marketability", A: scores.marketing, fullMark: 100 },
    ];

    return (
        <div className="w-full h-[300px]">
            <ResponsiveContainer width="100%" height="100%">
                <RadarChart cx="50%" cy="50%" outerRadius="80%" data={data}>
                    <PolarGrid stroke="var(--muted-foreground)" strokeOpacity={0.2} />
                    <PolarAngleAxis
                        dataKey="subject"
                        tick={{ fill: "var(--foreground)", fontSize: 12, fontWeight: 500 }}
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
                        name="Athlete Score"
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
