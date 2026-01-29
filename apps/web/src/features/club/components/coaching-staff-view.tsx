"use client";

import { useState } from "react";
import { StaffRole, StaffMember, STAFF_MEMBERS, TRAINING_PLANS, BIO_LAB_RESULTS } from "../data/mock-coaching-data";
import { cn } from "@/lib/utils";
import { Calendar as CalendarIcon, Activity, Users, Send, FileText, ClipboardList, Beaker, Zap, PlayCircle, UserPlus, Trash2, Shield } from "lucide-react";
import { useGlobalContext } from "@/context/global-context";
import { AddStaffModal } from "./add-staff-modal";
import { PushToAthletesModal } from "./push-to-athletes-modal";
import { PhysioMedicalDashboard } from "./physio-medical-dashboard";
import { StaffAccessManager } from "./staff-access-manager";
import { StaffDetailModal } from "./staff-detail-modal";

export function CoachingStaffView({ clubId = 'c-thunder' }: { clubId?: string }) {
    // Filter data for this club INITIAL state
    const [clubStaff, setClubStaff] = useState<StaffMember[]>(() => STAFF_MEMBERS.filter(s => s.clubId === clubId));
    const clubPlans = TRAINING_PLANS.filter(p => p.clubId === clubId);

    const [isAddModalOpen, setIsAddModalOpen] = useState(false);
    const [isPushModalOpen, setIsPushModalOpen] = useState(false);
    const [activePlanForPush, setActivePlanForPush] = useState("Daily Session");

    // Default to the first found staff member or a safe fallback
    const defaultStaff = clubStaff[0] || STAFF_MEMBERS[0];
    const [activeRole, setActiveRole] = useState<StaffRole>(defaultStaff?.role || 'head_coach');

    const [lastCreatedCredential, setLastCreatedCredential] = useState<{ name: string, code: string } | null>(null);
    const [isDetailModalOpen, setIsDetailModalOpen] = useState(false);
    const [isManagementMode, setIsManagementMode] = useState(false);

    const handleAddStaff = (newMember: Omit<StaffMember, 'id' | 'clubId'>) => {
        const member: StaffMember = {
            ...newMember,
            id: `st-${Date.now()}`,
            clubId: clubId
        };
        setClubStaff(prev => [...prev, member]);
        setLastCreatedCredential({ name: member.name, code: member.tempPassword || 'UNKNOWN' });
        setActiveRole(member.role); // Switch to new user

        // Auto-clear after 10s
        setTimeout(() => setLastCreatedCredential(null), 10000);
    };

    const handleDeleteStaff = (id: string) => {
        setClubStaff(prev => {
            const newList = prev.filter(p => p.id !== id);
            // If we deleted the active one, switch to the first remaining
            if (newList.length > 0 && id === currentUser.id) {
                setActiveRole(newList[0].role);
            }
            return newList;
        });
    };
    const { t } = useGlobalContext();

    // Filter content based on role (Mock simulation of permissions)
    const canEditMacro = activeRole === 'head_coach';
    const canEditDaily = ['head_coach', 'field_coach'].includes(activeRole);
    const canAccessLab = ['head_coach', 'physio'].includes(activeRole);

    // Find the current user object based on (Role + Club)
    // In a real app, "CurrentUser" is fixed. Here we simulate "Viewing As" using the role switcher.
    // So we pick the first member of that role in this club.
    const currentUser = clubStaff.find(m => m.role === activeRole) || defaultStaff;

    return (
        <div className="space-y-6 animate-in fade-in slide-in-from-bottom-2 duration-500">

            {/* Credential Toast */}
            {lastCreatedCredential && (
                <div className="bg-green-500/10 border border-green-500/20 p-4 rounded-xl flex items-center justify-between text-green-700 animate-in slide-in-from-top-2">
                    <div className="flex items-center gap-3">
                        <div className="p-2 bg-green-500/20 rounded-full">
                            <Zap className="w-4 h-4" />
                        </div>
                        <div>
                            <div className="font-bold">Staff Member Created!</div>
                            <div className="text-xs">
                                Access Code for {lastCreatedCredential.name}: <span className="font-mono bg-white/50 px-1 py-0.5 rounded ml-1 font-bold select-all">{lastCreatedCredential.code}</span>
                            </div>
                        </div>
                    </div>
                    <button onClick={() => setLastCreatedCredential(null)} className="text-xs font-bold hover:underline">Dismiss</button>
                </div>
            )}

            {/* Credential Toast */}
            <div className="flex flex-col md:flex-row items-center justify-between gap-4 bg-card border rounded-2xl p-4 shadow-sm group/header">
                {/* User Info (Left) */}
                <div
                    className="flex items-center gap-3 w-full md:w-auto relative cursor-pointer hover:bg-muted/50 p-2 rounded-xl transition-colors select-none"
                    onClick={() => setIsDetailModalOpen(true)}
                    title="Click to manage staff profile and docs"
                >
                    {/* ... User Profile ... */}
                    <img src={currentUser.avatar} alt={currentUser.name} className="w-12 h-12 rounded-full object-cover ring-2 ring-primary/20" />
                    <div>
                        <div className="font-bold text-lg leading-none flex items-center gap-2">
                            {currentUser.name}
                            <span className="text-[10px] font-medium bg-muted text-muted-foreground px-1.5 py-0.5 rounded border">Manage</span>
                        </div>
                        <div className="text-xs font-medium text-muted-foreground uppercase mt-1">Logged in as {currentUser.role.replace('_', ' ')}</div>
                    </div>
                </div>

                {/* Controls (Right) */}
                <div className="flex items-center gap-2 bg-muted/50 p-1 rounded-xl w-full md:w-auto overflow-x-auto">
                    <button
                        onClick={() => setIsManagementMode(!isManagementMode)}
                        className={cn(
                            "px-3 py-1.5 rounded-lg text-xs font-bold transition-all whitespace-nowrap flex items-center gap-1",
                            isManagementMode
                                ? "bg-background text-foreground shadow-sm ring-1 ring-border"
                                : "text-muted-foreground hover:text-foreground"
                        )}
                    >
                        <Shield className="w-3 h-3" />
                        {isManagementMode ? "Close Admin" : "Access Control"}
                    </button>
                    <div className="w-px h-4 bg-border/50 mx-1" />

                    {!isManagementMode && clubStaff.map(member => (
                        <button
                            key={member.id}
                            onClick={() => setActiveRole(member.role)}
                            className={cn(
                                "px-3 py-1.5 rounded-lg text-xs font-medium whitespace-nowrap transition-all",
                                activeRole === member.role
                                    ? "bg-background shadow-sm text-foreground ring-1 ring-border"
                                    : "text-muted-foreground hover:text-foreground"
                            )}
                        >
                            {member.role === activeRole ? 'View as ' : ''}{member.role.replace('_', ' ')}
                        </button>
                    ))}
                    {!isManagementMode && (
                        <button
                            onClick={() => setIsAddModalOpen(true)}
                            className="px-3 py-1.5 rounded-lg text-xs font-bold bg-primary/10 text-primary hover:bg-primary/20 transition-colors flex items-center gap-1 whitespace-nowrap"
                        >
                            <UserPlus className="w-3 h-3" /> Hire
                        </button>
                    )}
                </div>
            </div>

            {/* Modals */}
            <AddStaffModal
                isOpen={isAddModalOpen}
                onClose={() => setIsAddModalOpen(false)}
                onAdd={handleAddStaff}
            />

            <PushToAthletesModal
                isOpen={isPushModalOpen}
                onClose={() => setIsPushModalOpen(false)}
                planTitle={activePlanForPush}
                clubId={clubId}
            />

            <StaffDetailModal
                isOpen={isDetailModalOpen}
                onClose={() => setIsDetailModalOpen(false)}
                staff={currentUser}
            />

            {/* Content Switcher */}
            {isManagementMode ? (
                <StaffAccessManager
                    staff={clubStaff}
                    onInvite={() => setIsAddModalOpen(true)}
                    onManage={(id) => {
                        // Find staff and open detail
                        const s = clubStaff.find(m => m.id === id);
                        if (s) {
                            // Set as current user to view detail (hack for demo)
                            setActiveRole(s.role);
                            setIsDetailModalOpen(true);
                        }
                    }}
                />
            ) : activeRole === 'physio' ? (
                <PhysioMedicalDashboard />
            ) : (
                <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
                    {/* ... Existing Dashboard Content ... */}
                    {/* LEFT: Planning & Routines */}
                    <div className="lg:col-span-2 space-y-6">

                        {/* Daily Session Plan */}
                        <div className="bg-card border rounded-2xl p-6 shadow-sm">
                            <div className="flex items-center justify-between mb-6">
                                <h3 className="font-bold text-lg flex items-center gap-2">
                                    <ClipboardList className="w-5 h-5 text-orange-500" /> Daily Session Plan
                                </h3>
                                <button className="flex items-center gap-2 text-xs font-bold bg-orange-500 text-white px-3 py-1.5 rounded-lg shadow-lg shadow-orange-500/20 hover:bg-orange-600 transition-colors"
                                    onClick={() => {
                                        setActivePlanForPush("Daily High Press Drill");
                                        setIsPushModalOpen(true);
                                    }}
                                >
                                    <Send className="w-3 h-3" /> Push to Athletes
                                </button>
                            </div>

                            <div className="space-y-3">
                                {clubPlans.filter(p => p.type === 'daily').map(plan => (
                                    <div key={plan.id} className="flex items-center justify-between p-4 rounded-xl border bg-muted/20 hover:bg-muted/40 transition-colors group">
                                        <div className="flex items-center gap-4">
                                            <div className="w-10 h-10 rounded-lg bg-orange-500/10 flex items-center justify-center text-orange-600">
                                                <Activity className="w-5 h-5" />
                                            </div>
                                            <div>
                                                <div className="font-bold flex items-center gap-2">
                                                    {plan.title}
                                                    {plan.status === 'draft' && <span className="text-[10px] bg-yellow-100 text-yellow-700 px-1.5 rounded-full">Draft</span>}
                                                </div>
                                                <div className="text-xs text-muted-foreground flex items-center gap-3">
                                                    <span className="flex items-center gap-1"><Users className="w-3 h-3" /> {plan.assignedTo}</span>
                                                    <span>•</span>
                                                    <span>Week {plan.week}</span>
                                                </div>
                                            </div>
                                        </div>
                                        <button className="p-2 hover:bg-background rounded-full transition-colors opacity-0 group-hover:opacity-100">
                                            <CalendarIcon className="w-4 h-4" />
                                        </button>
                                    </div>
                                ))}
                                <button className="w-full py-3 border-2 border-dashed rounded-xl text-sm font-bold text-muted-foreground hover:text-primary hover:border-primary/50 transition-colors flex items-center justify-center gap-2">
                                    <FileText className="w-4 h-4" /> Create New Drill
                                </button>
                            </div>
                        </div>

                        {/* Seasonal Macro Cycle */}
                        {canEditMacro && (
                            <div className="bg-card border rounded-2xl p-6 shadow-sm opacity-80 hover:opacity-100 transition-opacity">
                                <div className="flex items-center justify-between mb-4">
                                    <h3 className="font-bold text-lg flex items-center gap-2">
                                        <CalendarIcon className="w-5 h-5 text-blue-500" /> Seasonal Macro-Cycle
                                    </h3>
                                    <span className="text-xs font-bold bg-blue-100 text-blue-700 px-2 py-1 rounded-lg">2025 Season</span>
                                </div>
                                <div className="h-32 bg-muted/30 rounded-xl flex items-center justify-center border-2 border-dashed">
                                    <div className="text-center text-sm text-muted-foreground">
                                        <div className="font-bold">Interactive Timeline Visualization</div>
                                        <div>(Coming Soon: Drag & Drop Periodization)</div>
                                    </div>
                                </div>
                            </div>
                        )}
                    </div>

                    {/* RIGHT: Lab & Comms */}
                    <div className="space-y-6">
                        {/* Lab Data Input */}
                        <div className="bg-card border rounded-2xl p-6 shadow-sm">
                            <h3 className="font-bold text-lg flex items-center gap-2 mb-4">
                                <Beaker className="w-5 h-5 text-purple-500" /> The Lab
                            </h3>

                            {canAccessLab ? (
                                <div className="space-y-4">
                                    <div className="p-3 rounded-xl bg-purple-500/5 border border-purple-500/10">
                                        <div className="text-xs font-bold text-purple-700 mb-2 uppercase tracking-wide">Pending Tests</div>
                                        <div className="space-y-2">
                                            <div className="flex justify-between items-center text-sm p-2 bg-background rounded-lg border">
                                                <span>VO2 Max (First Team)</span>
                                                <button className="text-xs bg-purple-100 text-purple-700 px-2 py-1 rounded hover:bg-purple-200 font-bold">Input</button>
                                            </div>
                                            <div className="flex justify-between items-center text-sm p-2 bg-background rounded-lg border">
                                                <span>Lactate (U19s)</span>
                                                <button className="text-xs bg-purple-100 text-purple-700 px-2 py-1 rounded hover:bg-purple-200 font-bold">Input</button>
                                            </div>
                                        </div>
                                    </div>
                                    <button className="w-full py-2 bg-purple-600 text-white rounded-xl font-bold text-sm shadow-md hover:bg-purple-700 transition-colors">
                                        Open Lab Dashboard
                                    </button>
                                </div>
                            ) : (
                                <div className="h-40 flex items-center justify-center text-center p-4 bg-muted/20 rounded-xl border border-dashed">
                                    <div className="text-sm text-muted-foreground">
                                        <div className="font-bold mb-1">Restricted Access</div>
                                        Medical Staff Only
                                    </div>
                                </div>
                            )}
                        </div>

                        {/* Squad Status */}
                        <div className="bg-card border rounded-2xl p-5 shadow-sm">
                            <h3 className="font-bold text-sm text-muted-foreground mb-3 uppercase tracking-wider">Squad Availability</h3>
                            <div className="flex items-center gap-4 mb-4">
                                <div className="text-center">
                                    <div className="text-2xl font-black text-green-500">22</div>
                                    <div className="text-[10px] font-bold text-muted-foreground">Available</div>
                                </div>
                                <div className="w-px h-8 bg-border" />
                                <div className="text-center">
                                    <div className="text-2xl font-black text-red-500">3</div>
                                    <div className="text-[10px] font-bold text-muted-foreground">Injured</div>
                                </div>
                                <div className="w-px h-8 bg-border" />
                                <div className="text-center">
                                    <div className="text-2xl font-black text-orange-500">85%</div>
                                    <div className="text-[10px] font-bold text-muted-foreground">Avg Load</div>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            )}
        </div>
    );
}
