"use client";

import { useState } from "react";
import {
    Search,
    FileText,
    Mail,
    Shield,
    CheckCircle,
    Clock,
    ChevronRight,
    UserPlus,
    UserCheck,
    Briefcase
} from "lucide-react";
import { cn } from "@/lib/utils";
import { MediaKitBuilder } from "./media-kit-builder";

// Mock Data
const OFFERS = [
    {
        id: 1,
        club: "Manchester City Academy",
        type: "Trial Invite",
        date: "Today, 10:00 AM",
        status: "New",
        summary: "Invitation to attend U18 closed trials in January.",
        logo: "🔵"
    },
    {
        id: 2,
        club: "Bayern Munich",
        type: "Transfer Inquiry",
        date: "Yesterday",
        status: "Pending Agent Review",
        summary: "Preliminary inquiry regarding contract availability.",
        logo: "🔴"
    },
    {
        id: 3,
        club: "Local Gazette",
        type: "Media Request",
        date: "Dec 18",
        status: "Managed",
        summary: "Interview request for 'Rising Stars' column.",
        logo: "📰"
    }
];

export function ScoutsModule({ username }: { username?: string }) {
    const [activeTab, setActiveTab] = useState<'inbox' | 'representation' | 'media-kit'>('inbox');
    const [managementMode, setManagementMode] = useState<'self' | 'agent'>('self');
    const [delegateEmail, setDelegateEmail] = useState("");

    const targetUsername = username || 'sarah-jenkins';

    return (
        <div className="space-y-6 animate-in fade-in slide-in-from-bottom-4 duration-700">

            {/* Top Stats */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                <div className="bg-card border rounded-2xl p-6 shadow-sm">
                    <p className="text-sm font-bold text-muted-foreground uppercase">Active Inquiries</p>
                    <h3 className="text-3xl font-black mt-2">3</h3>
                    <p className="text-xs text-green-500 font-bold mt-1">2 New this week</p>
                </div>
                <div className="bg-card border rounded-2xl p-6 shadow-sm">
                    <p className="text-sm font-bold text-muted-foreground uppercase">Scout Views</p>
                    <h3 className="text-3xl font-black mt-2">1,240</h3>
                    <p className="text-xs text-green-500 font-bold mt-1">+15% vs last month</p>
                </div>
                <div className="bg-card border rounded-2xl p-6 shadow-sm">
                    <p className="text-sm font-bold text-muted-foreground uppercase">Rep Status</p>
                    <h3 className="text-xl font-black mt-2 flex items-center gap-2">
                        {managementMode === 'self' ? (
                            <><span className="w-3 h-3 bg-blue-500 rounded-full animate-pulse" /> Self-Managed</>
                        ) : (
                            <><span className="w-3 h-3 bg-green-500 rounded-full" /> Agent-Managed</>
                        )}
                    </h3>
                    <button
                        onClick={() => setActiveTab('representation')}
                        className="text-xs text-primary font-bold mt-1 hover:underline"
                    >
                        Change Settings
                    </button>
                </div>
            </div>

            {/* Navigation Tabs */}
            <div className="flex gap-4 border-b overflow-x-auto">
                <button
                    onClick={() => setActiveTab('inbox')}
                    className={cn(
                        "pb-3 px-4 text-sm font-bold border-b-2 transition-colors flex items-center gap-2 whitespace-nowrap",
                        activeTab === 'inbox' ? "border-primary text-primary" : "border-transparent text-muted-foreground hover:text-foreground"
                    )}
                >
                    <Mail className="w-4 h-4" />
                    Offers Inbox
                </button>
                <button
                    onClick={() => setActiveTab('representation')}
                    className={cn(
                        "pb-3 px-4 text-sm font-bold border-b-2 transition-colors flex items-center gap-2",
                        activeTab === 'representation' ? "border-primary text-primary" : "border-transparent text-muted-foreground hover:text-foreground"
                    )}
                >
                    <Shield className="w-4 h-4" />
                    Representation & Delegation
                </button>
                <button
                    onClick={() => setActiveTab('media-kit')}
                    className={cn(
                        "pb-3 px-4 text-sm font-bold border-b-2 transition-colors flex items-center gap-2 whitespace-nowrap",
                        activeTab === 'media-kit' ? "border-primary text-primary" : "border-transparent text-muted-foreground hover:text-foreground"
                    )}
                >
                    <FileText className="w-4 h-4" />
                    Media Kit Generator
                </button>
            </div>

            {/* Content Area */}
            <div className="bg-card border rounded-2xl shadow-xl overflow-hidden min-h-[400px]">

                {/* Inbox Tab */}
                {activeTab === 'inbox' && (
                    <div className="divide-y">
                        {OFFERS.map((offer) => (
                            <div key={offer.id} className="p-6 hover:bg-muted/30 transition-colors group cursor-pointer">
                                <div className="flex flex-col md:flex-row gap-6 items-start md:items-center">
                                    <div className="w-12 h-12 bg-muted rounded-full flex items-center justify-center text-2xl shadow-sm border">
                                        {offer.logo}
                                    </div>
                                    <div className="flex-1">
                                        <div className="flex justify-between items-start">
                                            <div>
                                                <h4 className="font-bold text-lg">{offer.club}</h4>
                                                <p className="font-medium text-sm text-primary flex items-center gap-2">
                                                    <Briefcase className="w-3 h-3" /> {offer.type}
                                                </p>
                                            </div>
                                            <span className="text-xs font-bold text-muted-foreground bg-muted px-2 py-1 rounded">
                                                {offer.date}
                                            </span>
                                        </div>
                                        <p className="text-foreground/80 mt-2 text-sm max-w-2xl">{offer.summary}</p>
                                    </div>
                                    <div className="flex items-center gap-4 min-w-[140px] justify-end">
                                        <div className={cn(
                                            "px-3 py-1 rounded-full text-xs font-bold uppercase",
                                            offer.status === 'New' ? "bg-red-500/10 text-red-600 animate-pulse" :
                                                offer.status === 'Managed' ? "bg-green-500/10 text-green-600" :
                                                    "bg-yellow-500/10 text-yellow-600"
                                        )}>
                                            {offer.status}
                                        </div>
                                        {offer.type !== 'Media Request' && (
                                            <button
                                                className="hidden group-hover:flex items-center gap-1 text-xs font-bold text-primary bg-primary/10 px-3 py-1.5 rounded-lg transition-all"
                                                title="Save to Contract Vault"
                                                onClick={(e) => {
                                                    e.stopPropagation();
                                                    alert("Offer saved to Contract Vault!");
                                                }}
                                            >
                                                <FileText className="w-3 h-3" /> Save to Vault
                                            </button>
                                        )}
                                        <ChevronRight className="w-5 h-5 text-muted-foreground group-hover:text-primary transition-colors" />
                                    </div>
                                </div>
                            </div>
                        ))}
                        {OFFERS.length === 0 && (
                            <div className="p-12 text-center text-muted-foreground">
                                <Search className="w-12 h-12 mx-auto mb-4 opacity-50" />
                                <h3 className="font-bold text-lg">No New Offers</h3>
                                <p>Your inbox is empty. Keep performing to attract scouts!</p>
                            </div>
                        )}
                    </div>
                )}

                {/* Representation Tab */}
                {activeTab === 'representation' && (
                    <div className="p-8 max-w-3xl mx-auto space-y-10">
                        {/* Control Mode Toggle */}
                        <div className="space-y-4">
                            <h3 className="text-xl font-black">Offer Management Mode</h3>
                            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                                <button
                                    onClick={() => setManagementMode('self')}
                                    className={cn(
                                        "p-6 rounded-2xl border-2 text-left transition-all relative overflow-hidden",
                                        managementMode === 'self' ? "border-primary bg-primary/5 ring-1 ring-primary" : "border-muted hover:border-primary/50"
                                    )}
                                >
                                    <div className="flex items-center gap-3 mb-3">
                                        <UserCheck className="w-6 h-6 text-foreground" />
                                        <span className="font-bold text-lg">Self-Managed</span>
                                    </div>
                                    <p className="text-sm text-muted-foreground leading-relaxed">
                                        You receive all offer emails directly. You negotiate and reply to clubs personally.
                                    </p>
                                    {managementMode === 'self' && <CheckCircle className="absolute top-4 right-4 text-primary w-5 h-5" />}
                                </button>

                                <button
                                    onClick={() => setManagementMode('agent')}
                                    className={cn(
                                        "p-6 rounded-2xl border-2 text-left transition-all relative overflow-hidden",
                                        managementMode === 'agent' ? "border-primary bg-primary/5 ring-1 ring-primary" : "border-muted hover:border-primary/50"
                                    )}
                                >
                                    <div className="flex items-center gap-3 mb-3">
                                        <UserPlus className="w-6 h-6 text-foreground" />
                                        <span className="font-bold text-lg">Agent / Guardian</span>
                                    </div>
                                    <p className="text-sm text-muted-foreground leading-relaxed">
                                        Delegate authority. Offers are forwarded to your trusted representative automatically.
                                    </p>
                                    {managementMode === 'agent' && <CheckCircle className="absolute top-4 right-4 text-primary w-5 h-5" />}
                                </button>
                            </div>
                        </div>

                        {/* Delegation Form */}
                        {managementMode === 'agent' && (
                            <div className="bg-muted/30 p-6 rounded-2xl border space-y-4 animate-in fade-in slide-in-from-top-4">
                                <h4 className="font-bold text-lg flex items-center gap-2">
                                    <Mail className="w-5 h-5" /> Invite Representative
                                </h4>
                                <p className="text-sm text-muted-foreground">
                                    Enter the email of your agent, parent, or manager. They will receive an invite to access your "Scouts" module.
                                </p>
                                <div className="flex gap-3">
                                    <input
                                        type="email"
                                        value={delegateEmail}
                                        onChange={(e) => setDelegateEmail(e.target.value)}
                                        placeholder="agent@example.com"
                                        className="flex-1 bg-background border rounded-xl px-4 py-3"
                                    />
                                    <button className="bg-primary text-primary-foreground font-bold px-6 rounded-xl hover:bg-primary/90 transition-colors">
                                        Send Invite
                                    </button>
                                </div>
                            </div>
                        )}
                    </div>
                )}

                {/* Media Kit Tab */}
                {activeTab === 'media-kit' && (
                    <MediaKitBuilder username={targetUsername} />
                )}
            </div>
        </div>
    );
}
