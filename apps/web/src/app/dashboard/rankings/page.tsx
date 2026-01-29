import { Users, Globe, Trophy, Medal } from "lucide-react";

export default function RankingsPage() {
    return (
        <div className="p-8 space-y-8 min-h-screen bg-muted/5">
            <div className="flex items-center justify-between">
                <div>
                    <h1 className="text-3xl font-black tracking-tight">Global Rankings</h1>
                    <p className="text-muted-foreground">See where you stand among the world's best.</p>
                </div>
            </div>

            <div className="bg-card border rounded-3xl overflow-hidden shadow-sm">
                <div className="p-6 border-b bg-muted/20 flex items-center gap-4">
                    <div className="flex-1">
                        <h2 className="font-bold text-lg">Leading Athletes</h2>
                    </div>
                </div>
                <div className="divide-y">
                    {[1, 2, 3, 4, 5, 6, 7, 8, 9, 10].map((rank) => (
                        <div key={rank} className="p-4 flex items-center hover:bg-muted/50 transition-colors">
                            <div className="w-12 font-black text-muted-foreground text-center">#{rank}</div>
                            <div className="w-10 h-10 rounded-full bg-slate-200 mr-4" /> {/* Avatar Placeholder */}
                            <div className="flex-1">
                                <div className="font-bold">Athlete Name</div>
                                <div className="text-xs text-muted-foreground">Basketball • Point Guard</div>
                            </div>
                            <div className="font-mono font-bold text-primary">
                                {99 - rank * 0.5} Score
                            </div>
                        </div>
                    ))}
                </div>
            </div>
        </div>
    );
}
