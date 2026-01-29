"use client";

import { useState } from "react";
import { Activity, AlertTriangle, CheckCircle2, HeartPulse, Home, Hospital, Dumbbell, Flag, ChevronRight, FileText, Brain, Stethoscope } from "lucide-react";
import { cn } from "@/lib/utils";
import { MEDICAL_RECORDS, MedicalRecord, RehabStage } from "../data/mock-coaching-data";

export function PhysioMedicalDashboard() {
    const [selectedAthleteId, setSelectedAthleteId] = useState<string | null>(null);

    const stages: { id: RehabStage; label: string; icon: any }[] = [
        { id: 'home', label: 'Home Rest', icon: Home },
        { id: 'clinic', label: 'Physio Clinic', icon: Hospital },
        { id: 'gym', label: 'Gym Rehab', icon: Dumbbell },
        { id: 'field', label: 'Field Re-integration', icon: Flag },
    ];

    const getRecordsByStage = (stage: RehabStage) => {
        return MEDICAL_RECORDS.filter(r => r.currentInjury?.rehabStage === stage);
    };

    const selectedRecord = MEDICAL_RECORDS.find(r => r.athleteId === selectedAthleteId);

    return (
        <div className="space-y-8 animate-in fade-in duration-500">

            {/* Top Stats */}
            <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
                <div className="bg-card p-4 rounded-xl border shadow-sm flex items-center gap-4">
                    <div className="p-3 bg-red-500/10 text-red-500 rounded-lg">
                        <AlertTriangle className="w-6 h-6" />
                    </div>
                    <div>
                        <div className="text-2xl font-bold">{MEDICAL_RECORDS.filter(r => r.status === 'injured').length}</div>
                        <div className="text-xs text-muted-foreground font-bold uppercase">Active Injuries</div>
                    </div>
                </div>
                <div className="bg-card p-4 rounded-xl border shadow-sm flex items-center gap-4">
                    <div className="p-3 bg-yellow-500/10 text-yellow-500 rounded-lg">
                        <Activity className="w-6 h-6" />
                    </div>
                    <div>
                        <div className="text-2xl font-bold">{MEDICAL_RECORDS.filter(r => r.status === 'caution').length}</div>
                        <div className="text-xs text-muted-foreground font-bold uppercase">Caution / Load Mgmt</div>
                    </div>
                </div>
                <div className="bg-card p-4 rounded-xl border shadow-sm flex items-center gap-4">
                    <div className="p-3 bg-blue-500/10 text-blue-500 rounded-lg">
                        <Brain className="w-6 h-6" />
                    </div>
                    <div>
                        <div className="text-2xl font-bold">92%</div>
                        <div className="text-xs text-muted-foreground font-bold uppercase">Avg Mental Health</div>
                    </div>
                </div>
                <div className="bg-card p-4 rounded-xl border shadow-sm flex items-center gap-4">
                    <div className="p-3 bg-green-500/10 text-green-500 rounded-lg">
                        <CheckCircle2 className="w-6 h-6" />
                    </div>
                    <div>
                        <div className="text-2xl font-bold">18</div>
                        <div className="text-xs text-muted-foreground font-bold uppercase">Cleared to Play</div>
                    </div>
                </div>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">

                {/* LEFT: Rehab Kanban */}
                <div className="lg:col-span-2 space-y-6">
                    <h3 className="text-xl font-bold flex items-center gap-2">
                        <Stethoscope className="w-5 h-5 text-primary" /> Rehab Tracker
                    </h3>

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                        {stages.map(stage => {
                            const athletes = getRecordsByStage(stage.id);
                            const Icon = stage.icon;

                            return (
                                <div key={stage.id} className="bg-muted/30 border rounded-xl p-4 min-h-[160px]">
                                    <div className="flex items-center gap-2 mb-3 text-muted-foreground font-bold text-sm uppercase">
                                        <Icon className="w-4 h-4" /> {stage.label}
                                        <span className="ml-auto bg-background px-2 py-0.5 rounded-full text-xs border">{athletes.length}</span>
                                    </div>

                                    <div className="space-y-2">
                                        {athletes.length === 0 && (
                                            <div className="text-xs text-muted-foreground italic py-4 text-center">No athletes in this stage</div>
                                        )}
                                        {athletes.map(record => (
                                            <button
                                                key={record.id}
                                                onClick={() => setSelectedAthleteId(record.athleteId)}
                                                className={cn(
                                                    "w-full text-left p-3 rounded-lg border bg-card shadow-sm hover:border-primary/50 transition-all group relative overflow-hidden",
                                                    selectedAthleteId === record.athleteId && "ring-2 ring-primary border-primary"
                                                )}
                                            >
                                                {/* Left Status Stripe */}
                                                <div className={cn("absolute left-0 top-0 bottom-0 w-1", record.status === 'injured' ? "bg-red-500" : "bg-yellow-500")} />

                                                <div className="pl-2">
                                                    <div className="font-bold text-sm flex justify-between">
                                                        {record.athleteName}
                                                        <ChevronRight className="w-4 h-4 text-muted-foreground opacity-0 group-hover:opacity-100 transition-opacity" />
                                                    </div>
                                                    <div className="text-xs text-muted-foreground mt-1">{record.currentInjury?.diagnosis}</div>
                                                    <div className="flex items-center gap-2 mt-2">
                                                        <div className="text-[10px] bg-muted px-1.5 py-0.5 rounded font-mono">
                                                            Pain: {record.currentInjury?.painLevel}/10
                                                        </div>
                                                        <div className="text-[10px] text-primary font-medium">
                                                            {record.currentInjury?.expectedReturn ? `Exp. ${new Date(record.currentInjury.expectedReturn).toLocaleDateString(undefined, { month: 'short', day: 'numeric' })}` : ''}
                                                        </div>
                                                    </div>
                                                </div>
                                            </button>
                                        ))}
                                    </div>
                                </div>
                            );
                        })}
                    </div>
                </div>

                {/* RIGHT: Detail View */}
                <div className="bg-card border rounded-2xl p-6 shadow-sm h-fit">
                    {!selectedRecord ? (
                        <div className="flex flex-col items-center justify-center py-12 text-center text-muted-foreground space-y-4">
                            <Activity className="w-12 h-12 opacity-20" />
                            <p>Select an athlete from the tracker<br />to view full medical history.</p>
                        </div>
                    ) : (
                        <div className="space-y-6 animate-in slide-in-from-right-4">
                            {/* Header */}
                            <div>
                                <h2 className="text-2xl font-black">{selectedRecord.athleteName}</h2>
                                <div className="flex gap-2 mt-2">
                                    <span className={cn("text-xs font-bold px-2 py-0.5 rounded uppercase",
                                        selectedRecord.status === 'injured' ? "bg-red-500/10 text-red-500" : "bg-yellow-500/10 text-yellow-500"
                                    )}>
                                        {selectedRecord.status}
                                    </span>
                                    <span className="text-xs font-bold px-2 py-0.5 rounded bg-muted uppercase text-muted-foreground">
                                        ID: {selectedRecord.athleteId}
                                    </span>
                                </div>
                            </div>

                            <hr />

                            {/* 360 Health */}
                            <div className="space-y-4">
                                <h4 className="font-bold flex items-center gap-2">
                                    <HeartPulse className="w-4 h-4 text-primary" /> 360° Health Status
                                </h4>

                                <div className="grid grid-cols-2 gap-3">
                                    <div className="p-3 bg-muted/30 rounded-lg border">
                                        <div className="text-xs text-muted-foreground mb-1">Mental Score</div>
                                        <div className="text-lg font-black flex items-center gap-2">
                                            {selectedRecord.mentalHealthScore}
                                            <span className="text-[10px] font-normal text-muted-foreground">/100</span>
                                        </div>
                                        <div className="w-full h-1 bg-muted mt-2 rounded-full overflow-hidden">
                                            <div className="h-full bg-blue-500" style={{ width: `${selectedRecord.mentalHealthScore}%` }} />
                                        </div>
                                    </div>
                                    <div className="p-3 bg-muted/30 rounded-lg border">
                                        <div className="text-xs text-muted-foreground mb-1">Physio Readiness</div>
                                        <div className="text-lg font-black flex items-center gap-2">
                                            {selectedRecord.physioScore}
                                            <span className="text-[10px] font-normal text-muted-foreground">/100</span>
                                        </div>
                                        <div className="w-full h-1 bg-muted mt-2 rounded-full overflow-hidden">
                                            <div className="h-full bg-green-500" style={{ width: `${selectedRecord.physioScore}%` }} />
                                        </div>
                                    </div>
                                </div>
                            </div>

                            {/* Surgery History */}
                            <div className="space-y-3">
                                <h4 className="font-bold flex items-center gap-2">
                                    <FileText className="w-4 h-4 text-primary" /> Medical History
                                </h4>
                                {selectedRecord.surgeries.length === 0 ? (
                                    <div className="text-sm text-muted-foreground italic">No surgery history recorded.</div>
                                ) : (
                                    selectedRecord.surgeries.map(surgery => (
                                        <div key={surgery.id} className="text-sm border-l-2 border-primary/30 pl-3 py-1">
                                            <div className="font-bold">{surgery.procedure}</div>
                                            <div className="text-xs text-muted-foreground">{surgery.date} • {surgery.surgeon}</div>
                                            <div className="text-xs mt-1 text-foreground/80">"{surgery.notes}"</div>
                                        </div>
                                    ))
                                )}
                            </div>

                            {/* Actions */}
                            <div className="pt-4 flex gap-2">
                                <button className="flex-1 py-2 bg-primary text-primary-foreground text-sm font-bold rounded-lg hover:bg-primary/90 transition-colors">
                                    Update Rehab Plan
                                </button>
                                <button className="p-2 border rounded-lg hover:bg-muted transition-colors">
                                    <FileText className="w-5 h-5" />
                                </button>
                            </div>
                        </div>
                    )}
                </div>
            </div>
        </div>
    );
}
