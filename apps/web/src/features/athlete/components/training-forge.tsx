"use client";

import { useState, useEffect } from "react";
import { Play, Square, Timer, Flame, Dumbbell, History, Trophy, Activity, Calendar, Zap, Watch, Smartphone, ChevronLeft, ChevronRight, Plus, RefreshCcw, Loader2 } from "lucide-react";
import { Select, SelectContent, SelectGroup, SelectItem, SelectLabel, SelectTrigger, SelectValue } from "@/components/ui/select";
import { cn } from "@/lib/utils";

// Mock History Data - Moved to state

const ACTIVITY_CATEGORIES = {
    "Sports": [
        "Volleyball", "Basketball", "Football", "Soccer", "Tennis", "Rugby", "Cricket", "Baseball", "Hockey", "Golf"
    ],
    "Gym & Resistance": [
        "Strength Training", "Powerlifting", "CrossFit", "Bodybuilding", "Calisthenics", "Olympic Lifting", "HIIT"
    ],
    "Cardio & Endurance": [
        "Running", "Cycling", "Swimming", "Rowing", "Elliptical", "Jump Rope", "Hiking"
    ],
    "Track & Field": [
        "Sprints", "Hurdles", "Long Jump", "High Jump", "Javelin", "Shot Put", "Decathlon"
    ],
    "Recovery & Mobility": [
        "Yoga", "Pilates", "Stretching", "Foam Rolling", "Massage", "Meditation"
    ],
    "Skills & Drills": [
        "Technical Training", "Tactical Analysis", "Speed & Agility", "Plyometrics"
    ]
};

const MiniSparkline = ({ data }: { data: number[] }) => {
    const height = 64; // Significantly larger height
    const width = 200; // Will scale via SVG viewBox
    const max = Math.max(...data);
    const min = Math.min(...data);
    const range = max - min || 1;

    // Calculate points
    const points = data.map((val, i) => {
        const x = (i / (data.length - 1)) * width;
        const y = height - ((val - min) / range) * height; // Invert Y
        return `${x},${y}`;
    }).join(' ');

    return (
        <div className="w-full h-16 mt-2 relative group/chart cursor-crosshair">
            <svg viewBox={`0 0 ${width} ${height + 14}`} className="w-full h-full overflow-visible">
                {/* Line - fades out slightly when interacting */}
                <polyline
                    points={points}
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2"
                    className="text-primary/50 transition-opacity duration-300 group-hover/chart:opacity-30"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                />

                {/* Data Points & Labels */}
                {data.map((val, i) => {
                    const x = (i / (data.length - 1)) * width;
                    const y = height - ((val - min) / range) * height;
                    return (
                        <g key={i} className="group/point">
                            {/* Invisible Hit Area (Larger) */}
                            <circle cx={x} cy={y} r="8" className="fill-transparent stroke-none cursor-pointer" />

                            {/* Visible Dot (Hidden by default) */}
                            <circle
                                cx={x}
                                cy={y}
                                r="3"
                                className="fill-background stroke-primary stroke-[2px] opacity-0 group-hover/point:opacity-100 transition-all duration-200 scale-0 group-hover/point:scale-100 origin-center"
                            />

                            {/* Label (Hidden by default) */}
                            <text
                                x={x}
                                y={y - 8}
                                textAnchor="middle"
                                className="text-[8px] font-black fill-foreground opacity-0 group-hover/point:opacity-100 transition-all duration-200 translate-y-2 group-hover/point:translate-y-0"
                            >
                                {val}
                            </text>

                            {/* Connector Line (Optional visual aid) */}
                            <line
                                x1={x} y1={y} x2={x} y2={height + 5}
                                className="stroke-primary/20 stroke-[1px] opacity-0 group-hover/point:opacity-100 transition-opacity"
                                strokeDasharray="2 2"
                            />
                        </g>
                    );
                })}
            </svg>
            <div className="text-[9px] font-bold text-muted-foreground/50 uppercase tracking-wider absolute -bottom-1 left-0 pointer-events-none group-hover/chart:opacity-0 transition-opacity">Weekly Flow</div>
        </div>
    );
};


// ... (Rest of the component code until the "Recent Grinds" render section) ...

// We need to replace the entire rendering block for the list
// Since I can't skip the middle easily with replace_file_content in one go if I want to target both ends without Context
// I will just use the Range to target the HISTORY definition and then another call to target the render loop?
// Wait, the tool allows replacing a Block.
// Let me try to replace the HISTORY definition first.

// Correction: I will update the HISTORY definition in this call.
// Then I will update the render loop in a second call.
// This is safer.




export function TrainingForge({ enableLiveTracker = true }: { enableLiveTracker?: boolean }) {
    // View Mode State
    const [viewMode, setViewMode] = useState<"live" | "log">("log");

    // Live Tracker State
    const [isTraining, setIsTraining] = useState(false);
    const [isPaused, setIsPaused] = useState(false);
    const [elapsed, setElapsed] = useState(0);
    const [targetDuration, setTargetDuration] = useState<number | null>(null); // In seconds
    const [connectionStatus, setConnectionStatus] = useState<"idle" | "connecting" | "syncing">("idle");
    const [activeDevice, setActiveDevice] = useState("Garmin");
    const [liveSessionCategory, setLiveSessionCategory] = useState("Sports");
    const [liveSessionActivity, setLiveSessionActivity] = useState("Volleyball");

    // History State (initialized with mock data)
    const [history, setHistory] = useState([
        {
            date: "Today", time: "10:00 AM", duration: "1h 45m", type: "Strength", intensity: "High", source: "Garmin",
            metrics: [
                { label: "Volume", value: "12,450kg" },
                { label: "Sets", value: "24" },
                { label: "Peak HR", value: "165" },
                { label: "Load", value: "Earlier" }
            ],
            weeklyTrend: [10000, 11200, 10500, 13000, 11500, 12000, 12450]
        },
        {
            date: "Yesterday", time: "4:30 PM", duration: "2h 15m", type: "Skills", intensity: "Medium", source: "Manual",
            metrics: [
                { label: "Drills", value: "8" },
                { label: "Touches", value: "~450" },
                { label: "Focus", value: "Serving" },
                { label: "RPE", value: "7/10" }
            ],
            weeklyTrend: [300, 350, 400, 380, 420, 440, 450]
        },
        {
            date: "Mon, Oct 24", time: "6:00 AM", duration: "1h 00m", type: "Cardio", intensity: "Low", source: "Strava",
            metrics: [
                { label: "Dist", value: "8.5k" },
                { label: "Pace", value: "4:55" },
                { label: "Zone 2", value: "45m" },
                { label: "Elev", value: "120m" }
            ],
            weeklyTrend: [5, 6.2, 5.5, 7.0, 6.5, 8.0, 8.5]
        },
        {
            date: "Sun, Oct 23", time: "9:00 AM", duration: "3h 12m", type: "Match", intensity: "High", source: "Manual",
            metrics: [
                { label: "Sets", value: "5" },
                { label: "Points", value: "24" },
                { label: "Aces", value: "3" },
                { label: "Blocks", value: "5" }
            ],
            weeklyTrend: [12, 15, 18, 20, 14, 22, 24]
        },
        {
            date: "Fri, Oct 21", time: "5:00 PM", duration: "1h 30m", type: "Recovery", intensity: "Low", source: "Whoop",
            metrics: [
                { label: "Strain", value: "4.5" },
                { label: "HRV", value: "142" },
                { label: "Sleep", value: "92%" },
                { label: "RHR", value: "42" }
            ],
            weeklyTrend: [130, 135, 128, 140, 138, 145, 142]
        },
        {
            date: "Thu, Oct 20", time: "4:00 PM", duration: "2h 00m", type: "Strength", intensity: "High", source: "Garmin",
            metrics: [
                { label: "Volume", value: "14,200kg" },
                { label: "Sets", value: "28" },
                { label: "Peak HR", value: "172" },
                { label: "Load", value: "Upper" }
            ],
            weeklyTrend: [11000, 12500, 13000, 12800, 13500, 14000, 14200]
        },
        {
            date: "Wed, Oct 19", time: "6:30 AM", duration: "1h 15m", type: "Cardio", intensity: "Medium", source: "Strava",
            metrics: [
                { label: "Dist", value: "10k" },
                { label: "Pace", value: "4:42" },
                { label: "Zone 3", value: "32m" },
                { label: "Elev", value: "85m" }
            ],
            weeklyTrend: [8.0, 8.5, 9.0, 8.2, 9.5, 9.8, 10.0]
        },
        {
            date: "Tue, Oct 18", time: "4:30 PM", duration: "2h 30m", type: "Skills", intensity: "High", source: "Manual",
            metrics: [
                { label: "Drills", value: "12" },
                { label: "Touches", value: "~600" },
                { label: "Focus", value: "Defense" },
                { label: "RPE", value: "9/10" }
            ],
            weeklyTrend: [450, 480, 500, 520, 550, 580, 600]
        },
        {
            date: "Mon, Oct 17", time: "6:00 AM", duration: "45m", type: "Mobility", intensity: "Low", source: "Whoop",
            metrics: [
                { label: "Strain", value: "4.2" },
                { label: "HRV", value: "138" },
                { label: "Sleep", value: "88%" },
                { label: "RHR", value: "44" }
            ],
            weeklyTrend: [125, 130, 132, 135, 136, 140, 138]
        },
        {
            date: "Sun, Oct 16", time: "10:00 AM", duration: "2h 45m", type: "Match", intensity: "High", source: "Manual",
            metrics: [
                { label: "Sets", value: "4" },
                { label: "Points", value: "18" },
                { label: "Aces", value: "2" },
                { label: "Blocks", value: "2" }
            ],
            weeklyTrend: [10, 12, 15, 14, 16, 18, 18]
        },
    ]);

    // Logbook State
    const [currentDate, setCurrentDate] = useState(new Date());
    const [isSyncingHistory, setIsSyncingHistory] = useState(false);
    const [selectedDay, setSelectedDay] = useState<number | null>(null);
    const [isLogModalOpen, setIsLogModalOpen] = useState(false);
    const [sessionForm, setSessionForm] = useState({ type: "Volleyball", hours: 2, intensity: "High" });
    const [logs, setLogs] = useState<Record<string, { hours: number, type: string, intensity: string }[]>>({});

    // Timer Logic
    useEffect(() => {
        let interval: NodeJS.Timeout;
        if (isTraining && !isPaused) {
            interval = setInterval(() => {
                setElapsed(prev => prev + 1);
            }, 1000);
        }
        return () => clearInterval(interval);
    }, [isTraining, isPaused]);

    const formatTime = (seconds: number) => {
        const hrs = Math.floor(seconds / 3600);
        const mins = Math.floor((seconds % 3600) / 60);
        const secs = seconds % 60;
        return `${hrs.toString().padStart(2, '0')}:${mins.toString().padStart(2, '0')}:${secs.toString().padStart(2, '0')}`;
    };

    const simulateDeviceConnection = () => {
        if (isTraining || connectionStatus !== "idle") return;
        setConnectionStatus("connecting");
        setTimeout(() => setConnectionStatus("syncing"), 1500);
        setTimeout(() => {
            setIsTraining(true);
            setConnectionStatus("idle");
        }, 3000);
    };

    const handleToggleSession = () => {
        if (isTraining) {
            // STOP_SESSION: Save details
            const newSession = {
                date: "Today",
                time: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
                duration: formatTime(elapsed), // rough format
                type: liveSessionActivity, // Specific activity
                category: liveSessionCategory, // Broad category
                intensity: "High",
                source: activeDevice,
                metrics: [
                    { label: "Avg HR", value: "145" },
                    { label: "Max HR", value: "172" },
                    { label: "Cals", value: Math.floor(elapsed * 0.15 * 60).toString() }, // simple calc
                    { label: "Duration", value: formatTime(elapsed) }
                ],
                weeklyTrend: [120, 145, 138, 150, 142, 160, 145] // Mock trend
            };

            setHistory(prev => [newSession, ...prev]);

            setIsTraining(false);
            setIsPaused(false);
            setElapsed(0);
            setTargetDuration(null);
            setConnectionStatus("idle");
        } else {
            simulateDeviceConnection();
        }
    };

    const handlePauseResume = () => {
        setIsPaused(!isPaused);
    };

    // Calendar & Logbook Logic
    const getDaysInMonth = (date: Date) => {
        const year = date.getFullYear();
        const month = date.getMonth();
        const days = new Date(year, month + 1, 0).getDate();
        const firstDay = new Date(year, month, 1).getDay();
        return { days, firstDay };
    };

    const handleDayClick = (day: number) => {
        setSelectedDay(day);
    };

    const handleSaveLog = () => {
        if (selectedDay === null) return;
        const dateKey = `${currentDate.getFullYear()}-${(currentDate.getMonth() + 1).toString().padStart(2, '0')}-${selectedDay.toString().padStart(2, '0')}`;

        setLogs(prev => {
            const dayLogs = prev[dateKey] ? [...prev[dateKey]] : [];
            dayLogs.push({ ...sessionForm });
            return {
                ...prev,
                [dateKey]: dayLogs
            };
        });
        setIsLogModalOpen(false);
    };

    const handleSyncHistory = () => {
        setIsSyncingHistory(true);
        setTimeout(() => {
            const newLogs = { ...logs };
            const { days } = getDaysInMonth(currentDate);
            const year = currentDate.getFullYear();
            const month = currentDate.getMonth() + 1;

            const types = ["Volleyball", "Gym", "Cardio", "Recovery"];
            const intensities = ["Low", "Medium", "High"];

            for (let day = 1; day <= days; day++) {
                const dateKey = `${year}-${month.toString().padStart(2, '0')}-${day.toString().padStart(2, '0')}`;

                if (!newLogs[dateKey]) {
                    if (Math.random() > 0.5) { // 50% chance of training
                        const numSessions = Math.random() > 0.8 ? 2 : 1; // 20% chance of double day
                        const dayEntries = [];

                        for (let i = 0; i < numSessions; i++) {
                            dayEntries.push({
                                hours: Number((Math.random() * 2 + 0.5).toFixed(1)),
                                type: types[Math.floor(Math.random() * types.length)],
                                intensity: intensities[Math.floor(Math.random() * intensities.length)]
                            });
                        }
                        newLogs[dateKey] = dayEntries;
                    }
                }
            }
            setLogs(newLogs);
            setIsSyncingHistory(false);
        }, 1500);
    };

    const changeMonth = (offset: number) => {
        const newDate = new Date(currentDate.setMonth(currentDate.getMonth() + offset));
        setCurrentDate(new Date(newDate));
    };

    const { days, firstDay } = getDaysInMonth(currentDate);

    return (
        <div className="w-full bg-card border text-card-foreground rounded-2xl p-4 sm:p-6 shadow-xl relative overflow-hidden group min-h-[500px] flex flex-col">

            {/* Background Glow Effect when Active */}
            <div className={cn(
                "absolute inset-0 bg-gradient-to-r from-orange-500/10 via-red-500/10 to-transparent opacity-0 transition-opacity duration-500",
                isTraining && viewMode === 'live' && "opacity-100 animate-pulse"
            )} />

            {/* Header / Toggle Switch */}
            <div className="relative z-10 flex items-center justify-between mb-0 sm:mb-2 px-2 pt-2">
                <div className="flex items-center gap-3">
                    <div className={cn(
                        "w-10 h-10 rounded-xl flex items-center justify-center transition-colors duration-300 shadow-sm",
                        viewMode === 'live' && isTraining ? "bg-orange-500 text-white" : "bg-muted text-muted-foreground"
                    )}>
                        {viewMode === 'live' ? <Flame className="w-5 h-5" /> : <Calendar className="w-5 h-5" />}
                    </div>
                    <div>
                        <h3 className="text-lg font-black tracking-tight flex items-center gap-2">
                            THE FORGE
                            {viewMode === 'live' && isTraining && (
                                <span className={cn(
                                    "px-2 py-0.5 rounded-full border text-[9px] font-bold tracking-wider",
                                    isPaused ? "bg-yellow-500/10 text-yellow-500" : "bg-red-500/10 text-red-500 animate-pulse"
                                )}>
                                    {isPaused ? "PAUSED" : "LIVE"}
                                </span>
                            )}
                        </h3>
                    </div>
                </div>

                {enableLiveTracker && (
                    <div className="flex bg-muted/50 p-1 rounded-xl">
                        <button
                            onClick={() => setViewMode("log")}
                            className={cn(
                                "px-3 py-1.5 rounded-lg text-[10px] font-bold transition-all",
                                viewMode === "log" ? "bg-background shadow-sm text-foreground" : "text-muted-foreground hover:text-foreground"
                            )}
                        >
                            Logbook
                        </button>
                        <button
                            onClick={() => setViewMode("live")}
                            className={cn(
                                "px-3 py-1.5 rounded-lg text-[10px] font-bold transition-all",
                                viewMode === "live" ? "bg-background shadow-sm text-foreground" : "text-muted-foreground hover:text-foreground"
                            )}
                        >
                            Live Tracker
                        </button>
                    </div>
                )}
            </div>

            {/* CONTENT: LOGBOOK MODE - GARMIN STYLE */}
            {viewMode === "log" && (
                <div className="relative z-10 flex-1 flex flex-col animate-in fade-in zoom-in-95 duration-300">
                    <div className="flex-1 bg-background/30 rounded-xl border p-0 shadow-sm relative flex flex-col overflow-hidden">

                        {/* Calendar Header */}
                        <div className="flex items-center justify-between p-4 pb-2">
                            <h4 className="font-black text-lg uppercase tracking-tight flex items-center gap-2">
                                {currentDate.toLocaleString('default', { month: 'long', year: 'numeric' })}
                                {isSyncingHistory && <Loader2 className="w-4 h-4 animate-spin text-primary" />}
                            </h4>
                            <div className="flex items-center gap-1">
                                <button onClick={() => changeMonth(-1)} className="p-2 hover:bg-muted rounded-full transition-colors"><ChevronLeft className="w-5 h-5" /></button>
                                <button onClick={() => changeMonth(1)} className="p-2 hover:bg-muted rounded-full transition-colors"><ChevronRight className="w-5 h-5" /></button>
                                <button
                                    onClick={handleSyncHistory}
                                    disabled={isSyncingHistory}
                                    className="ml-2 p-2 hover:bg-muted text-muted-foreground hover:text-primary rounded-full transition-colors"
                                    title="Sync History"
                                >
                                    <RefreshCcw className={cn("w-4 h-4", isSyncingHistory && "animate-spin direction-reverse")} />
                                </button>
                            </div>
                        </div>

                        {/* Calendar Grid */}
                        <div className="px-2">
                            {/* Days Header */}
                            <div className="grid grid-cols-7 mb-1">
                                {['S', 'M', 'T', 'W', 'T', 'F', 'S'].map((day, i) => (
                                    <div key={i} className="text-center text-[10px] font-bold text-muted-foreground py-1">
                                        {day}
                                    </div>
                                ))}
                            </div>

                            {/* Date Grid */}
                            <div className="grid grid-cols-7 auto-rows-fr">
                                {Array.from({ length: firstDay }).map((_, i) => (
                                    <div key={`empty-${i}`} className="min-h-[45px] sm:min-h-[55px]" />
                                ))}
                                {Array.from({ length: days }).map((_, i) => {
                                    const day = i + 1;
                                    const dateKey = `${currentDate.getFullYear()}-${(currentDate.getMonth() + 1).toString().padStart(2, '0')}-${day.toString().padStart(2, '0')}`;
                                    // Handle legacy object logs or new array logs
                                    const dayLogData = logs[dateKey];
                                    const dayLogs = Array.isArray(dayLogData) ? dayLogData : (dayLogData ? [dayLogData] : []);

                                    const isSelected = selectedDay === day;
                                    const isToday = new Date().getDate() === day && new Date().getMonth() === currentDate.getMonth() && new Date().getFullYear() === currentDate.getFullYear();

                                    return (
                                        <button
                                            key={day}
                                            onClick={() => setSelectedDay(day)}
                                            className={cn(
                                                "min-h-[45px] sm:min-h-[55px] p-1 flex flex-col items-center justify-start gap-1 relative transition-all border-t border-transparent",
                                                isSelected ? "bg-primary/10" : "hover:bg-muted/30",
                                                isToday && !isSelected && "bg-muted/10"
                                            )}
                                        >
                                            <span className={cn(
                                                "text-xs w-6 h-6 flex items-center justify-center rounded-full transition-colors",
                                                isToday ? "bg-primary text-primary-foreground font-bold" : (isSelected ? "text-primary font-bold" : "text-muted-foreground font-medium")
                                            )}>
                                                {day}
                                            </span>

                                            {/* Activity Bars */}
                                            <div className="flex gap-0.5 flex-wrap justify-center px-1 w-full">
                                                {dayLogs.map((log: any, idx: number) => {
                                                    const color = log.type === "Volleyball" ? "bg-primary" :
                                                        log.type === "Gym" ? "bg-blue-500" :
                                                            log.type === "Cardio" ? "bg-orange-500" : "bg-green-500";
                                                    return (
                                                        <div key={idx} className={cn("h-1 w-3 rounded-full", color)} />
                                                    );
                                                })}
                                            </div>
                                        </button>
                                    );
                                })}
                            </div>
                        </div>

                        {/* Selected Day Details Panel */}
                        <div className="bg-muted/20 border-t flex-1 p-4 min-h-[160px]">
                            <div className="flex items-center justify-between mb-3">
                                <h5 className="font-bold text-sm uppercase tracking-wider flex items-center gap-2">
                                    <Calendar className="w-4 h-4 text-primary" />
                                    {selectedDay ? `${currentDate.toLocaleString('default', { month: 'short' })} ${selectedDay}` : "Select a Date"}
                                </h5>
                                {selectedDay && (
                                    <button
                                        onClick={() => setIsLogModalOpen(true)}
                                        className="text-xs font-bold bg-foreground text-background px-3 py-1.5 rounded-lg hover:bg-foreground/90 transition-colors flex items-center gap-1"
                                    >
                                        <Plus className="w-3 h-3" /> Add
                                    </button>
                                )}
                            </div>

                            {selectedDay ? (
                                <div className="space-y-2">
                                    {(() => {
                                        const dateKey = `${currentDate.getFullYear()}-${(currentDate.getMonth() + 1).toString().padStart(2, '0')}-${selectedDay.toString().padStart(2, '0')}`;
                                        const dayLogData = logs[dateKey];
                                        const dayLogs = Array.isArray(dayLogData) ? dayLogData : (dayLogData ? [dayLogData] : []);

                                        if (dayLogs.length === 0) {
                                            return (
                                                <div className="flex flex-col items-center justify-center py-6 text-muted-foreground/50 border-2 border-dashed border-muted-foreground/10 rounded-xl">
                                                    <Zap className="w-8 h-8 mb-2 opacity-50" />
                                                    <p className="text-xs font-medium">Rest Day &bull; No Activity Logged</p>
                                                </div>
                                            );
                                        }

                                        return dayLogs.map((log: any, i: number) => (
                                            <div key={i} className="flex items-center justify-between bg-card border p-3 rounded-xl shadow-sm animate-in slide-in-from-bottom-2 duration-300" style={{ animationDelay: `${i * 50}ms` }}>
                                                <div className="flex items-center gap-3">
                                                    <div className={cn(
                                                        "w-10 h-10 rounded-full flex items-center justify-center border",
                                                        log.type === "Volleyball" ? "bg-primary/10 border-primary/20 text-primary" :
                                                            log.type === "Gym" ? "bg-blue-500/10 border-blue-500/20 text-blue-500" :
                                                                log.type === "Cardio" ? "bg-orange-500/10 border-orange-500/20 text-orange-500" : "bg-green-500/10 border-green-500/20 text-green-500"
                                                    )}>
                                                        {log.type === "Volleyball" && <Trophy className="w-5 h-5" />}
                                                        {log.type === "Gym" && <Dumbbell className="w-5 h-5" />}
                                                        {log.type === "Cardio" && <Activity className="w-5 h-5" />}
                                                        {log.type === "Recovery" && <Zap className="w-5 h-5" />}
                                                    </div>
                                                    <div>
                                                        <div className="font-bold text-sm">{log.type}</div>
                                                        <div className="text-[10px] uppercase font-bold text-muted-foreground flex gap-2">
                                                            <span className={cn(
                                                                log.intensity === "High" ? "text-red-500" : log.intensity === "Medium" ? "text-orange-500" : "text-green-500"
                                                            )}>{log.intensity}</span>
                                                            &bull;
                                                            <span>{log.hours}h</span>
                                                        </div>
                                                    </div>
                                                </div>
                                                <button className="text-muted-foreground hover:text-destructive transition-colors p-2">
                                                    <ChevronRight className="w-4 h-4" />
                                                </button>
                                            </div>
                                        ));
                                    })()}
                                </div>
                            ) : (
                                <div className="text-center py-8 text-muted-foreground text-xs font-medium">
                                    Click a day to view or log training.
                                </div>
                            )}
                        </div>
                    </div>

                    {/* Session Log Modal (Overlay) */}
                    {isLogModalOpen && selectedDay !== null && (
                        <div className="absolute inset-0 z-30 flex items-center justify-center p-4 bg-background/80 backdrop-blur-md animate-in fade-in duration-200 rounded-2xl">
                            <div
                                className="bg-card border w-full max-w-sm p-0 rounded-2xl shadow-2xl overflow-hidden animate-in zoom-in-95 slide-in-from-bottom-8 duration-300"
                                onClick={(e) => e.stopPropagation()}
                            >
                                <div className="bg-primary/5 p-4 border-b flex justify-between items-center">
                                    <div>
                                        <h3 className="font-bold text-lg leading-none">New Entry</h3>
                                        <p className="text-xs text-muted-foreground mt-1">
                                            {currentDate.toLocaleString('default', { month: 'long' })} {selectedDay}
                                        </p>
                                    </div>
                                    <div className="p-2 bg-background rounded-full border shadow-sm">
                                        <Plus className="w-5 h-5 text-primary" />
                                    </div>
                                </div>

                                <div className="p-6 space-y-6">
                                    <div className="space-y-2">
                                        <label className="text-[10px] font-black uppercase tracking-wider text-muted-foreground">Type</label>
                                        <div className="grid grid-cols-2 gap-2">
                                            {["Volleyball", "Gym", "Cardio", "Recovery"].map(type => (
                                                <button
                                                    key={type}
                                                    onClick={() => setSessionForm({ ...sessionForm, type })}
                                                    className={cn(
                                                        "py-2.5 px-3 rounded-xl text-xs font-bold border-2 transition-all flex items-center justify-center gap-2",
                                                        sessionForm.type === type
                                                            ? "bg-primary/5 border-primary text-primary"
                                                            : "bg-background border-transparent hover:bg-muted hover:border-muted-foreground/10"
                                                    )}
                                                >
                                                    {type === "Volleyball" && <Trophy className="w-3 h-3" />}
                                                    {type === "Gym" && <Dumbbell className="w-3 h-3" />}
                                                    {type === "Cardio" && <Activity className="w-3 h-3" />}
                                                    {type === "Recovery" && <Zap className="w-3 h-3" />}
                                                    {type}
                                                </button>
                                            ))}
                                        </div>
                                    </div>

                                    <div className="space-y-4">
                                        <div className="flex justify-between items-end">
                                            <label className="text-[10px] font-black uppercase tracking-wider text-muted-foreground">Duration</label>
                                            <span className="text-2xl font-black text-foreground">{sessionForm.hours}<span className="text-sm text-muted-foreground font-bold ml-0.5">hrs</span></span>
                                        </div>
                                        <input
                                            type="range"
                                            min="0.5"
                                            max="5"
                                            step="0.5"
                                            value={sessionForm.hours}
                                            onChange={(e) => setSessionForm({ ...sessionForm, hours: parseFloat(e.target.value) })}
                                            className="w-full h-3 bg-muted rounded-full appearance-none cursor-pointer accent-primary"
                                        />
                                    </div>

                                    <div className="space-y-2">
                                        <label className="text-[10px] font-black uppercase tracking-wider text-muted-foreground">Intensity</label>
                                        <div className="flex gap-2 p-1 bg-muted/40 rounded-xl">
                                            {["Low", "Medium", "High"].map(level => (
                                                <button
                                                    key={level}
                                                    onClick={() => setSessionForm({ ...sessionForm, intensity: level })}
                                                    className={cn(
                                                        "flex-1 py-2 rounded-lg text-xs font-bold transition-all shadow-sm",
                                                        sessionForm.intensity === level
                                                            ? (level === "High" ? "bg-red-500 text-white" : level === "Medium" ? "bg-orange-500 text-white" : "bg-green-500 text-white")
                                                            : "bg-transparent hover:bg-background/50 text-muted-foreground"
                                                    )}
                                                >
                                                    {level}
                                                </button>
                                            ))}
                                        </div>
                                    </div>
                                </div>

                                <div className="p-4 bg-muted/30 border-t flex gap-3">
                                    <button
                                        onClick={() => setIsLogModalOpen(false)}
                                        className="flex-1 py-3 rounded-xl font-bold text-sm text-muted-foreground hover:bg-background border border-transparent hover:border-border transition-all"
                                    >
                                        Cancel
                                    </button>
                                    <button
                                        onClick={handleSaveLog}
                                        className="flex-[2] py-3 rounded-xl font-bold text-sm bg-foreground text-background hover:bg-foreground/90 transition-all shadow-lg"
                                    >
                                        Save Activity
                                    </button>
                                </div>
                            </div>
                        </div>
                    )}
                </div>
            )}

            {/* CONTENT: LIVE TRACKER MODE */}
            {viewMode === 'live' && (
                <div className="relative z-10 grid grid-cols-1 lg:grid-cols-3 gap-6 items-center flex-1 animate-in fade-in zoom-in-95 duration-300">
                    <div className="flex items-center gap-4">
                        <div className="w-full max-w-[280px]">
                            {!isTraining ? (
                                <div className="flex flex-col gap-3 w-full">
                                    {/* Connection Status */}
                                    <div className="flex items-center justify-between">
                                        <button
                                            onClick={simulateDeviceConnection}
                                            disabled={connectionStatus !== "idle"}
                                            className="text-muted-foreground flex items-center gap-2 hover:bg-muted/50 py-1 pr-2 rounded-lg transition-colors text-xs font-medium group/sync"
                                        >
                                            {connectionStatus === "idle" && (
                                                <>
                                                    <span className="relative flex h-2 w-2 shrink-0">
                                                        <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-green-400 opacity-75"></span>
                                                        <span className="relative inline-flex rounded-full h-2 w-2 bg-green-500"></span>
                                                    </span>
                                                    <span className="group-hover/sync:underline decoration-dotted cursor-pointer">Auto-Sync</span>
                                                </>
                                            )}
                                            {connectionStatus === "connecting" && (
                                                <>
                                                    <Watch className="w-3 h-3 text-blue-500 animate-bounce shrink-0" />
                                                    <span className="text-blue-500 font-bold animate-pulse">Finding {activeDevice}...</span>
                                                </>
                                            )}
                                            {connectionStatus === "syncing" && (
                                                <>
                                                    <Activity className="w-3 h-3 text-green-500 animate-spin shrink-0" />
                                                    <span className="text-green-500 font-bold">Linking...</span>
                                                </>
                                            )}
                                        </button>
                                    </div>

                                    {/* Universal Activity Selector */}
                                    {connectionStatus === "idle" && (
                                        <div className="flex flex-col gap-2 animate-in slide-in-from-top-2 duration-300">
                                            <Select
                                                value={liveSessionCategory}
                                                onValueChange={(val) => {
                                                    setLiveSessionCategory(val);
                                                    const subCats = ACTIVITY_CATEGORIES[val as keyof typeof ACTIVITY_CATEGORIES];
                                                    if (subCats && subCats.length > 0) {
                                                        setLiveSessionActivity(subCats[0]);
                                                    }
                                                }}
                                            >
                                                <SelectTrigger className="h-8 text-xs font-bold bg-muted/40 border-transparent hover:bg-background hover:border-border transition-all">
                                                    <SelectValue placeholder="Category" />
                                                </SelectTrigger>
                                                <SelectContent>
                                                    {Object.keys(ACTIVITY_CATEGORIES).map(cat => (
                                                        <SelectItem key={cat} value={cat} className="text-xs font-medium">{cat}</SelectItem>
                                                    ))}
                                                </SelectContent>
                                            </Select>

                                            <Select
                                                value={liveSessionActivity}
                                                onValueChange={setLiveSessionActivity}
                                            >
                                                <SelectTrigger className="h-8 text-xs font-bold bg-muted/40 border-transparent hover:bg-background hover:border-border transition-all">
                                                    <SelectValue placeholder="Activity" />
                                                </SelectTrigger>
                                                <SelectContent>
                                                    {ACTIVITY_CATEGORIES[liveSessionCategory as keyof typeof ACTIVITY_CATEGORIES]?.map(act => (
                                                        <SelectItem key={act} value={act} className="text-xs font-medium">{act}</SelectItem>
                                                    ))}
                                                </SelectContent>
                                            </Select>
                                        </div>
                                    )}
                                </div>
                            ) : (
                                <div className="flex flex-col gap-1.5 animate-in fade-in slide-in-from-left-2 duration-500">
                                    <div className="flex flex-col">
                                        <span className="text-[10px] uppercase font-bold text-muted-foreground/70 tracking-wider">Session</span>
                                        <span className="text-sm font-black text-foreground leading-tight">{liveSessionActivity}</span>
                                        <span className="text-[10px] font-bold text-muted-foreground">{liveSessionCategory}</span>
                                    </div>

                                    <div className="h-px w-10 bg-border/50 my-1" />

                                    <span className="text-orange-500 text-[10px] font-bold flex items-center gap-1.5">
                                        <Activity className="w-3 h-3" />
                                        via {activeDevice}
                                    </span>
                                </div>
                            )}
                        </div>
                    </div>

                    <div className="flex flex-col items-center justify-center py-2 px-4 rounded-2xl relative group/timer min-h-[240px]">
                        <div className="relative mb-8">
                            <div className={cn(
                                "font-mono text-6xl sm:text-7xl font-black tracking-widest transition-colors select-none",
                                isPaused ? "text-yellow-500" : isTraining ? "text-foreground" : "text-muted-foreground/40"
                            )}>
                                {formatTime(elapsed)}
                            </div>
                        </div>

                        <div className="flex items-center justify-center gap-3">
                            {isTraining && (
                                <button
                                    onClick={handlePauseResume}
                                    className={cn(
                                        "h-14 w-14 rounded-2xl flex items-center justify-center font-bold transition-all duration-300 transform hover:scale-105 active:scale-95 shadow-lg ring-2",
                                        isPaused
                                            ? "bg-green-500 hover:bg-green-600 text-white ring-green-500/20"
                                            : "bg-yellow-500 hover:bg-yellow-600 text-white ring-yellow-500/20"
                                    )}
                                    title={isPaused ? "Resume Work" : "Pause Work"}
                                >
                                    {isPaused ? <Play className="w-6 h-6 fill-current pl-1" /> : <div className="flex gap-1.5"><div className="w-1.5 h-6 bg-current rounded-full" /><div className="w-1.5 h-6 bg-current rounded-full" /></div>}
                                </button>
                            )}
                            <button
                                onClick={handleToggleSession}
                                className={cn(
                                    "h-14 px-8 rounded-2xl font-black text-sm tracking-widest transition-all duration-300 transform hover:scale-105 active:scale-95 shadow-xl flex items-center gap-3 ring-2",
                                    isTraining
                                        ? "bg-destructive text-destructive-foreground hover:bg-destructive/90 ring-destructive/20"
                                        : "bg-primary text-primary-foreground hover:bg-primary/90 ring-primary/20"
                                )}
                            >
                                {isTraining ? (
                                    <>
                                        <Square className="w-5 h-5 fill-current" />
                                        SIGN OUT
                                    </>
                                ) : (
                                    <>
                                        <Play className="w-5 h-5 fill-current" />
                                        SIGN IN
                                    </>
                                )}
                            </button>
                        </div>
                    </div>

                    <div className="hidden lg:block">
                        {/* Spacer for centering */}
                    </div>
                </div>
            )}

            {/* Session History & Highlights (Always Visible) */}
            <div className="relative z-10 mt-6 pt-6 border-t space-y-6 animate-in fade-in slide-in-from-bottom-4 duration-700 delay-300">
                <div className="grid grid-cols-2 md:grid-cols-6 gap-3">
                    <div className="flex flex-col items-center justify-center p-3 rounded-xl bg-blue-500/5 text-center group hover:bg-blue-500/10 transition-colors cursor-default">
                        <History className="w-4 h-4 text-blue-500 mb-1 group-hover:scale-110 transition-transform" />
                        <div className="text-[10px] uppercase font-bold text-muted-foreground">Last</div>
                        <div className="font-bold text-sm">1h 45m</div>
                    </div>
                    <div className="flex flex-col items-center justify-center p-3 rounded-xl bg-yellow-500/5 text-center group hover:bg-yellow-500/10 transition-colors cursor-default">
                        <Trophy className="w-4 h-4 text-yellow-600 mb-1 group-hover:scale-110 transition-transform" />
                        <div className="text-[10px] uppercase font-bold text-muted-foreground">Best</div>
                        <div className="font-bold text-sm">3h 12m</div>
                    </div>
                    <div className="flex flex-col items-center justify-center p-3 rounded-xl bg-orange-500/5 text-center group hover:bg-orange-500/10 transition-colors cursor-default">
                        <Flame className="w-4 h-4 text-orange-500 mb-1 group-hover:scale-110 transition-transform" />
                        <div className="text-[10px] uppercase font-bold text-muted-foreground">Streak</div>
                        <div className="font-bold text-sm">5 Days</div>
                    </div>
                    <div className="flex flex-col items-center justify-center p-3 rounded-xl bg-green-500/5 text-center group hover:bg-green-500/10 transition-colors cursor-default">
                        <Calendar className="w-4 h-4 text-green-500 mb-1 group-hover:scale-110 transition-transform" />
                        <div className="text-[10px] uppercase font-bold text-muted-foreground">Month</div>
                        <div className="font-bold text-sm">42h</div>
                    </div>
                    <div className="flex flex-col items-center justify-center p-3 rounded-xl bg-purple-500/5 text-center group hover:bg-purple-500/10 transition-colors cursor-default">
                        <Zap className="w-4 h-4 text-purple-500 mb-1 group-hover:scale-110 transition-transform" />
                        <div className="text-[10px] uppercase font-bold text-muted-foreground">Intensity</div>
                        <div className="font-bold text-sm">High</div>
                    </div>
                    <div className="flex flex-col items-center justify-center p-3 rounded-xl bg-pink-500/5 text-center group hover:bg-pink-500/10 transition-colors cursor-default">
                        <Activity className="w-4 h-4 text-pink-500 mb-1 group-hover:scale-110 transition-transform" />
                        <div className="text-[10px] uppercase font-bold text-muted-foreground">Rest</div>
                        <div className="font-bold text-sm">2 Days</div>
                    </div>
                </div>
                {/* Last 10 Sessions List */}
                <div>
                    <h4 className="text-xs font-bold text-muted-foreground uppercase tracking-wider mb-3">Recent Grinds (Last 10)</h4>
                    <div className="max-h-52 overflow-y-auto space-y-2 pr-2 scrollbar-thin scrollbar-thumb-muted scrollbar-track-transparent">
                        {history.map((session, i) => (
                            <div key={i} className="flex flex-col gap-3 p-3 rounded-xl bg-card border hover:border-primary/30 transition-all shadow-sm">
                                <div className="flex items-center justify-between">
                                    <div className="flex items-center gap-3">
                                        <div className={cn(
                                            "w-10 h-10 rounded-lg flex items-center justify-center border",
                                            session.intensity === "High" ? "bg-red-500/10 border-red-500/20 text-red-500" :
                                                session.intensity === "Medium" ? "bg-orange-500/10 border-orange-500/20 text-orange-500" : "bg-green-500/10 border-green-500/20 text-green-500"
                                        )}>
                                            {session.type === "Strength" && <Dumbbell className="w-5 h-5" />}
                                            {session.type === "Cardio" && <Activity className="w-5 h-5" />}
                                            {session.type === "Skills" && <Trophy className="w-5 h-5" />}
                                            {session.type === "Match" && <Flame className="w-5 h-5" />}
                                            {session.type === "Recovery" && <Zap className="w-5 h-5" />}
                                            {session.type === "Mobility" && <Activity className="w-5 h-5" />}
                                        </div>
                                        <div>
                                            <div className="font-bold text-sm leading-none mb-1.5">{session.type}</div>
                                            <div className="flex items-center gap-2">
                                                <span className="text-[10px] uppercase font-bold text-muted-foreground">{session.date}</span>
                                                <span className="text-[10px] text-muted-foreground">&bull;</span>
                                                <span className="text-[10px] font-bold text-muted-foreground">{session.source}</span>
                                            </div>
                                        </div>
                                    </div>
                                    <div className="text-right">
                                        <div className="font-mono text-sm font-black tracking-tight">{session.duration}</div>
                                        <div className={cn(
                                            "text-[10px] font-bold uppercase",
                                            session.intensity === "High" ? "text-red-500" :
                                                session.intensity === "Medium" ? "text-orange-500" : "text-green-500"
                                        )}>{session.intensity}</div>
                                    </div>
                                </div>

                                {/* Metrics Grid */}
                                <div className="grid grid-cols-4 gap-2 pt-2 border-t border-border/50">
                                    {session.metrics?.map((m, idx) => (
                                        <div key={idx} className="flex flex-col">
                                            <span className="text-[9px] uppercase font-black text-muted-foreground/70 tracking-wider mb-0.5">{m.label}</span>
                                            <span className="text-xs font-bold text-foreground font-mono">{m.value}</span>
                                        </div>
                                    ))}
                                </div>

                                {/* Weekly Flow Sparkline - Full Width */}
                                {session.weeklyTrend && (
                                    <div className="mt-4 -mx-3 -mb-3 pt-3 bg-muted/20 border-t border-border/50 relative">
                                        <div className="px-3 pb-1">
                                            <MiniSparkline data={session.weeklyTrend} />
                                        </div>
                                    </div>
                                )}
                            </div>
                        ))}
                    </div>
                </div>
            </div>
        </div>
    );
}
