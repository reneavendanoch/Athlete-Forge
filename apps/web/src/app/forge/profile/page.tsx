"use client";

import { PrivacyToggle } from "@/features/forge/components/privacy-toggle";
import { Button } from "@/components/ui/button";
import { Camera, Save } from "lucide-react";

export default function ProfileEditorPage() {
    return (
        <div className="max-w-4xl mx-auto space-y-10 animate-in fade-in slide-in-from-bottom-4 duration-500">
            <div className="flex items-center justify-between border-b border-border pb-6">
                <div>
                    <h2 className="text-2xl font-black uppercase tracking-tight text-foreground">Profile Editor</h2>
                    <p className="text-muted-foreground text-sm">Manage what the world (and your team) sees.</p>
                </div>
                <Button className="bg-primary text-primary-foreground font-bold rounded-xl hover:bg-primary/90 shadow-md">
                    <Save className="w-4 h-4 mr-2" /> Save Changes
                </Button>
            </div>

            {/* Avatar & Cover */}
            <div className="space-y-4">
                <h3 className="text-sm font-bold text-muted-foreground uppercase">Visual Identity</h3>
                <div className="flex items-start gap-6">
                    <div className="relative group cursor-pointer">
                        <div className="w-32 h-32 rounded-full bg-muted border-2 border-dashed border-border flex items-center justify-center overflow-hidden">
                            {/* eslint-disable-next-line @next/next/no-img-element */}
                            <img src="https://images.unsplash.com/photo-1544005313-94ddf0286df2?w=200&h=200&fit=crop" alt="Avatar" className="w-full h-full object-cover opacity-50 group-hover:opacity-100 transition-opacity" />
                        </div>
                        <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
                            <Camera className="w-8 h-8 text-foreground drop-shadow-lg" />
                        </div>
                    </div>
                    <div className="flex-1 space-y-4">
                        <div className="grid grid-cols-2 gap-4">
                            <div className="space-y-1">
                                <label className="text-xs font-medium text-muted-foreground">Display Name</label>
                                <input type="text" defaultValue="Elena K." className="w-full bg-background border border-border rounded-lg px-4 py-2 text-foreground focus:border-primary outline-none focus:ring-1 focus:ring-primary/20 transition-all" />
                            </div>
                            <div className="space-y-1">
                                <label className="text-xs font-medium text-muted-foreground">Handle</label>
                                <input type="text" defaultValue="@elena_gym" className="w-full bg-background border border-border rounded-lg px-4 py-2 text-foreground focus:border-primary outline-none focus:ring-1 focus:ring-primary/20 transition-all" />
                            </div>
                        </div>
                    </div>
                </div>
            </div>

            {/* Vital Stats (Privacy Controlled) */}
            <div className="space-y-4 pt-6 border-t border-border">
                <h3 className="text-sm font-bold text-muted-foreground uppercase">Vitals & Contact</h3>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-x-8 gap-y-6">

                    <div className="space-y-2">
                        <div className="flex items-center justify-between">
                            <label className="text-xs font-medium text-muted-foreground">Date of Birth</label>
                            <PrivacyToggle initialLevel="team" />
                        </div>
                        <input type="date" className="w-full bg-background border border-border rounded-lg px-4 py-2 text-foreground focus:border-primary outline-none focus:ring-1 focus:ring-primary/20 transition-all" />
                    </div>

                    <div className="space-y-2">
                        <div className="flex items-center justify-between">
                            <label className="text-xs font-medium text-muted-foreground">Phone Number</label>
                            <PrivacyToggle initialLevel="private" />
                        </div>
                        <input type="tel" placeholder="+1 (555) 000-0000" className="w-full bg-background border border-border rounded-lg px-4 py-2 text-foreground focus:border-primary outline-none focus:ring-1 focus:ring-primary/20 transition-all" />
                    </div>

                    <div className="space-y-2">
                        <div className="flex items-center justify-between">
                            <label className="text-xs font-medium text-muted-foreground">Height (cm)</label>
                            <PrivacyToggle initialLevel="public" />
                        </div>
                        <input type="number" defaultValue="165" className="w-full bg-background border border-border rounded-lg px-4 py-2 text-foreground focus:border-primary outline-none focus:ring-1 focus:ring-primary/20 transition-all" />
                    </div>

                    <div className="space-y-2">
                        <div className="flex items-center justify-between">
                            <label className="text-xs font-medium text-muted-foreground">Weight (kg)</label>
                            <PrivacyToggle initialLevel="team" />
                        </div>
                        <input type="number" defaultValue="48" className="w-full bg-background border border-border rounded-lg px-4 py-2 text-foreground focus:border-primary outline-none focus:ring-1 focus:ring-primary/20 transition-all" />
                    </div>
                </div>
            </div>

            {/* Connected Accounts */}
            <div className="space-y-4 pt-6 border-t border-border">
                <h3 className="text-sm font-bold text-muted-foreground uppercase">Connected Accounts</h3>
                <div className="space-y-3">
                    <div className="flex items-center justify-between p-4 bg-card rounded-xl border border-border shadow-sm">
                        <div className="flex items-center gap-3">
                            <div className="w-8 h-8 rounded bg-gradient-to-tr from-yellow-400 via-red-500 to-purple-500 flex items-center justify-center">📷</div>
                            <div className="font-medium text-sm text-foreground">Instagram</div>
                        </div>
                        <Button variant="outline" size="sm" className="h-8 text-xs border-green-500/20 text-green-500 hover:bg-green-500/10 hover:text-green-600">
                            Connected as @elena_gym
                        </Button>
                    </div>
                    <div className="flex items-center justify-between p-4 bg-card rounded-xl border border-border shadow-sm">
                        <div className="flex items-center gap-3">
                            <div className="w-8 h-8 rounded bg-black flex items-center justify-center text-white">🎵</div>
                            <div className="font-medium text-sm text-foreground">TikTok</div>
                        </div>
                        <Button variant="outline" size="sm" className="h-8 text-xs border-border text-muted-foreground hover:bg-muted hover:text-foreground">
                            Connect Account
                        </Button>
                    </div>
                </div>
            </div>
        </div>
    );
}
