import { ScoutsModule } from "@/features/athlete/components/scouts-module";

export default function ScoutsPage() {
    return (
        <div className="min-h-screen p-6 space-y-8 animate-in fade-in duration-500">
            {/* Header */}
            <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
                <div>
                    <h1 className="text-3xl font-black tracking-tighter">Scouts & Offers</h1>
                    <p className="text-muted-foreground">Manage transfer offers, trials, and club interest.</p>
                </div>
            </div>

            {/* Main Module */}
            <ScoutsModule />
        </div>
    );
}
