"use client";

import { Activity, Brain, FileCheck, FileText, Upload, AlertCircle, CheckCircle, TrendingUp, FlaskConical, Stethoscope, Plus } from "lucide-react";
import { cn } from "@/lib/utils";

// Mock Data for Compliance & Stats
const COMPLIANCE_ITEMS = [
    {
        id: "mental-health",
        label: "Mental Health Report",
        type: "Report",
        date: "Oct 12, 2024",
        status: "Valid",
        icon: Brain,
        color: "text-rose-500",
        expires: "Oct 2025"
    },
    {
        id: "vo2-max",
        label: "VO2 Max Report",
        type: "Performance",
        value: "54.2 ml/kg/min",
        date: "Nov 05, 2024",
        status: "Valid",
        trend: "+5.4%",
        icon: Activity,
        color: "text-blue-500",
        expires: "Nov 2025"
    },
    {
        id: "routine-exam",
        label: "Routine Physical",
        type: "Medical",
        date: "Aug 15, 2024",
        status: "Valid",
        icon: Stethoscope,
        color: "text-emerald-500",
        expires: "Aug 2025"
    },
    {
        id: "drug-test",
        label: "Drug Test Panel",
        type: "Compliance",
        date: "Dec 01, 2024",
        status: "Valid",
        icon: FlaskConical,
        color: "text-amber-500",
        expires: "Jun 2025"
    }
];

export function KeyStatsCompliance() {
    return (
        <div className="bg-card border rounded-2xl p-6 h-fit">
            <div className="flex items-center justify-between mb-6">
                <h3 className="font-bold text-lg flex items-center gap-2">
                    <FileCheck className="w-5 h-5 text-secondary-foreground" />
                    Key Stats & Compliance
                </h3>
                <span className="text-[10px] font-bold bg-green-500/10 text-green-600 px-2 py-1 rounded-full border border-green-500/20">
                    AUDIT READY
                </span>
            </div>

            <div className="space-y-4">
                {COMPLIANCE_ITEMS.map((item, i) => (
                    <div key={i} className="group border rounded-xl p-3 hover:bg-muted/50 transition-colors">
                        <div className="flex items-start justify-between mb-2">
                            <div className="flex items-center gap-3">
                                <div className={cn("w-8 h-8 rounded-lg flex items-center justify-center bg-muted", item.color.replace('text-', 'bg-').replace('500', '500/10'))}>
                                    <item.icon className={cn("w-4 h-4", item.color)} />
                                </div>
                                <div>
                                    <div className="font-semibold text-sm">{item.label}</div>
                                    <div className="text-xs text-muted-foreground flex items-center gap-2">
                                        <span>{item.type}</span>
                                        <span className="w-1 h-1 rounded-full bg-muted-foreground/30" />
                                        <span>Exp: {item.expires}</span>
                                    </div>
                                </div>
                            </div>
                            <div className="flex items-center gap-2">
                                {item.status === "Valid" ? (
                                    <CheckCircle className="w-4 h-4 text-green-500" />
                                ) : (
                                    <AlertCircle className="w-4 h-4 text-amber-500" />
                                )}
                            </div>
                        </div>

                        <div className="flex items-center justify-between pl-[44px]">
                            {item.value ? (
                                <div className="flex items-center gap-2">
                                    <span className="font-black text-lg">{item.value}</span>
                                    {item.trend && (
                                        <span className="text-xs font-bold text-green-600 flex items-center bg-green-500/10 px-1.5 py-0.5 rounded">
                                            <TrendingUp className="w-3 h-3 mr-1" />
                                            {item.trend}
                                        </span>
                                    )}
                                </div>
                            ) : (
                                <span className="text-xs font-medium text-green-600 bg-green-500/5 px-2 py-0.5 rounded border border-green-500/10">Verified Document</span>
                            )}

                            <button className="h-7 px-2.5 text-[10px] text-primary bg-primary/10 hover:bg-primary/20 rounded-md font-bold flex items-center gap-1.5 transition-colors">
                                <Upload className="w-3 h-3" /> Update
                            </button>
                        </div>
                    </div>
                ))}
            </div>

            <div className="mt-6 pt-4 border-t">
                <button className="w-full py-2.5 rounded-lg border border-border bg-background hover:bg-muted text-foreground font-semibold text-sm transition-all flex items-center justify-center gap-2 shadow-sm">
                    <Plus className="w-4 h-4 text-primary" />
                    Upload New Document
                </button>
            </div>
        </div>
    );
}
