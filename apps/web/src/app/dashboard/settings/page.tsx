"use client";

import { SettingsModule } from "@/features/athlete/components/settings-module";

export default function SettingsPage() {
    return (
        <div className="min-h-screen p-6 space-y-8 animate-in fade-in duration-500">
            {/* Header */}
            <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
                <div>
                    <h1 className="text-3xl font-black tracking-tighter">Settings</h1>
                    <p className="text-muted-foreground">Manage your profile, account security, and team access.</p>
                </div>
            </div>

            {/* Main Module */}
            <SettingsModule />
        </div>
    );
}
