"use client";

import { useState, Suspense } from "react";
import { useSearchParams } from "next/navigation";
import { LayoutDashboard, Users, Trophy, FileText, Settings, Shield, Bell, Search, Mic, LogOut, Shirt, Activity, Briefcase, Globe, Database, Video, Building2, ChevronRight } from "lucide-react";
import { cn } from "@/lib/utils";
import { CLUBS } from "@/features/ecosystem/data/mock-ecosystem-data";
import { CoachingStaffView } from "@/features/club/components/coaching-staff-view";
import { ClubProfileManager } from "@/features/club/components/club-profile-manager";
import { SolidarityDashboard } from "@/features/club/components/solidarity-dashboard";
import { MOCK_STORIES, ICON_MAP, BRAND_COLORS } from "@/features/athlete/data/social-data";
import { SocialStoriesModal } from "@/features/athlete/components/social-stories-modal";
import { ClubAthletesView } from "@/features/club/components/club-athletes-view";
import { ClubOverview } from "@/features/club/components/club-overview";
import { MainNav } from "@/components/layout/main-nav";

function ClubDashboardContent() {
    const searchParams = useSearchParams();
    const clubId = searchParams.get('clubId') || 'c-thunder';
    const currentClub = CLUBS.find(c => c.id === clubId) || CLUBS[0];

    // Views: 'overview', 'first-team', 'staff', 'vault', 'scouting', 'medical'
    const [activeView, setActiveView] = useState("staff");
    const [isEditingProfile, setIsEditingProfile] = useState(false);
    const [isStoryOpen, setIsStoryOpen] = useState(false);
    const [initialStoryIndex, setInitialStoryIndex] = useState(0);

    const MENU_ITEMS = [
        { id: "overview", label: "Overview", icon: LayoutDashboard },
        { id: "first-team", label: "First Team", icon: Shirt },
        { id: "athletes", label: "Athletes", icon: Users }, // New
        { id: "staff", label: "Staff Hub", icon: Briefcase },
        { id: "scouting", label: "Scouting Network", icon: Globe },
        { id: "vault", label: "The Vault", icon: FileText },
        { id: "medical", label: "Medical & Lab", icon: Activity },
        { id: "media", label: "Media Studio", icon: Video }, // New
        { id: "settings", label: "Club Settings", icon: Settings },
    ];

    const currentUser = {
        name: "John Smith",
        role: "Director of Football",
        avatar: "https://i.pravatar.cc/150?u=johnsmith"
    };

    if (isEditingProfile) {
        return (
            <div className="min-h-screen bg-background p-4 md:p-8 flex items-center justify-center animate-in fade-in zoom-in-95 duration-200">
                <div className="w-full max-w-5xl shadow-2xl rounded-3xl overflow-hidden">
                    <ClubProfileManager club={currentClub} onClose={() => setIsEditingProfile(false)} />
                </div>
            </div>
        );
    }

    return (
        <div className="flex flex-col h-screen bg-background font-sans overflow-hidden text-foreground">
            <div className="z-50 relative">
                <MainNav />
            </div>

            <div className="flex-1 flex overflow-hidden relative">
                {/* PRO SIDEBAR */}
                <aside className="w-72 bg-card/50 backdrop-blur-xl border-r flex flex-col shadow-2xl z-20 transition-all">
                    {/* Brand Area */}
                    <div className="p-6 border-b border-border/50 flex items-center gap-4 bg-muted/10">
                        <div className="w-12 h-12 bg-background rounded-xl flex items-center justify-center shadow-sm border p-2">
                            {currentClub.logo ? (
                                <img src={currentClub.logo} alt="Logo" className="w-full h-full object-contain" />
                            ) : (
                                <Building2 className="w-6 h-6 text-muted-foreground" />
                            )}
                        </div>
                        <div className="overflow-hidden">
                            <h1 className="font-black text-lg truncate leading-tight tracking-tight">{currentClub.name}</h1>
                            <p className="text-[10px] font-bold text-muted-foreground uppercase tracking-wider">{currentClub.league}</p>
                        </div>
                    </div>

                    {/* Menu */}
                    <div className="flex-1 py-6 px-4 space-y-1 overflow-y-auto no-scrollbar">
                        <div className="text-xs font-bold text-muted-foreground uppercase px-4 mb-2 tracking-widest opacity-70">Operations</div>
                        {MENU_ITEMS.filter(item => item.id !== 'settings').map((item) => (
                            <button
                                key={item.id}
                                onClick={() => setActiveView(item.id)}
                                className={cn(
                                    "w-full flex items-center justify-between px-4 py-3 rounded-xl text-sm font-bold transition-all duration-200 group relative overflow-hidden",
                                    activeView === item.id
                                        ? "bg-primary text-primary-foreground shadow-lg shadow-primary/20 translate-x-1"
                                        : "text-muted-foreground hover:bg-muted hover:text-foreground hover:translate-x-1"
                                )}
                            >
                                <div className="flex items-center gap-3 relative z-10">
                                    <item.icon className={cn("w-5 h-5 transition-colors", activeView === item.id ? "text-primary-foreground" : "text-muted-foreground group-hover:text-foreground")} />
                                    <span>{item.label}</span>
                                </div>
                                {activeView === item.id && (
                                    <ChevronRight className="w-4 h-4 opacity-50 relative z-10" />
                                )}
                            </button>
                        ))}

                        <div className="mt-8 text-xs font-bold text-muted-foreground uppercase px-4 mb-2 tracking-widest opacity-70">Management</div>
                        <button
                            onClick={() => setIsEditingProfile(true)}
                            className="w-full flex items-center gap-3 px-4 py-3 rounded-xl text-sm font-bold text-muted-foreground hover:bg-muted hover:text-foreground transition-all duration-200 group"
                        >
                            <Settings className="w-5 h-5 opacity-70 group-hover:opacity-100" />
                            Club Settings
                        </button>
                    </div>

                    {/* User Footer */}
                    <div className="p-4 border-t border-border/50 bg-muted/20">
                        <div className="flex items-center gap-3 p-3 rounded-xl bg-background/50 border shadow-sm cursor-pointer hover:bg-background transition-colors">
                            <div className="w-10 h-10 rounded-full bg-primary/10 flex items-center justify-center font-bold text-primary">
                                JS
                            </div>
                            <div className="flex-1 overflow-hidden">
                                <div className="text-sm font-bold truncate">{currentUser.name}</div>
                                <div className="text-xs text-muted-foreground truncate">{currentUser.role}</div>
                            </div>
                            <LogOut className="w-4 h-4 text-muted-foreground hover:text-red-500 transition-colors" />
                        </div>
                    </div>
                </aside>

                {/* MAIN CONTENT AREA */}
                <main className="flex-1 flex flex-col overflow-hidden relative bg-muted/5">
                    {/* Top Banner (Conditional) */}
                    {currentClub.banner && (
                        <div className="h-64 w-full relative flex-shrink-0 animate-in fade-in duration-700">
                            <img src={currentClub.banner} className="w-full h-full object-cover" alt="Stadium Banner" />
                            <div className="absolute inset-0 bg-gradient-to-t from-background via-background/60 to-transparent" />
                            <div className="absolute inset-0 bg-gradient-to-r from-background/80 to-transparent" />
                            <div className="absolute bottom-12 left-8 z-10 max-w-3xl">
                                <h2 className="text-4xl font-black tracking-tight text-foreground drop-shadow-md mb-2">
                                    {MENU_ITEMS.find(i => i.id === activeView)?.label}
                                </h2>
                                <p className="text-muted-foreground font-medium text-lg drop-shadow-sm line-clamp-2">
                                    {activeView === 'staff' && "Manage your technical staff, daily operations, and performance data."}
                                    {activeView === 'vault' && "Secure repository for contracts, legal documents and strategic plans."}
                                    {activeView === 'scouting' && "Global transfer market exploration, tracking and acquisitions."}
                                    {activeView === 'first-team' && "Roster management, squad depth analysis and availability."}
                                    {activeView === 'athletes' && "Complete directory of all club athletes across all categories."}
                                    {activeView === 'media' && "Content creation studio, press releases and digital assets."}
                                    {activeView === 'overview' && "Club performance overview and key metrics."}
                                    {activeView === 'medical' && "Player health status and rehab tracking."}
                                </p>

                                {/* SOCIAL STORY RINGS */}
                                {currentClub.socials && (
                                    <div className="flex items-center gap-4 mt-6 animate-in slide-in-from-bottom-3 duration-700 delay-200">
                                        {currentClub.socials.map((social, idx) => {
                                            const platformKey = social.platform.toLowerCase();
                                            const Icon = ICON_MAP[platformKey] || Globe;
                                            const hasStory = true;
                                            const brandGradient = BRAND_COLORS[platformKey];

                                            return (
                                                <a
                                                    key={idx}
                                                    href={social.link}
                                                    onClick={(e) => {
                                                        e.preventDefault();
                                                        setInitialStoryIndex(0);
                                                        setIsStoryOpen(true);
                                                    }}
                                                    className="relative group cursor-pointer"
                                                    title={`View ${social.platform} Story`}
                                                >
                                                    {/* Story Ring */}
                                                    <div className={cn(
                                                        "absolute -inset-[3px] rounded-full bg-gradient-to-tr animate-spin-slow opacity-80 group-hover:opacity-100 transition-opacity",
                                                        brandGradient || "from-gray-400 to-gray-600"
                                                    )} />

                                                    {/* Icon */}
                                                    <div className="relative z-10 p-2.5 rounded-full bg-background/90 backdrop-blur-sm border-2 text-foreground border-transparent bg-clip-padding transition-transform group-hover:scale-105">
                                                        <Icon className="w-5 h-5 text-foreground" />
                                                    </div>
                                                </a>
                                            );
                                        })}
                                        <div className="h-px w-12 bg-border/50 ml-2" />
                                        <span className="text-xs font-semibold uppercase tracking-widest text-muted-foreground/80">Connect</span>
                                    </div>
                                )}
                            </div>
                        </div>
                    )}

                    <div className={cn(
                        "flex-1 overflow-auto p-8 relative z-10 scroll-smooth",
                        currentClub.banner ? "-mt-4" : "mt-0"
                    )}>
                        <div className="max-w-7xl mx-auto space-y-6 pb-20">
                            {/* View Router */}
                            {activeView === 'scouting' && <SolidarityDashboard />}

                            {activeView === 'overview' && <ClubOverview />}

                            {(activeView === 'staff' || activeView === 'medical') && (
                                <CoachingStaffView clubId={clubId} />
                            )}

                            {activeView === 'athletes' && <ClubAthletesView />}

                            {activeView === 'media' && (
                                <div className="flex flex-col items-center justify-center h-[50vh] text-center space-y-4 animate-in fade-in">
                                    <div className="w-20 h-20 bg-muted rounded-full flex items-center justify-center">
                                        <Video className="w-10 h-10 text-muted-foreground" />
                                    </div>
                                    <div>
                                        <h2 className="text-2xl font-bold">Media Studio</h2>
                                        <p className="text-muted-foreground">Manage press releases, social assets, and content approval.</p>
                                    </div>
                                    <button className="bg-primary text-primary-foreground px-6 py-2 rounded-xl font-medium">Create New Campaign</button>
                                </div>
                            )}

                            {/* Placeholder for Vault */}
                            {activeView === 'vault' && (
                                <div className="bg-card border rounded-3xl p-12 text-center shadow-sm animate-in zoom-in-95 duration-300">
                                    <div className="w-24 h-24 bg-primary/10 rounded-full flex items-center justify-center mx-auto mb-6">
                                        <Database className="w-10 h-10 text-primary" />
                                    </div>
                                    <h2 className="text-3xl font-black mb-3">The Vault</h2>
                                    <p className="text-muted-foreground max-w-md mx-auto mb-8 text-lg">
                                        Secure, encrypted storage for player contracts, transfer agreements, and board meeting minutes.
                                    </p>
                                    <button className="px-8 py-3 bg-primary text-primary-foreground rounded-xl font-bold hover:bg-primary/90 transition-all shadow-lg shadow-primary/25">
                                        Upload Secure Document
                                    </button>
                                </div>
                            )}

                            {/* Placeholder for First Team */}
                            {activeView === 'first-team' && (
                                <CoachingStaffView clubId={clubId} />
                                // Using CoachingStaffView as layout placeholder for now to avoid empty screen
                            )}
                        </div>
                    </div>
                    <SocialStoriesModal
                        isOpen={isStoryOpen}
                        onClose={() => setIsStoryOpen(false)}
                        stories={MOCK_STORIES}
                        initialStoryIndex={initialStoryIndex}
                    />
                </main>
            </div>
        </div>
    );
}

export default function ClubDashboardPage() {
    return (
        <Suspense fallback={<div className="min-h-screen flex items-center justify-center text-muted-foreground font-bold animate-pulse">Loading Headquarters...</div>}>
            <ClubDashboardContent />
        </Suspense>
    );
}
