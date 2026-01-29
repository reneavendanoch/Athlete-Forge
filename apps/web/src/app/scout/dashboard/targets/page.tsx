
import { getScoutTargets } from "@/actions/scout";
import { redirect } from "next/navigation";
import { ScoutTargetsView } from "@/features/scout/components/scout-targets-view";

export const metadata = {
    title: "My Targets | ScoutPro",
    description: "Manage your active scout targets and pipeline."
};

export default async function ScoutTargetsPage() {
    let targets = [];
    try {
        targets = await getScoutTargets();
    } catch (error) {
        // Fallback to empty instead of redirecting
        targets = [];
    }

    return (
        <div className="min-h-screen bg-slate-950 text-white font-sans selection:bg-blue-500/30">
            <div className="container mx-auto px-4 py-8">
                <header className="mb-8">
                    <h1 className="text-3xl font-black tracking-tight mb-2">My Targets</h1>
                    <p className="text-slate-400">Manage your active recruitment pipeline and conversations.</p>
                </header>

                <ScoutTargetsView initialTargets={targets} />
            </div>
        </div>
    );
}
