"use client";

import { useState } from "react";
import {
    Calendar as CalendarIcon,
    Stethoscope,
    Brain,
    Activity,
    ChevronRight,
    Clock,
    FileText,
    CheckCircle,
    AlertCircle,
    Clipboard,
    Users
} from "lucide-react";
import { cn } from "@/lib/utils";

// Mock Data
const PERIODIZATION_DATA = {
    macro: { title: "2025 Annual Plan", status: "Competition Phase", progress: 65 },
    meso: { title: "Power & Explosiveness Block", cycle: "Week 3 of 4", focus: "Plyometrics" },
    micro: [
        { day: "Mon", focus: "Strength - Lower Body", status: "completed" },
        { day: "Tue", focus: "Technical - Service", status: "completed" },
        { day: "Wed", focus: "Recovery / Physio", status: "active" },
        { day: "Thu", focus: "Strength - Upper Body", status: "pending" },
        { day: "Fri", focus: "Tactical - Scrimmage", status: "pending" },
        { day: "Sat", focus: "Match Day", status: "pending" },
        { day: "Sun", focus: "Rest", status: "pending" }
    ]
};

const MEDICAL_LOGS = [
    { id: 1, date: "Dec 20, 2024", type: "Physio", notes: "Right shoulder mobility work. Improved range by 5%.", status: "Completed", provider: "Dr. Smith" },
    { id: 2, date: "Dec 15, 2024", type: "Clinical Trial", notes: "Lactate Threshold Test. Results pending.", status: "Processing", provider: "Performance Lab" },
    { id: 3, date: "Dec 10, 2024", type: "Check-up", notes: "Routine mid-season physical. All clear.", status: "Completed", provider: "Dr. Chen" }
];

const MENTAL_SCORES = [
    { category: "Sleep Quality", score: 8.5, trend: "stable" },
    { category: "Stress Level", score: 3.2, trend: "improving" }, // Lower is better
    { category: "Focus/Clarity", score: 9.0, trend: "improving" },
    { category: "Mood", score: 8.0, trend: "stable" }
];

const TEAMMATES = [
    { id: 1, name: "Marcus Johnson", role: "Forward", sport: "Soccer", status: "Active", avatar: "https://ui.shadcn.com/avatars/01.png" },
    { id: 2, name: "Lucas Silva", role: "Midfielder", sport: "Soccer", status: "Injured", avatar: "https://ui.shadcn.com/avatars/03.png" },
    { id: 3, name: "James Wilson", role: "Defender", sport: "Soccer", status: "Active", avatar: "https://ui.shadcn.com/avatars/05.png" },
];

const CLUB_ROSTER = [
    { id: 101, name: "Sarah Jenkins", role: "Sprinter", sport: "Track & Field", division: "Pro Team", avatar: "https://ui.shadcn.com/avatars/04.png" },
    { id: 102, name: "Michael Chen", role: "Swimmer", sport: "Swimming", division: "Pro Team", avatar: "https://ui.shadcn.com/avatars/02.png" },
    { id: 103, name: "Jessica Wu", role: "Point Guard", sport: "Basketball", division: "Women's A", avatar: "https://ui.shadcn.com/avatars/01.png" },
    { id: 104, name: "David Miller", role: "Quarterback", sport: "Football", division: "Men's A", avatar: "https://ui.shadcn.com/avatars/03.png" },
    { id: 105, name: "Emma Thompson", role: "Goalkeeper", sport: "Soccer", division: "Women's A", avatar: "https://ui.shadcn.com/avatars/05.png" },
    { id: 106, name: "Robert Fox", role: "Pitcher", sport: "Baseball", division: "Men's A", avatar: "https://ui.shadcn.com/avatars/02.png" },
];

export function StaffModule() {
    const [activeTab, setActiveTab] = useState<'periodization' | 'medical' | 'mental' | 'directory'>('periodization');
    const [searchQuery, setSearchQuery] = useState("");

    const filteredRoster = CLUB_ROSTER.filter(p =>
        p.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
        p.sport.toLowerCase().includes(searchQuery.toLowerCase())
    );

    return (
        <div className="space-y-6 animate-in fade-in slide-in-from-bottom-4 duration-700">

            {/* KPI Overview */}
            <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
                <div onClick={() => setActiveTab('periodization')} className={cn("bg-card border rounded-2xl p-6 shadow-sm cursor-pointer transition-all hover:scale-[1.02]", activeTab === 'periodization' ? "ring-2 ring-primary border-primary" : "")}>
                    <div className="flex items-center gap-4">
                        <div className="p-3 bg-blue-500/10 text-blue-500 rounded-xl">
                            <CalendarIcon className="w-6 h-6" />
                        </div>
                        <div>
                            <p className="text-sm font-bold text-muted-foreground uppercase">Phase</p>
                            <h3 className="text-xl font-black">{PERIODIZATION_DATA.meso.title}</h3>
                        </div>
                    </div>
                </div>

                <div onClick={() => setActiveTab('medical')} className={cn("bg-card border rounded-2xl p-6 shadow-sm cursor-pointer transition-all hover:scale-[1.02]", activeTab === 'medical' ? "ring-2 ring-primary border-primary" : "")}>
                    <div className="flex items-center gap-4">
                        <div className="p-3 bg-green-500/10 text-green-500 rounded-xl">
                            <Stethoscope className="w-6 h-6" />
                        </div>
                        <div>
                            <p className="text-sm font-bold text-muted-foreground uppercase">Next Physio</p>
                            <h3 className="text-xl font-black">Tomorrow, 2:00 PM</h3>
                        </div>
                    </div>
                </div>

                <div onClick={() => setActiveTab('mental')} className={cn("bg-card border rounded-2xl p-6 shadow-sm cursor-pointer transition-all hover:scale-[1.02]", activeTab === 'mental' ? "ring-2 ring-primary border-primary" : "")}>
                    <div className="flex items-center gap-4">
                        <div className="p-3 bg-purple-500/10 text-purple-500 rounded-xl">
                            <Brain className="w-6 h-6" />
                        </div>
                        <div>
                            <p className="text-sm font-bold text-muted-foreground uppercase">Wellness Score</p>
                            <h3 className="text-xl font-black">8.5/10 (High)</h3>
                        </div>
                    </div>
                </div>

                <div onClick={() => setActiveTab('directory')} className={cn("bg-card border rounded-2xl p-6 shadow-sm cursor-pointer transition-all hover:scale-[1.02]", activeTab === 'directory' ? "ring-2 ring-primary border-primary" : "")}>
                    <div className="flex items-center gap-4">
                        <div className="p-3 bg-orange-500/10 text-orange-500 rounded-xl">
                            <Users className="w-6 h-6" />
                        </div>
                        <div>
                            <p className="text-sm font-bold text-muted-foreground uppercase">Club Roster</p>
                            <h3 className="text-xl font-black md:text-lg lg:text-xl">142 Athletes</h3>
                        </div>
                    </div>
                </div>
            </div>

            {/* Main Content Area */}
            <div className="bg-card border rounded-2xl shadow-xl overflow-hidden min-h-[500px]">

                {/* Periodization View */}
                {activeTab === 'periodization' && (
                    <div className="p-6 space-y-8 animate-in fade-in">
                        <div className="flex justify-between items-center">
                            <h2 className="text-2xl font-black flex items-center gap-2">
                                <Clipboard className="w-6 h-6 text-primary" />
                                Annual Plan & Periodization
                            </h2>
                            <button className="text-sm font-bold text-primary hover:underline">View Full Calendar</button>
                        </div>

                        {/* Macro Cycle Bar */}
                        <div className="bg-muted/30 rounded-xl p-6 border">
                            <div className="flex justify-between items-end mb-2">
                                <div>
                                    <h4 className="font-bold text-lg">{PERIODIZATION_DATA.macro.title}</h4>
                                    <p className="text-sm text-muted-foreground">Current: {PERIODIZATION_DATA.macro.status}</p>
                                </div>
                                <span className="font-mono font-bold text-primary">{PERIODIZATION_DATA.macro.progress}% Complete</span>
                            </div>
                            <div className="h-4 bg-background rounded-full overflow-hidden border">
                                <div className="h-full bg-primary w-[65%]" />
                            </div>
                        </div>

                        {/* Micro Cycle Grid */}
                        <div>
                            <h3 className="font-bold text-lg mb-4 flex items-center gap-2">
                                <Clock className="w-5 h-5" /> Current Microcycle (Weekly)
                            </h3>
                            <div className="grid grid-cols-1 md:grid-cols-7 gap-3">
                                {PERIODIZATION_DATA.micro.map((day, i) => (
                                    <div key={i} className={cn(
                                        "p-4 rounded-xl border flex flex-col gap-2 h-32",
                                        day.status === 'active' ? "bg-primary/5 border-primary shadow-sm" :
                                            day.status === 'completed' ? "bg-muted/50 opacity-70" : "bg-card"
                                    )}>
                                        <span className={cn("text-xs font-bold uppercase", day.status === 'active' ? "text-primary" : "text-muted-foreground")}>{day.day}</span>
                                        <p className="font-bold text-sm leading-tight">{day.focus}</p>
                                        <div className="mt-auto">
                                            {day.status === 'completed' && <CheckCircle className="w-4 h-4 text-green-500" />}
                                            {day.status === 'active' && <Activity className="w-4 h-4 text-primary animate-pulse" />}
                                        </div>
                                    </div>
                                ))}
                            </div>
                        </div>
                    </div>
                )}

                {/* Medical View */}
                {activeTab === 'medical' && (
                    <div className="p-6 space-y-6 animate-in fade-in">
                        <div className="flex justify-between items-center">
                            <h2 className="text-2xl font-black flex items-center gap-2">
                                <Stethoscope className="w-6 h-6 text-green-500" />
                                Medical & Physio
                            </h2>
                            <button className="bg-primary text-primary-foreground px-4 py-2 rounded-lg text-sm font-bold">Request Appointment</button>
                        </div>

                        <div className="divide-y">
                            {MEDICAL_LOGS.map((log) => (
                                <div key={log.id} className="py-4 flex flex-col md:flex-row gap-4 md:items-center justify-between hover:bg-muted/30 p-2 rounded-lg transition-colors">
                                    <div className="flex items-start gap-4">
                                        <div className={cn("p-2 rounded-lg", log.type === 'Physio' ? "bg-blue-500/10 text-blue-500" : "bg-orange-500/10 text-orange-500")}>
                                            <Activity className="w-5 h-5" />
                                        </div>
                                        <div>
                                            <h4 className="font-bold">{log.type} - {log.provider}</h4>
                                            <p className="text-sm text-foreground/80">{log.notes}</p>
                                            <span className="text-xs text-muted-foreground md:hidden">{log.date}</span>
                                        </div>
                                    </div>
                                    <div className="flex items-center gap-6">
                                        <span className="text-sm font-medium text-muted-foreground hidden md:block">{log.date}</span>
                                        <div className={cn("px-3 py-1 rounded-full text-xs font-bold uppercase",
                                            log.status === 'Completed' ? "bg-green-500/10 text-green-600" : "bg-yellow-500/10 text-yellow-600"
                                        )}>
                                            {log.status}
                                        </div>
                                    </div>
                                </div>
                            ))}
                        </div>
                    </div>
                )}

                {/* Mental Health View */}
                {activeTab === 'mental' && (
                    <div className="p-6 space-y-8 animate-in fade-in">
                        <div className="flex justify-between items-center">
                            <h2 className="text-2xl font-black flex items-center gap-2">
                                <Brain className="w-6 h-6 text-purple-500" />
                                Mental Performance
                            </h2>
                            <button className="bg-muted hover:bg-muted/80 px-4 py-2 rounded-lg text-sm font-bold">Take Assessment</button>
                        </div>

                        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                            <div className="bg-muted/20 p-6 rounded-2xl border">
                                <h3 className="font-bold mb-6">Current Wellness Status</h3>
                                <div className="space-y-6">
                                    {MENTAL_SCORES.map((item, i) => (
                                        <div key={i}>
                                            <div className="flex justify-between mb-2 text-sm font-medium">
                                                <span>{item.category}</span>
                                                <span className="font-bold">{item.score}/10</span>
                                            </div>
                                            <div className="h-2 bg-muted rounded-full overflow-hidden">
                                                <div
                                                    className={cn("h-full rounded-full", item.score > 7 ? "bg-green-500" : item.score > 4 ? "bg-yellow-500" : "bg-red-500")}
                                                    style={{ width: `${item.score * 10}%` }}
                                                />
                                            </div>
                                        </div>
                                    ))}
                                </div>
                            </div>

                            <div className="bg-muted/20 p-6 rounded-2xl border flex flex-col justify-center items-center text-center space-y-4">
                                <div className="w-16 h-16 bg-purple-500/10 text-purple-600 rounded-full flex items-center justify-center">
                                    <Brain className="w-8 h-8" />
                                </div>
                                <h3 className="font-bold text-xl">Daily Check-in</h3>
                                <p className="text-muted-foreground text-sm max-w-xs">
                                    Tracking your mental state is just as important as your physical training.
                                </p>
                                <button className="w-full max-w-xs bg-purple-600 text-white font-bold py-3 rounded-xl hover:bg-purple-700 transition-colors">
                                    Start Daily Check-in
                                </button>
                            </div>
                        </div>
                    </div>
                )}

                {/* Directory / Teammates View */}
                {activeTab === 'directory' && (
                    <div className="p-6 space-y-8 animate-in fade-in">

                        {/* My Squad Section */}
                        <div className="space-y-4">
                            <div className="flex justify-between items-center">
                                <h2 className="text-2xl font-black flex items-center gap-2">
                                    <Users className="w-6 h-6 text-orange-500" />
                                    My Squad
                                </h2>
                            </div>
                            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                                {TEAMMATES.map((mate) => (
                                    <div key={mate.id} className="bg-muted/20 border rounded-xl p-4 flex items-center gap-4 hover:bg-muted/40 transition-colors cursor-pointer">
                                        <div className="size-12 rounded-full overflow-hidden border-2 border-background">
                                            <img src={mate.avatar} alt={mate.name} className="w-full h-full object-cover" />
                                        </div>
                                        <div>
                                            <h3 className="font-bold text-sm">{mate.name}</h3>
                                            <p className="text-xs text-muted-foreground">{mate.role} • {mate.sport}</p>
                                            <span className={cn("text-[10px] font-bold px-1.5 py-0.5 rounded uppercase mt-1 inline-block",
                                                mate.status === 'Active' ? "bg-green-500/10 text-green-600" : "bg-red-500/10 text-red-600"
                                            )}>
                                                {mate.status}
                                            </span>
                                        </div>
                                    </div>
                                ))}
                            </div>
                        </div>

                        {/* Search & Roster */}
                        <div className="space-y-4 border-t pt-8">
                            <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
                                <div>
                                    <h3 className="font-bold text-lg">Club Roster</h3>
                                    <p className="text-sm text-muted-foreground">Find athletes and staff across the institution.</p>
                                </div>
                                <div className="relative w-full md:w-64">
                                    <input
                                        type="text"
                                        placeholder="Search name, sport..."
                                        value={searchQuery}
                                        onChange={(e) => setSearchQuery(e.target.value)}
                                        className="w-full bg-background border rounded-lg pl-9 pr-4 py-2 text-sm focus:ring-2 focus:ring-primary/20 outline-none"
                                    />
                                    <Users className="absolute left-3 top-2.5 w-4 h-4 text-muted-foreground" />
                                </div>
                            </div>

                            <div className="bg-muted/10 border rounded-xl overflow-hidden">
                                <div className="grid grid-cols-12 gap-4 p-4 border-b bg-muted/30 text-xs font-bold text-muted-foreground uppercase">
                                    <div className="col-span-5 md:col-span-4">Athlete</div>
                                    <div className="col-span-4 md:col-span-3">Sport</div>
                                    <div className="col-span-3 md:col-span-3">Division</div>
                                    <div className="col-span-0 md:col-span-2 hidden md:block text-right">Action</div>
                                </div>
                                <div className="divide-y relative max-h-[400px] overflow-y-auto">
                                    {filteredRoster.map((person) => (
                                        <div key={person.id} className="grid grid-cols-12 gap-4 p-4 items-center hover:bg-muted/20 transition-colors group">
                                            <div className="col-span-5 md:col-span-4 flex items-center gap-3">
                                                <div className="size-8 rounded-full overflow-hidden bg-muted">
                                                    <img src={person.avatar} alt={person.name} className="w-full h-full object-cover" />
                                                </div>
                                                <div>
                                                    <p className="font-bold text-sm leading-tight">{person.name}</p>
                                                    <p className="text-[10px] text-muted-foreground md:hidden">{person.role}</p>
                                                </div>
                                            </div>
                                            <div className="col-span-4 md:col-span-3 text-sm flex items-center gap-2">
                                                <span className="truncate">{person.sport}</span>
                                            </div>
                                            <div className="col-span-3 md:col-span-3 text-sm">
                                                <span className="bg-primary/5 text-primary px-2 py-0.5 rounded text-xs font-bold whitespace-nowrap">{person.division}</span>
                                            </div>
                                            <div className="col-span-0 md:col-span-2 hidden md:flex justify-end opacity-0 group-hover:opacity-100 transition-opacity">
                                                <button className="text-xs font-bold text-primary hover:underline">View Profile</button>
                                            </div>
                                        </div>
                                    ))}
                                    {filteredRoster.length === 0 && (
                                        <div className="p-8 text-center text-muted-foreground text-sm">
                                            No athletes found matching "{searchQuery}"
                                        </div>
                                    )}
                                </div>
                            </div>
                        </div>
                    </div>
                )}

            </div>
        </div>
    );
}
