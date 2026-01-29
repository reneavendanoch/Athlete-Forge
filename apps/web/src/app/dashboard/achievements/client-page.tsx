"use client";

import { AchievementManager } from "@/features/athlete/components/achievement-manager";
import { Trophy } from "lucide-react";

export default function AchievementsClientPage() {
    return (
        <div className="flex-1 space-y-8 p-8 pt-6">
            <div className="flex items-center justify-between space-y-2">
                <div className="flex items-center gap-3">
                    <div className="bg-yellow-500/10 p-2 rounded-lg">
                        <Trophy className="w-6 h-6 text-yellow-600" />
                    </div>
                    <div>
                        <h2 className="text-3xl font-bold tracking-tight">Achievement Vault</h2>
                        <p className="text-muted-foreground">Manage your career highlights, awards, and medals.</p>
                    </div>
                </div>
            </div>

            <AchievementManager />
        </div>
    );
}
