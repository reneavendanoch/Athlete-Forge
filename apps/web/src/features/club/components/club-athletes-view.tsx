import { Badge } from "@/components/ui/badge";
import { cn } from "@/lib/utils";
import { Search, Filter, MoreHorizontal, ArrowUpRight, ArrowDownRight, Activity, Percent } from "lucide-react";

export function ClubAthletesView() {
    // Mock Data for Club Athletes
    const ATHLETES = [
        { id: 1, name: "Marcus Rashford", position: "Forward", status: "Healthy", avatar: "https://i.pravatar.cc/150?u=marcus", performance: 92, trend: "up", condition: 98 },
        { id: 2, name: "Bruno Fernandes", position: "Midfielder", status: "Healthy", avatar: "https://i.pravatar.cc/150?u=bruno", performance: 88, trend: "stable", condition: 94 },
        { id: 3, name: "Luke Shaw", position: "Defender", status: "Injured", avatar: "https://i.pravatar.cc/150?u=luke", performance: 75, trend: "down", condition: 60 },
        { id: 4, name: "Alejandro Garnacho", position: "Winger", status: "Healthy", avatar: "https://i.pravatar.cc/150?u=alejandro", performance: 95, trend: "up", condition: 99 },
        { id: 5, name: "Kobbie Mainoo", position: "Midfielder", status: "Healthy", avatar: "https://i.pravatar.cc/150?u=kobbie", performance: 89, trend: "up", condition: 92 },
        { id: 6, name: "Lisandro Martinez", position: "Defender", status: "Training", avatar: "https://i.pravatar.cc/150?u=lisandro", performance: 82, trend: "stable", condition: 85 },
        { id: 7, name: "Rasmus Hojlund", position: "Striker", status: "Recovery", avatar: "https://i.pravatar.cc/150?u=rasmus", performance: 78, trend: "down", condition: 70 },
        { id: 8, name: "Andre Onana", position: "Goalkeeper", status: "Healthy", avatar: "https://i.pravatar.cc/150?u=andre", performance: 85, trend: "stable", condition: 96 },
    ];

    return (
        <div className="space-y-6 animate-in fade-in slide-in-from-bottom-4 duration-500">
            {/* Header / Actions */}
            <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
                <div>
                    <h2 className="text-2xl font-bold tracking-tight">Squad Directory</h2>
                    <p className="text-muted-foreground">Manage athlete profiles, medical status, and assignments.</p>
                </div>
                <div className="flex items-center gap-2 w-full md:w-auto">
                    <div className="relative flex-1 md:w-64">
                        <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
                        <input
                            type="text"
                            placeholder="Search athletes..."
                            className="w-full bg-background border border-border rounded-xl pl-10 pr-4 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-primary/20"
                        />
                    </div>
                    <button className="p-2 border border-border rounded-xl hover:bg-muted transition-colors">
                        <Filter className="w-4 h-4 text-muted-foreground" />
                    </button>
                    <button className="bg-primary text-primary-foreground text-sm font-bold px-4 py-2 rounded-xl hover:bg-primary/90 transition-colors shadow-lg shadow-primary/25">
                        Add Athlete
                    </button>
                </div>
            </div>

            {/* Grid */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4">
                {ATHLETES.map((athlete) => (
                    <div key={athlete.id} className="group relative bg-card/50 backdrop-blur-sm border hover:border-primary/50 transition-all duration-300 rounded-2xl overflow-hidden shadow-sm hover:shadow-md cursor-pointer">
                        {/* Status Line */}
                        <div className={cn(
                            "h-1.5 w-full",
                            athlete.status === "Healthy" ? "bg-emerald-500" :
                                athlete.status === "Injured" ? "bg-red-500" :
                                    athlete.status === "Recovery" ? "bg-orange-500" : "bg-blue-500"
                        )} />

                        <div className="p-5">
                            <div className="flex items-start justify-between mb-4">
                                <div className="flex items-center gap-3">
                                    <div className="relative">
                                        <img src={athlete.avatar} alt={athlete.name} className="w-12 h-12 rounded-full border-2 border-background shadow-sm" />
                                        <div className={cn(
                                            "absolute -bottom-1 -right-1 w-4 h-4 rounded-full border-2 border-background",
                                            athlete.status === "Healthy" ? "bg-emerald-500" :
                                                athlete.status === "Injured" ? "bg-red-500" :
                                                    athlete.status === "Recovery" ? "bg-orange-500" : "bg-blue-500"
                                        )} title={athlete.status} />
                                    </div>
                                    <div>
                                        <h3 className="font-bold text-base leading-none mb-1 group-hover:text-primary transition-colors">{athlete.name}</h3>
                                        <span className="text-xs text-muted-foreground font-medium bg-muted/50 px-2 py-0.5 rounded-md">{athlete.position}</span>
                                    </div>
                                </div>
                                <button className="text-muted-foreground hover:text-foreground">
                                    <MoreHorizontal className="w-5 h-5" />
                                </button>
                            </div>

                            {/* Metrics */}
                            <div className="grid grid-cols-2 gap-3 mb-4">
                                <div className="bg-muted/30 rounded-xl p-3 border border-border/50">
                                    <div className="flex items-center gap-1.5 mb-1">
                                        <Activity className="w-3.5 h-3.5 text-blue-500" />
                                        <span className="text-[10px] uppercase font-bold text-muted-foreground">Form</span>
                                    </div>
                                    <div className="flex items-end gap-1">
                                        <span className="text-xl font-black">{athlete.performance}</span>
                                        {athlete.trend === 'up' && <ArrowUpRight className="w-4 h-4 text-emerald-500 mb-1" />}
                                        {athlete.trend === 'down' && <ArrowDownRight className="w-4 h-4 text-red-500 mb-1" />}
                                    </div>
                                </div>
                                <div className="bg-muted/30 rounded-xl p-3 border border-border/50">
                                    <div className="flex items-center gap-1.5 mb-1">
                                        <Percent className="w-3.5 h-3.5 text-emerald-500" />
                                        <span className="text-[10px] uppercase font-bold text-muted-foreground">Cond.</span>
                                    </div>
                                    <div className="flex items-end gap-1">
                                        <span className="text-xl font-black">{athlete.condition}%</span>
                                    </div>
                                </div>
                            </div>

                            <div className="flex items-center justify-between text-xs font-medium text-muted-foreground pt-3 border-t border-dashed">
                                <span>Last Session</span>
                                <span className="text-foreground">Today, 10:00 AM</span>
                            </div>
                        </div>
                    </div>
                ))}
            </div>
        </div>
    );
}
