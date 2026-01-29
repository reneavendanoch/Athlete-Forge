import { useState } from "react";
import { Badge } from "@/components/ui/badge";
import { cn } from "@/lib/utils";
import {
    TrendingUp, TrendingDown, Users, Calendar,
    ChevronLeft, ChevronRight, AlertCircle, FileText,
    CheckCircle2, XCircle, Minus, Trophy, Target
} from "lucide-react";

// --- Mock Data ---

const MATCH_RESULTS = [
    { id: 1, date: "Oct 24", opponent: "Real Madrid", result: "W", score: "3-1", competition: "Champions League", home: true },
    { id: 2, date: "Oct 28", opponent: "Man City", result: "D", score: "2-2", competition: "Premier League", home: false },
    { id: 3, date: "Nov 02", opponent: "Chelsea", result: "W", score: "1-0", competition: "Premier League", home: true },
    { id: 4, date: "Nov 05", opponent: "Bayern Munich", result: "L", score: "0-2", competition: "Champions League", home: false },
    { id: 5, date: "Nov 09", opponent: "Arsenal", result: "W", score: "2-1", competition: "Premier League", home: true },
];

const TEAM_RANKINGS = [
    { team: "First Team", league: "Premier League", position: 3, prevPosition: 5, points: 24, trend: "up" },
    { team: "U23 Reserves", league: "PL 2", position: 1, prevPosition: 1, points: 28, trend: "stable" },
    { team: "U18 Academy", league: "U18 PL", position: 4, prevPosition: 6, points: 18, trend: "up" },
    { team: "Women's First Team", league: "WSL", position: 2, prevPosition: 2, points: 22, trend: "stable" },
];

const EXPIRING_CONTRACTS = [
    { id: 101, name: "Christian Eriksen", position: "Midfielder", expiry: "Jun 2025", monthsLeft: 6, status: "Critical", avatar: "https://i.pravatar.cc/150?u=eriksen" },
    { id: 102, name: "Jonny Evans", position: "Defender", expiry: "Jun 2025", monthsLeft: 6, status: "Critical", avatar: "https://i.pravatar.cc/150?u=evans" },
    { id: 103, name: "Harry Maguire", position: "Defender", expiry: "Jun 2026", monthsLeft: 18, status: "Watch", avatar: "https://i.pravatar.cc/150?u=harry" },
    { id: 104, name: "Amad Diallo", position: "Winger", expiry: "Jun 2025", monthsLeft: 6, status: "Critical", avatar: "https://i.pravatar.cc/150?u=amad" },
    { id: 105, name: "Tom Heaton", position: "Goalkeeper", expiry: "Jun 2025", monthsLeft: 6, status: "Discussing", avatar: "https://i.pravatar.cc/150?u=tom" },
];

export function ClubOverview() {
    const [selectedTeam, setSelectedTeam] = useState("First Team");

    return (
        <div className="space-y-8 animate-in fade-in slide-in-from-bottom-4 duration-500">

            {/* --- TOP ROW: PERFORMANCE & RESULTS --- */}
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">

                {/* 1. Recent Form & Results */}
                <div className="lg:col-span-2 bg-card/50 backdrop-blur-sm border rounded-3xl p-6 shadow-sm">
                    <div className="flex items-center justify-between mb-6">
                        <div>
                            <h2 className="text-xl font-bold flex items-center gap-2">
                                <ActivityIcon className="w-5 h-5 text-primary" />
                                Season Pulse
                            </h2>
                            <p className="text-sm text-muted-foreground">Match results and competition tracking.</p>
                        </div>
                        <div className="flex items-center bg-muted/50 rounded-lg p-1">
                            {['First Team', 'U23', 'Women'].map(team => (
                                <button
                                    key={team}
                                    onClick={() => setSelectedTeam(team)}
                                    className={cn(
                                        "px-3 py-1.5 text-xs font-bold rounded-md transition-all",
                                        selectedTeam === team ? "bg-background shadow-sm text-foreground" : "text-muted-foreground hover:text-foreground"
                                    )}
                                >
                                    {team}
                                </button>
                            ))}
                        </div>
                    </div>

                    <div className="space-y-6">
                        {/* Results Timeline */}
                        <div className="flex items-center justify-between gap-2 overflow-x-auto pb-2 scrollbar-hide">
                            <button className="p-2 rounded-full hover:bg-muted text-muted-foreground hover:text-foreground transition-colors">
                                <ChevronLeft className="w-5 h-5" />
                            </button>
                            {MATCH_RESULTS.map((match) => (
                                <div key={match.id} className="flex flex-col items-center gap-2 min-w-[100px] group cursor-pointer">
                                    <span className="text-[10px] font-bold text-muted-foreground uppercase">{match.date}</span>
                                    <div className={cn(
                                        "w-12 h-12 rounded-full flex items-center justify-center font-black text-sm border-2 transition-transform group-hover:scale-110 shadow-sm",
                                        match.result === 'W' ? "bg-emerald-500/10 border-emerald-500/50 text-emerald-600" :
                                            match.result === 'D' ? "bg-orange-500/10 border-orange-500/50 text-orange-600" :
                                                "bg-red-500/10 border-red-500/50 text-red-600"
                                    )}>
                                        {match.score}
                                    </div>
                                    <div className="flex flex-col items-center">
                                        <span className="text-xs font-bold leading-tight truncate w-full text-center">{match.opponent}</span>
                                        <span className="text-[9px] text-muted-foreground">{match.home ? '(H)' : '(A)'}</span>
                                    </div>
                                </div>
                            ))}
                            <div className="h-px bg-border flex-1 mx-4 border-t border-dashed border-border" />
                            <div className="flex flex-col items-center gap-2 min-w-[100px] opacity-60">
                                <span className="text-[10px] font-bold text-muted-foreground uppercase">Nov 23</span>
                                <div className="w-12 h-12 rounded-full flex items-center justify-center font-bold text-xs bg-muted border-2 border-dashed border-muted-foreground/30">
                                    VS
                                </div>
                                <span className="text-xs font-bold">Liverpool</span>
                            </div>
                            <button className="p-2 rounded-full hover:bg-muted text-muted-foreground hover:text-foreground transition-colors">
                                <ChevronRight className="w-5 h-5" />
                            </button>
                        </div>

                        {/* Stats Summary */}
                        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mt-4">
                            <div className="bg-background/50 rounded-xl p-4 border flex flex-col items-center text-center">
                                <span className="text-xs font-bold text-muted-foreground uppercase">Goals Scored</span>
                                <span className="text-2xl font-black text-foreground">24</span>
                                <span className="text-[10px] text-emerald-500 flex items-center font-bold"><TrendingUp className="w-3 h-3 mr-1" /> +12%</span>
                            </div>
                            <div className="bg-background/50 rounded-xl p-4 border flex flex-col items-center text-center">
                                <span className="text-xs font-bold text-muted-foreground uppercase">Conceded</span>
                                <span className="text-2xl font-black text-foreground">11</span>
                                <span className="text-[10px] text-emerald-500 flex items-center font-bold"><TrendingDown className="w-3 h-3 mr-1" /> -5%</span>
                            </div>
                            <div className="bg-background/50 rounded-xl p-4 border flex flex-col items-center text-center">
                                <span className="text-xs font-bold text-muted-foreground uppercase">xG Perf.</span>
                                <span className="text-2xl font-black text-foreground">+4.2</span>
                                <span className="text-[10px] text-emerald-500 flex items-center font-bold">Overperforming</span>
                            </div>
                            <div className="bg-background/50 rounded-xl p-4 border flex flex-col items-center text-center">
                                <span className="text-xs font-bold text-muted-foreground uppercase">Att. (Avg)</span>
                                <span className="text-2xl font-black text-foreground">73.5k</span>
                                <span className="text-[10px] text-muted-foreground font-bold">Sold Out</span>
                            </div>
                        </div>
                    </div>
                </div>

                {/* 2. League Standings / Teams Eco View */}
                <div className="bg-card/50 backdrop-blur-sm border rounded-3xl p-6 shadow-sm flex flex-col">
                    <h2 className="text-xl font-bold flex items-center gap-2 mb-6">
                        <Trophy className="w-5 h-5 text-amber-500" />
                        Club Competitions
                    </h2>
                    <div className="space-y-4 flex-1">
                        {TEAM_RANKINGS.map((ranking, idx) => (
                            <div key={idx} className="flex items-center justify-between p-3 bg-background/50 border rounded-xl hover:border-primary/50 transition-colors cursor-pointer group">
                                <div className="flex items-center gap-3">
                                    <div className="w-8 h-8 rounded-lg bg-primary/10 flex items-center justify-center font-black text-primary text-sm">
                                        {ranking.position}
                                    </div>
                                    <div>
                                        <div className="font-bold text-sm group-hover:text-primary transition-colors">{ranking.team}</div>
                                        <div className="text-[10px] font-bold text-muted-foreground uppercase">{ranking.league}</div>
                                    </div>
                                </div>
                                <div className="flex items-center gap-3">
                                    <span className="font-black text-lg">{ranking.points} <span className="text-[10px] font-medium text-muted-foreground">pts</span></span>
                                    {ranking.trend === 'up' && <TrendingUp className="w-4 h-4 text-emerald-500" />}
                                    {ranking.trend === 'down' && <TrendingDown className="w-4 h-4 text-red-500" />}
                                    {ranking.trend === 'stable' && <Minus className="w-4 h-4 text-muted-foreground" />}
                                </div>
                            </div>
                        ))}
                    </div>
                    <button className="mt-4 w-full py-2 bg-muted/50 hover:bg-muted text-xs font-bold uppercase rounded-lg transition-colors">
                        View Unified Table
                    </button>
                </div>
            </div>

            {/* --- BOTTOM ROW: CONTRACTS & MANAGEMENT --- */}
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">

                {/* 3. Contract Situation */}
                <div className="bg-card/50 backdrop-blur-sm border rounded-3xl p-6 shadow-sm">
                    <div className="flex items-center justify-between mb-6">
                        <div>
                            <h2 className="text-xl font-bold flex items-center gap-2">
                                <FileText className="w-5 h-5 text-blue-500" />
                                Contract Alerts
                            </h2>
                            <p className="text-sm text-muted-foreground">Players approaching end of contract.</p>
                        </div>
                        <div className="flex items-center gap-2">
                            <span className="flex items-center text-xs font-bold text-red-500 bg-red-500/10 px-2 py-1 rounded-md">
                                <AlertCircle className="w-3 h-3 mr-1" /> 3 Critical
                            </span>
                        </div>
                    </div>

                    <div className="space-y-1">
                        <div className="grid grid-cols-12 text-[10px] font-bold text-muted-foreground uppercase px-3 py-2">
                            <div className="col-span-5">Athlete</div>
                            <div className="col-span-3">Expiry</div>
                            <div className="col-span-2">Time Left</div>
                            <div className="col-span-2 text-right">Action</div>
                        </div>
                        {EXPIRING_CONTRACTS.map((contract) => (
                            <div key={contract.id} className="grid grid-cols-12 items-center px-3 py-3 hover:bg-muted/50 rounded-xl transition-colors border border-transparent hover:border-border/50 group">
                                <div className="col-span-5 flex items-center gap-3">
                                    <img src={contract.avatar} alt={contract.name} className="w-8 h-8 rounded-full bg-muted" />
                                    <div className="space-y-0.5">
                                        <div className="text-sm font-bold leading-none group-hover:text-primary transition-colors">{contract.name}</div>
                                        <div className="text-[10px] text-muted-foreground">{contract.position}</div>
                                    </div>
                                </div>
                                <div className="col-span-3 text-sm font-medium">{contract.expiry}</div>
                                <div className="col-span-2">
                                    <span className={cn(
                                        "text-xs font-bold px-2 py-1 rounded-md",
                                        contract.monthsLeft <= 6 ? "bg-red-500/10 text-red-600" : "bg-orange-500/10 text-orange-600"
                                    )}>
                                        {contract.monthsLeft} Mo
                                    </span>
                                </div>
                                <div className="col-span-2 flex items-center justify-end gap-1">
                                    {contract.status === 'Discussing' ? (
                                        <span className="text-[10px] font-bold bg-blue-500/10 text-blue-600 px-2 py-1 rounded-md">Pending</span>
                                    ) : (
                                        <button className="text-xs font-bold bg-primary text-primary-foreground px-3 py-1.5 rounded-lg hover:bg-primary/90 shadow-sm shadow-primary/20">
                                            Renew
                                        </button>
                                    )}
                                </div>
                            </div>
                        ))}
                    </div>
                </div>

                {/* 4. Quick Actions / Management */}
                <div className="grid grid-cols-2 gap-4">
                    <div className="bg-gradient-to-br from-indigo-500/5 to-purple-500/5 border rounded-3xl p-6 flex flex-col justify-between hover:border-indigo-500/30 transition-all cursor-pointer group">
                        <div className="w-12 h-12 rounded-2xl bg-indigo-500/10 flex items-center justify-center mb-4 group-hover:scale-110 transition-transform">
                            <Target className="w-6 h-6 text-indigo-500" />
                        </div>
                        <div>
                            <h3 className="text-lg font-bold mb-1">Scouting Shortlist</h3>
                            <p className="text-sm text-muted-foreground mb-4">45 Active Targets identified for Summer Window.</p>
                            <span className="text-xs font-bold text-indigo-500 uppercase tracking-wider group-hover:underline">Manage Targets -&gt;</span>
                        </div>
                    </div>

                    <div className="bg-gradient-to-br from-emerald-500/5 to-teal-500/5 border rounded-3xl p-6 flex flex-col justify-between hover:border-emerald-500/30 transition-all cursor-pointer group">
                        <div className="w-12 h-12 rounded-2xl bg-emerald-500/10 flex items-center justify-center mb-4 group-hover:scale-110 transition-transform">
                            <Users className="w-6 h-6 text-emerald-500" />
                        </div>
                        <div>
                            <h3 className="text-lg font-bold mb-1">Staff Reviews</h3>
                            <p className="text-sm text-muted-foreground mb-4">Annual performance reviews pending for 3 coaches.</p>
                            <span className="text-xs font-bold text-emerald-500 uppercase tracking-wider group-hover:underline">Start Review -&gt;</span>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
}

// Helper utility for missing icon
function ActivityIcon({ className }: { className?: string }) {
    return (
        <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={className}><path d="M22 12h-4l-3 9L9 3l-3 9H2" /></svg>
    )
}
