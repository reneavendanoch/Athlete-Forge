import { ContractsModule } from "@/features/athlete/components/contracts-module";

export default function ContractsPage() {
    return (
        <div className="min-h-screen p-6 space-y-8 animate-in fade-in duration-500">
            {/* Header */}
            <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
                <div>
                    <h1 className="text-3xl font-black tracking-tighter">Contracts & Valuation</h1>
                    <p className="text-muted-foreground">Track your professional journey, market value, and representation.</p>
                </div>
            </div>

            {/* Main Application */}
            <ContractsModule />
        </div>
    );
}
