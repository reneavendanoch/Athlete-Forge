import { Activity, Zap, TrendingUp, Brain } from "lucide-react";

export default function AnalyticsPage() {
    return (
        <div className="p-8 space-y-8 min-h-screen bg-muted/5">
            <div className="flex items-center justify-between">
                <div>
                    <h1 className="text-3xl font-black tracking-tight">Analytics & Performance</h1>
                    <p className="text-muted-foreground">Deep dive into your athlete metrics.</p>
                </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
                {[
                    { title: "Total Score", value: "88.5", icon: Activity, color: "text-primary" },
                    { title: "Match Impact", value: "High", icon: Zap, color: "text-amber-500" },
                    { title: "Training Consistency", value: "94%", icon: TrendingUp, color: "text-emerald-500" },
                    { title: "Tactical IQ", value: "Elite", icon: Brain, color: "text-purple-500" },
                ].map((stat) => (
                    <div key={stat.title} className="bg-card border rounded-3xl p-6 shadow-sm flex flex-col justify-between h-32">
                        <div className="flex justify-between items-start">
                            <div className="text-sm font-bold text-muted-foreground uppercase tracking-wider">{stat.title}</div>
                            <stat.icon className={`w-5 h-5 ${stat.color}`} />
                        </div>
                        <div className="text-3xl font-black">{stat.value}</div>
                    </div>
                ))}
            </div>

            <div className="bg-card border rounded-3xl p-8 text-center py-20 shadow-sm">
                <div className="max-w-md mx-auto">
                    <Activity className="w-16 h-16 text-muted-foreground/20 mx-auto mb-4" />
                    <h2 className="text-xl font-bold mb-2">Detailed Analytics Coming Soon</h2>
                    <p className="text-muted-foreground">
                        We are currently aggregating data from your Passport and Performance Logs.
                        Check back shortly for granular breakdowns.
                    </p>
                </div>
            </div>
        </div>
    );
}
