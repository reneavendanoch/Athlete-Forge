"use client";

import { useState } from "react";
import {
    Search,
    MoreHorizontal,
    Filter,
    CheckCircle,
    XCircle,
    Clock,
    MessageSquare,
    DollarSign,
    Briefcase,
    Calendar,
    ChevronRight,
    ExternalLink
} from "lucide-react";
import { cn } from "@/lib/utils";

// Mock Data Types
interface CollaborationRequest {
    id: string;
    brandName: string;
    brandLogo: string;
    title: string;
    type: "Sponsorship" | "UGC" | "Ambassador" | "Event";
    status: "Pending" | "Active" | "Completed" | "Declined";
    offerAmount: string;
    date: string;
    description: string;
}

// Mock Data
const MOCK_REQUESTS: CollaborationRequest[] = [
    {
        id: "1",
        brandName: "Nike",
        brandLogo: "https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=100&h=100&fit=crop",
        title: "Summer '25 Campaign Ambassador",
        type: "Ambassador",
        status: "Pending",
        offerAmount: "$15,000",
        date: "2 days ago",
        description: "We are looking for elite athletes to represent our new summer training collection. Deliverables include 3 IG posts and 1 TikTok."
    },
    {
        id: "2",
        brandName: "Gatorade",
        brandLogo: "https://images.unsplash.com/photo-1622483767028-3f66f32aef97?w=100&h=100&fit=crop",
        title: "Hydration Series Content",
        type: "UGC",
        status: "Active",
        offerAmount: "$5,000",
        date: "1 week ago",
        description: "Create a 60s video showcasing your hydration routine during intense practice."
    },
    {
        id: "3",
        brandName: "RecoveryInc",
        brandLogo: "https://images.unsplash.com/photo-1596464716127-f9a0639b5ae7?w=100&h=100&fit=crop",
        title: "Massage Gun Partnership",
        type: "Sponsorship",
        status: "Completed",
        offerAmount: "$2,500 + Product",
        date: "2 months ago",
        description: "Received product and posted review. Campaign successful."
    },
    {
        id: "4",
        brandName: "Local Gym",
        brandLogo: "https://images.unsplash.com/photo-1534438327276-14e5300c3a48?w=100&h=100&fit=crop",
        title: "Guest Coach Appearance",
        type: "Event",
        status: "Declined",
        offerAmount: "$500",
        date: "3 weeks ago",
        description: "Come speak to our youth team about your journey."
    }
];

export function CollaborationsModule() {
    const [filter, setFilter] = useState("All");

    const getStatusColor = (status: string) => {
        switch (status) {
            case "Pending": return "text-yellow-600 bg-yellow-500/10 border-yellow-500/20";
            case "Active": return "text-blue-600 bg-blue-500/10 border-blue-500/20";
            case "Completed": return "text-green-600 bg-green-500/10 border-green-500/20";
            case "Declined": return "text-red-600 bg-red-500/10 border-red-500/20";
            default: return "text-muted-foreground bg-muted";
        }
    };

    return (
        <div className="space-y-6 animate-in fade-in slide-in-from-bottom-4 duration-700">

            {/* KPI Cards */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                <div className="bg-card border rounded-2xl p-6 shadow-sm flex flex-col justify-between">
                    <div>
                        <p className="text-sm font-bold text-muted-foreground uppercase tracking-wider mb-2">Active Deals</p>
                        <h3 className="text-3xl font-black tracking-tighter">€7.5k</h3>
                    </div>
                    <div className="mt-4 flex items-center gap-2 text-sm font-medium text-green-500">
                        <Briefcase className="w-4 h-4" />
                        <span>2 Campaigns in progress</span>
                    </div>
                </div>
                <div className="bg-card border rounded-2xl p-6 shadow-sm flex flex-col justify-between">
                    <div>
                        <p className="text-sm font-bold text-muted-foreground uppercase tracking-wider mb-2">Pending Requests</p>
                        <h3 className="text-3xl font-black tracking-tighter">1</h3>
                    </div>
                    <div className="mt-4 flex items-center gap-2 text-sm font-medium text-yellow-500">
                        <Clock className="w-4 h-4" />
                        <span>Action required</span>
                    </div>
                </div>
                <div className="bg-card border rounded-2xl p-6 shadow-sm flex flex-col justify-between">
                    <div>
                        <p className="text-sm font-bold text-muted-foreground uppercase tracking-wider mb-2">Total Earned (YTD)</p>
                        <h3 className="text-3xl font-black tracking-tighter">€42.8k</h3>
                    </div>
                    <div className="mt-4 flex items-center gap-2 text-sm font-medium text-muted-foreground">
                        <DollarSign className="w-4 h-4" />
                        <span>+12% vs last year</span>
                    </div>
                </div>
            </div>

            {/* Requests List */}
            <div className="bg-card border rounded-2xl shadow-xl overflow-hidden">
                <div className="p-6 border-b flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                    <div>
                        <h2 className="text-xl font-black tracking-tight">Collaboration Requests</h2>
                        <p className="text-muted-foreground text-sm">Manage incoming offers from brands and partners.</p>
                    </div>
                    <div className="flex items-center gap-2">
                        <div className="relative">
                            <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
                            <input
                                type="text"
                                placeholder="Search..."
                                className="pl-9 pr-4 py-2 bg-muted rounded-full text-sm outline-none w-[200px]"
                            />
                        </div>
                        <button className="p-2 hover:bg-muted rounded-full border">
                            <Filter className="w-4 h-4 text-muted-foreground" />
                        </button>
                    </div>
                </div>

                <div className="divide-y">
                    {MOCK_REQUESTS.map((req) => (
                        <div key={req.id} className="p-6 hover:bg-muted/30 transition-colors group">
                            <div className="flex flex-col md:flex-row gap-6">
                                {/* Brand & Logo */}
                                <div className="flex md:flex-col items-center md:items-start gap-4 md:w-[200px] shrink-0">
                                    <div className="w-16 h-16 rounded-xl overflow-hidden border bg-white p-2">
                                        <img src={req.brandLogo} alt={req.brandName} className="w-full h-full object-contain" />
                                    </div>
                                    <div>
                                        <h3 className="font-bold text-lg">{req.brandName}</h3>
                                        <div className={cn("inline-flex px-2 py-0.5 rounded-full text-[10px] font-bold uppercase", getStatusColor(req.status))}>
                                            {req.status}
                                        </div>
                                    </div>
                                </div>

                                {/* Details */}
                                <div className="flex-1 space-y-2">
                                    <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
                                        <h4 className="font-bold text-lg">{req.title}</h4>
                                        <p className="font-bold text-green-600 bg-green-500/5 px-2 py-1 rounded-md">{req.offerAmount}</p>
                                    </div>
                                    <div className="flex items-center gap-4 text-xs text-muted-foreground font-medium uppercase tracking-wide">
                                        <span className="flex items-center gap-1"><Briefcase className="w-3 h-3" /> {req.type}</span>
                                        <span className="flex items-center gap-1"><Calendar className="w-3 h-3" /> {req.date}</span>
                                    </div>
                                    <p className="text-sm text-foreground/80 leading-relaxed max-w-2xl">
                                        {req.description}
                                    </p>

                                    {/* Action Area */}
                                    {req.status === "Pending" && (
                                        <div className="pt-4 flex items-center gap-3">
                                            <button className="bg-primary text-primary-foreground font-bold py-2 px-6 rounded-xl hover:bg-primary/90 transition-all shadow-md text-sm">
                                                Accept Offer
                                            </button>
                                            <button className="bg-card border border-input hover:bg-muted font-bold py-2 px-6 rounded-xl transition-all text-sm">
                                                Negotiate
                                            </button>
                                            <button className="text-red-500 hover:bg-red-500/10 font-bold py-2 px-4 rounded-xl transition-all text-sm">
                                                Decline
                                            </button>
                                        </div>
                                    )}
                                    {req.status === "Active" && (
                                        <div className="pt-4">
                                            <button className="text-primary font-bold text-sm flex items-center gap-2 hover:underline">
                                                View Contract Details <ChevronRight className="w-4 h-4" />
                                            </button>
                                        </div>
                                    )}
                                </div>
                            </div>
                        </div>
                    ))}
                </div>
            </div>

        </div>
    );
}
