import { CollaborationsModule } from "@/features/athlete/components/collaborations-module";

export default function CollaborationsPage() {
    return (
        <div className="min-h-screen p-6 space-y-8 animate-in fade-in duration-500">
            {/* Header */}
            <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
                <div>
                    <h1 className="text-3xl font-black tracking-tighter">Collaborations</h1>
                    <p className="text-muted-foreground">Manage brand deals, sponsorships, and partnership requests.</p>
                </div>
            </div>

            {/* Main Application */}
            <CollaborationsModule />
        </div>
    );
}
