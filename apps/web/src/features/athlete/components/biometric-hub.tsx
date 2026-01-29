"use client";

import { useState } from "react";
import { Activity, Watch, Heart, CheckCircle2, Link as LinkIcon, AlertCircle, Loader2 } from "lucide-react";
import { cn } from "@/lib/utils";

interface Integration {
    id: string;
    name: string;
    icon: any;
    color: string;
    description: string;
    connected: boolean;
    lastSync?: string;
    authUrl?: string; // In a real app, this would be the OAuth endpoint
}

const INITIAL_INTEGRATIONS: Integration[] = [
    {
        id: "strava",
        name: "Strava",
        icon: Activity,
        color: "text-orange-500",
        description: "Syncs cardio, distances, and route data.",
        connected: true,
        lastSync: "2 mins ago"
    },
    {
        id: "garmin",
        name: "Garmin",
        icon: Watch,
        color: "text-blue-500",
        description: "Syncs GPS, heart rate, and power metrics.",
        connected: false,
    },
    {
        id: "whoop",
        name: "WHOOP",
        icon: Heart,
        color: "text-red-500",
        description: "Syncs sleep recovery and daily strain.",
        connected: false,
    },
    {
        id: "oura",
        name: "Oura Ring",
        icon: CheckCircle2,
        color: "text-stone-500",
        description: "Syncs readiness scores and sleep stages.",
        connected: false,
    },
    {
        id: "apple",
        name: "Apple Health",
        icon: Activity,
        color: "text-zinc-500",
        description: "Syncs vitals from Apple Watch.",
        connected: false,
    }
];

export function BiometricHub() {
    const [integrations, setIntegrations] = useState(INITIAL_INTEGRATIONS);
    const [connectingId, setConnectingId] = useState<string | null>(null);

    const handleConnect = (id: string) => {
        setConnectingId(id);

        // Simulate OAuth Window / API Call
        setTimeout(() => {
            setIntegrations(prev => prev.map(app => {
                if (app.id === id) {
                    return {
                        ...app,
                        connected: true,
                        lastSync: "Just now"
                    };
                }
                return app;
            }));
            setConnectingId(null);
        }, 2000); // 2 second fake delay
    };

    const handleDisconnect = (id: string) => {
        if (confirm("Disconnect this source? Data sync will stop.")) {
            setIntegrations(prev => prev.map(app => {
                if (app.id === id) {
                    return {
                        ...app,
                        connected: false,
                        lastSync: undefined
                    };
                }
                return app;
            }));
        }
    };

    const activeCount = integrations.filter(i => i.connected).length;

    return (
        <div className="w-full bg-card border text-card-foreground rounded-2xl p-6 shadow-sm">
            <div className="flex items-center justify-between mb-6">
                <div>
                    <h3 className="text-lg font-bold tracking-tight flex items-center gap-2">
                        <Activity className="w-5 h-5 text-primary" />
                        Biometric Source
                    </h3>
                    <p className="text-xs text-muted-foreground">Connect devices to feed the Physical Algorithm.</p>
                </div>
                <div className="px-3 py-1 bg-green-500/10 text-green-500 text-xs font-bold rounded-full border border-green-500/20">
                    {activeCount} ACTIVE
                </div>
            </div>

            <div className="space-y-3">
                {integrations.map((app) => (
                    <div key={app.id} className="group relative flex items-center justify-between p-4 bg-muted/30 hover:bg-muted/50 rounded-xl border border-transparent hover:border-border transition-all duration-200">
                        <div className="flex items-center gap-4">
                            <div className={cn("w-10 h-10 rounded-full flex items-center justify-center bg-background border shadow-sm", app.color)}>
                                <app.icon className="w-5 h-5" />
                            </div>
                            <div>
                                <h4 className="font-bold text-sm">{app.name}</h4>
                                <p className="text-[10px] text-muted-foreground">{app.description}</p>
                            </div>
                        </div>

                        {app.connected ? (
                            <div className="flex flex-col items-end cursor-pointer" onClick={() => handleDisconnect(app.id)}>
                                <span className="flex items-center gap-1.5 text-green-500 text-xs font-bold bg-green-500/10 px-2 py-1 rounded-md group-hover:bg-red-500/10 group-hover:text-red-500 transition-colors">
                                    <CheckCircle2 className="w-3 h-3 group-hover:hidden" />
                                    <AlertCircle className="w-3 h-3 hidden group-hover:block" />
                                    <span className="group-hover:hidden">SYNCED</span>
                                    <span className="hidden group-hover:inline">UNLINK</span>
                                </span>
                                <span className="text-[10px] text-muted-foreground mt-1 group-hover:hidden">Updated {app.lastSync}</span>
                            </div>
                        ) : (
                            <button
                                onClick={() => handleConnect(app.id)}
                                disabled={connectingId === app.id}
                                className="flex items-center gap-2 px-3 py-1.5 bg-background border hover:bg-primary hover:text-primary-foreground hover:border-primary text-xs font-bold rounded-lg transition-all shadow-sm disabled:opacity-50 disabled:cursor-wait"
                            >
                                {connectingId === app.id ? (
                                    <>
                                        <Loader2 className="w-3 h-3 animate-spin" />
                                        CONNECTING
                                    </>
                                ) : (
                                    <>
                                        <LinkIcon className="w-3 h-3" />
                                        CONNECT
                                    </>
                                )}
                            </button>
                        )}
                    </div>
                ))}
            </div>

            <div className="mt-4 pt-4 border-t flex items-start gap-3">
                <AlertCircle className="w-4 h-4 text-muted-foreground mt-0.5" />
                <p className="text-[10px] text-muted-foreground leading-relaxed">
                    <strong>Privacy Note:</strong> Your biometric data is encrypted and only used to calculate your anonymous Score. Raw health data is never shared with scouts without explicit per-request consent.
                </p>
            </div>
        </div>
    );
}
