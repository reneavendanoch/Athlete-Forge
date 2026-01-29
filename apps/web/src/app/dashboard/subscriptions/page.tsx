import { SubscriptionsModule } from "@/features/athlete/components/subscriptions-module";

export default function SubscriptionsPage() {
    return (
        <div className="min-h-screen p-6 space-y-8 animate-in fade-in duration-500">
            {/* Header */}
            <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
                <div>
                    <h1 className="text-3xl font-black tracking-tighter">Financials commands</h1>
                    <p className="text-muted-foreground">Comprehensive financial overview including income, expenses, and assets.</p>
                </div>
            </div>

            {/* Main Application */}
            <SubscriptionsModule />
        </div>
    );
}
