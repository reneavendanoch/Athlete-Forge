import { StaffModule } from "@/features/athlete/components/staff-module";

export default function StaffPage() {
    return (
        <div className="min-h-screen p-6 space-y-8 animate-in fade-in duration-500">
            {/* Header */}
            <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
                <div>
                    <h1 className="text-3xl font-black tracking-tighter">Staff & Coaches</h1>
                    <p className="text-muted-foreground">Manage your training, medical, and performance team.</p>
                </div>
            </div>

            {/* Main Module */}
            <StaffModule />
        </div>
    );
}
