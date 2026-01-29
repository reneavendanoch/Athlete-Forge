"use client";

import { useState } from "react";
import {
    Bell,
    LogOut,
    Shield,
    User,
    Mail,
    Smartphone,
    Globe
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Switch } from "@/components/ui/switch";
import { Label } from "@/components/ui/label";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { createClient } from "@/lib/supabase/client";
import { useRouter } from "next/navigation";

export default function ScoutSettingsPage() {
    const router = useRouter();
    const [emailNotifs, setEmailNotifs] = useState(true);
    const [pushNotifs, setPushNotifs] = useState(false);

    // Talent notification categories
    const [talentUpdates, setTalentUpdates] = useState({
        contractChanges: true,
        marketValue: true,
        matchResults: true,
        newAssets: false
    });

    const handleSignOut = async () => {
        const supabase = createClient();
        await supabase.auth.signOut();
        router.push("/login");
    };

    return (
        <div className="min-h-screen bg-slate-950 text-white font-sans selection:bg-emerald-500/30 pb-20">
            <div className="container mx-auto px-4 py-6 max-w-4xl">

                <header className="mb-8">
                    <h1 className="text-2xl font-bold bg-gradient-to-r from-white to-slate-400 bg-clip-text text-transparent flex items-center gap-3">
                        <User className="w-8 h-8 text-emerald-400" />
                        Account Settings
                    </h1>
                    <p className="text-slate-400 mt-2">Manage your notifications and security preferences.</p>
                </header>

                <Tabs defaultValue="notifications" className="w-full">
                    <TabsList className="grid w-full grid-cols-2 lg:w-[400px] bg-slate-900 border border-slate-800">
                        <TabsTrigger value="notifications" className="data-[state=active]:bg-slate-800 data-[state=active]:text-emerald-400">Notifications</TabsTrigger>
                        <TabsTrigger value="account" className="data-[state=active]:bg-slate-800 data-[state=active]:text-emerald-400">Account & Security</TabsTrigger>
                    </TabsList>

                    {/* Notifications Settings */}
                    <TabsContent value="notifications" className="mt-6 space-y-6">

                        {/* Channels */}
                        <Card className="bg-slate-900 border-slate-800 text-slate-200">
                            <CardHeader>
                                <CardTitle className="flex items-center gap-2 text-white">
                                    <Bell className="w-5 h-5 text-emerald-400" />
                                    Notification Channels
                                </CardTitle>
                                <CardDescription className="text-slate-400">
                                    Choose how you want to be notified.
                                </CardDescription>
                            </CardHeader>
                            <CardContent className="space-y-6">
                                <div className="flex items-center justify-between">
                                    <div className="flex items-center gap-3">
                                        <div className="bg-slate-950 p-2 rounded-lg">
                                            <Mail className="w-5 h-5 text-blue-400" />
                                        </div>
                                        <div>
                                            <Label className="text-base font-medium text-white">Email Notifications</Label>
                                            <p className="text-sm text-slate-400">Receive summaries and alerts via email.</p>
                                        </div>
                                    </div>
                                    <Switch
                                        checked={emailNotifs}
                                        onCheckedChange={setEmailNotifs}
                                        className="data-[state=checked]:bg-emerald-500"
                                    />
                                </div>
                                <div className="flex items-center justify-between">
                                    <div className="flex items-center gap-3">
                                        <div className="bg-slate-950 p-2 rounded-lg">
                                            <Smartphone className="w-5 h-5 text-purple-400" />
                                        </div>
                                        <div>
                                            <Label className="text-base font-medium text-white">Push Notifications</Label>
                                            <p className="text-sm text-slate-400">Real-time alerts on your mobile device.</p>
                                        </div>
                                    </div>
                                    <Switch
                                        checked={pushNotifs}
                                        onCheckedChange={setPushNotifs}
                                        className="data-[state=checked]:bg-emerald-500"
                                    />
                                </div>
                            </CardContent>
                        </Card>

                        {/* Talent Alerts */}
                        <Card className="bg-slate-900 border-slate-800 text-slate-200">
                            <CardHeader>
                                <CardTitle className="flex items-center gap-2 text-white">
                                    <Globe className="w-5 h-5 text-emerald-400" />
                                    Talent & Market Alerts
                                </CardTitle>
                                <CardDescription className="text-slate-400">
                                    Customize which events trigger a notification.
                                </CardDescription>
                            </CardHeader>
                            <CardContent className="space-y-4">
                                {[
                                    { id: 'contractChanges', label: 'Contract Updates', desc: 'When a followed athlete signs or renews.' },
                                    { id: 'marketValue', label: 'Market Value Fluctuations', desc: 'Significant changes (>5%) in traded value.' },
                                    { id: 'matchResults', label: 'Match Results', desc: 'Game outcomes and performance stats.' },
                                    { id: 'newAssets', label: 'New Talent Discovery', desc: 'When new athletes match your scout criteria.' }
                                ].map((item) => (
                                    <div key={item.id} className="flex items-center justify-between py-3 border-b border-slate-800/50 last:border-0">
                                        <div>
                                            <Label className="font-medium text-slate-200">{item.label}</Label>
                                            <p className="text-xs text-slate-500">{item.desc}</p>
                                        </div>
                                        <Switch
                                            checked={talentUpdates[item.id as keyof typeof talentUpdates]}
                                            onCheckedChange={(checked) => setTalentUpdates(prev => ({ ...prev, [item.id]: checked }))}
                                            className="data-[state=checked]:bg-emerald-500"
                                        />
                                    </div>
                                ))}
                            </CardContent>
                        </Card>
                    </TabsContent>

                    {/* Account Settings */}
                    <TabsContent value="account" className="mt-6">
                        <Card className="bg-slate-900 border-slate-800 text-slate-200">
                            <CardHeader>
                                <CardTitle className="flex items-center gap-2 text-white">
                                    <Shield className="w-5 h-5 text-emerald-400" />
                                    Session Management
                                </CardTitle>
                                <CardDescription className="text-slate-400">
                                    Control your active sessions and sign out.
                                </CardDescription>
                            </CardHeader>
                            <CardContent className="space-y-6">
                                <div className="p-4 bg-slate-950 rounded-lg border border-slate-800">
                                    <h4 className="font-bold text-white mb-2">Current Session</h4>
                                    <div className="flex items-center gap-2 text-sm text-emerald-400">
                                        <div className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse" />
                                        Active now
                                    </div>
                                    <p className="text-xs text-slate-500 mt-2 font-mono">
                                        Location: San Francisco, US (IP: 192.168.x.x)
                                    </p>
                                </div>

                                <div className="pt-4 border-t border-slate-800">
                                    <Button
                                        variant="destructive"
                                        onClick={handleSignOut}
                                        className="w-full sm:w-auto gap-2 font-bold"
                                    >
                                        <LogOut className="w-4 h-4" />
                                        Sign Out of Scout Pro
                                    </Button>
                                </div>
                            </CardContent>
                        </Card>
                    </TabsContent>
                </Tabs>
            </div>
        </div>
    );
}
