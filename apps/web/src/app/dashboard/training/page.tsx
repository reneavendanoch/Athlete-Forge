import { TrainingForge } from "@/features/athlete/components/training-forge";
import { BiometricHub } from "@/features/athlete/components/biometric-hub";
import { Activity } from "lucide-react";
import { PhysiologyScoreboard } from "@/features/athlete/components/physiology-scoreboard";

export default function TrainingPage() {
    return (
        <div className="p-4 md:p-8 space-y-8 min-h-screen bg-muted/5">
            {/* Header */}
            <div>
                <h1 className="text-3xl font-black tracking-tight text-foreground">Training Command Center</h1>
                <p className="text-muted-foreground">Log sessions, sync biometrics, and optimize your physical performance.</p>
            </div>

            {/* Scoreboard Hero */}
            <PhysiologyScoreboard />

            <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
                {/* Main Column: The Forge (Training Log & Live Tracker) */}
                <div className="lg:col-span-2 space-y-6">
                    <TrainingForge />
                </div>

                {/* Right Column: Settings & Integrations */}
                <div className="space-y-6">
                    {/* Biometrics App Connections */}
                    <BiometricHub />
                </div>
            </div>
        </div>
    );
}
