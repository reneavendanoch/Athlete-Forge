"use client";

import { useState, useEffect } from "react";
import {
    Settings,
    Save,
    Power,
    ToggleLeft,
    ToggleRight,
    AlertTriangle,
    CheckCircle2,
    FlaskConical,
    ShieldCheck,
    Globe,
    RefreshCw
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Switch } from "@/components/ui/switch";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import {
    getPlatformSettings,
    updatePlatformSettings,
    toggleFeatureFlag,
    PlatformSettings
} from "@/app/actions/admin-settings";
import { seedProCareer } from "@/app/actions/seed-pro-data";
import { cn } from "@/lib/utils";

export default function SettingsPage() {
    const [settings, setSettings] = useState<PlatformSettings | null>(null);
    const [isLoading, setIsLoading] = useState(true);
    const [isSaving, setIsSaving] = useState(false);

    // Form Stats
    const [siteName, setSiteName] = useState("");
    const [supportEmail, setSupportEmail] = useState("");

    const loadData = async () => {
        setIsLoading(true);
        const data = await getPlatformSettings();
        setSettings(data);
        setSiteName(data.siteName);
        setSupportEmail(data.supportEmail);
        setIsLoading(false);
    };

    useEffect(() => {
        loadData();
    }, []);

    const handleSaveGeneral = async () => {
        setIsSaving(true);
        await updatePlatformSettings({ siteName, supportEmail });
        setIsSaving(false);
        alert("Settings saved successfully");
    };

    const handleToggleFlag = async (id: string, current: boolean) => {
        if (!settings) return;

        // Optimistic Update
        setSettings(prev => prev ? ({
            ...prev,
            featureFlags: prev.featureFlags.map(f => f.id === id ? { ...f, isEnabled: !current } : f)
        }) : null);

        await toggleFeatureFlag(id, !current);
    };

    const handleMaintenanceToggle = async (checked: boolean) => {
        if (checked && !confirm("WARNING: Enabling Maintenance Mode will block all non-admin users from accessing the site. Are you sure?")) {
            return;
        }

        // Optimistic Update
        setSettings(prev => prev ? ({ ...prev, maintenanceMode: checked }) : null);
        await updatePlatformSettings({ maintenanceMode: checked });
    };

    if (isLoading || !settings) {
        return (
            <div className="flex items-center justify-center h-screen animate-pulse">
                <div className="flex flex-col items-center gap-4">
                    <Settings className="w-10 h-10 text-muted-foreground spin-slow" />
                    <p className="text-muted-foreground font-medium">Loading Mission Control...</p>
                </div>
            </div>
        );
    }

    return (
        <div className="p-8 space-y-8 animate-in fade-in duration-700 pb-20 max-w-5xl mx-auto">
            <header className="flex flex-col md:flex-row md:items-center justify-between gap-4">
                <div>
                    <h1 className="text-3xl font-black text-foreground tracking-tight flex items-center gap-3">
                        <Settings className="w-8 h-8 text-primary" />
                        Platform Settings
                    </h1>
                    <p className="text-muted-foreground">Global configuration, feature flags, and emergency controls.</p>
                </div>
                <div className="flex items-center gap-2">
                    {settings.maintenanceMode && (
                        <span className="flex items-center gap-2 px-3 py-1 bg-red-500/10 text-red-500 rounded-full text-xs font-bold border border-red-500/20 animate-pulse">
                            <AlertTriangle className="w-3 h-3" /> Maintenance Mode Active
                        </span>
                    )}
                </div>
            </header>

            <Tabs defaultValue="general" className="w-full">
                <TabsList className="grid w-full grid-cols-3 lg:w-[400px]">
                    <TabsTrigger value="general">General</TabsTrigger>
                    <TabsTrigger value="features">Features</TabsTrigger>
                    <TabsTrigger value="danger">Danger Zone</TabsTrigger>
                </TabsList>

                {/* General Settings */}
                <TabsContent value="general" className="mt-6 space-y-6">
                    <div className="bg-card border border-border rounded-xl p-6 shadow-sm space-y-6">
                        <div className="space-y-4">
                            <h2 className="text-lg font-bold flex items-center gap-2">
                                <Globe className="w-5 h-5 text-muted-foreground" />
                                Basic Configuration
                            </h2>
                            <div className="grid gap-4">
                                <div className="grid gap-2">
                                    <Label htmlFor="siteName">Platform Name</Label>
                                    <Input
                                        id="siteName"
                                        value={siteName}
                                        onChange={(e) => setSiteName(e.target.value)}
                                        className="max-w-md"
                                    />
                                </div>
                                <div className="grid gap-2">
                                    <Label htmlFor="email">Support Email</Label>
                                    <Input
                                        id="email"
                                        type="email"
                                        value={supportEmail}
                                        onChange={(e) => setSupportEmail(e.target.value)}
                                        className="max-w-md"
                                    />
                                </div>
                            </div>
                        </div>

                        <div className="pt-4 border-t border-border flex justify-end">
                            <Button onClick={handleSaveGeneral} disabled={isSaving}>
                                {isSaving ? <RefreshCw className="w-4 h-4 mr-2 animate-spin" /> : <Save className="w-4 h-4 mr-2" />}
                                Save Changes
                            </Button>
                        </div>
                    </div>
                </TabsContent>

                {/* Feature Flags */}
                <TabsContent value="features" className="mt-6">
                    <div className="bg-card border border-border rounded-xl shadow-sm divide-y divide-border">
                        <div className="p-6">
                            <h2 className="text-lg font-bold flex items-center gap-2 mb-1">
                                <FlaskConical className="w-5 h-5 text-purple-500" />
                                Feature Flags
                            </h2>
                            <p className="text-sm text-muted-foreground">
                                Toggle beta features and experimental functionality.
                            </p>
                        </div>

                        {settings.featureFlags.map((flag) => (
                            <div key={flag.id} className="p-6 flex items-center justify-between hover:bg-muted/30 transition-colors">
                                <div className="space-y-1">
                                    <div className="flex items-center gap-2">
                                        <span className="font-bold text-foreground">{flag.label}</span>
                                        {flag.beta && (
                                            <span className="px-1.5 py-0.5 bg-purple-500/10 text-purple-500 text-[10px] font-bold uppercase rounded border border-purple-500/20">
                                                Beta
                                            </span>
                                        )}
                                    </div>
                                    <p className="text-sm text-muted-foreground">{flag.description}</p>
                                </div>
                                <Switch
                                    checked={flag.isEnabled}
                                    onCheckedChange={() => handleToggleFlag(flag.id, flag.isEnabled)}
                                />
                            </div>
                        ))}
                    </div>
                </TabsContent>

                {/* Danger Zone */}
                <TabsContent value="danger" className="mt-6">
                    <div className="border border-red-500/30 bg-red-500/5 rounded-xl divide-y divide-red-500/20">
                        <div className="p-6">
                            <h2 className="text-lg font-bold flex items-center gap-2 text-red-600 mb-1">
                                <AlertTriangle className="w-5 h-5" />
                                Emergency Controls
                            </h2>
                            <p className="text-sm text-red-600/80">
                                Actions here can disrupt the platform. Use with caution.
                            </p>
                        </div>

                        <div className="p-6 flex items-center justify-between">
                            <div className="space-y-1">
                                <div className="font-bold text-foreground">Maintenance Mode</div>
                                <p className="text-sm text-muted-foreground">
                                    Take the site offline for all non-admin users.
                                </p>
                            </div>
                            <Switch
                                checked={settings.maintenanceMode}
                                onCheckedChange={handleMaintenanceToggle}
                                className="data-[state=checked]:bg-red-500"
                            />
                        </div>

                        <div className="p-6 flex items-center justify-between opacity-50 pointer-events-none">
                            <div className="space-y-1">
                                <div className="font-bold text-foreground">Flush Database Cache</div>
                                <p className="text-sm text-muted-foreground">
                                    Clear all Redis keys. May cause performance spike.
                                </p>
                            </div>
                            <Button variant="destructive" size="sm">
                                Execute
                            </Button>
                        </div>

                        <div className="p-6 flex items-center justify-between">
                            <div className="space-y-1">
                                <div className="font-bold text-foreground">Seed Database</div>
                                <p className="text-sm text-muted-foreground">
                                    Populate the system with demo financial data (Contracts, Earnings, Expenses).
                                </p>
                            </div>
                            <Button
                                variant="outline"
                                size="sm"
                                onClick={async () => {
                                    if (confirm("This will add dummy data to your real database. Continue?")) {
                                        await seedProCareer();
                                        alert("Database seeded successfully!");
                                    }
                                }}
                            >
                                Run Seed Script
                            </Button>
                        </div>
                    </div>
                </TabsContent>
            </Tabs>
        </div>
    );
}
