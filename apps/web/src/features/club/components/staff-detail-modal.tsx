"use client";

import { Dialog, DialogContent, DialogHeader, DialogTitle } from "@/components/ui/dialog";
import { StaffMember } from "../data/mock-coaching-data";
import { useState } from "react";
import { cn } from "@/lib/utils";
import { FileText, Award, TrendingUp, Shield, Key, Download, Eye, Bot } from "lucide-react";

interface StaffDetailModalProps {
    isOpen: boolean;
    onClose: () => void;
    staff: StaffMember;
}

export function StaffDetailModal({ isOpen, onClose, staff }: StaffDetailModalProps) {
    const [activeTab, setActiveTab] = useState<"profile" | "docs" | "performance">("profile");

    // Mock Documents
    const documents = [
        { id: "d1", name: "Employment Contract 2024-25", type: "PDF", date: "2024-06-15", status: "Signed" },
        { id: "d2", name: "Non-Disclosure Agreement", type: "PDF", date: "2024-06-15", status: "Signed" },
        { id: "d3", name: "Season Objectives & KPI Targets", type: "DOCX", date: "2024-08-01", status: "Active" },
        { id: "d4", name: "Medical Staff Code of Conduct", type: "PDF", date: "2024-06-20", status: "Signed" },
    ];

    // Mock AI Projections
    const performanceMetrics = [
        { label: "Squad Availability Target", current: 92, target: 95, unit: "%" },
        { label: "Rehab Efficiency Score", current: 8.5, target: 9.0, unit: "/10" },
        { label: "Preventable Injury Rate", current: 2, target: 0, unit: "cases" },
    ];

    return (
        <Dialog open={isOpen} onOpenChange={onClose}>
            <DialogContent className="max-w-4xl h-[80vh] flex flex-col p-0 overflow-hidden bg-background">

                {/* Header */}
                <div className="p-6 border-b flex items-start gap-5 bg-muted/20">
                    <img
                        src={staff.avatar}
                        alt={staff.name}
                        className="w-20 h-20 rounded-2xl object-cover border-4 border-background shadow-lg"
                    />
                    <div className="flex-1">
                        <div className="flex justify-between items-start">
                            <div>
                                <h2 className="text-2xl font-black">{staff.name}</h2>
                                <div className="text-muted-foreground flex items-center gap-2 font-medium">
                                    <span className="capitalize">{staff.role.replace('_', ' ')}</span>
                                    <span>•</span>
                                    <span>Full Time</span>
                                </div>
                            </div>
                            <div className="flex gap-2">
                                <button className="px-4 py-2 bg-primary/10 text-primary font-bold rounded-lg text-sm hover:bg-primary/20 transition-colors">
                                    Edit Profile
                                </button>
                            </div>
                        </div>

                        {/* Tabs */}
                        <div className="flex gap-6 mt-6">
                            {[
                                { id: "profile", label: "Profile & Access", icon: Key },
                                { id: "docs", label: "Document Vault", icon: FileText },
                                { id: "performance", label: "Performance & AI", icon: Bot },
                            ].map((tab) => (
                                <button
                                    key={tab.id}
                                    onClick={() => setActiveTab(tab.id as any)}
                                    className={cn(
                                        "flex items-center gap-2 pb-3 text-sm font-bold border-b-2 transition-all",
                                        activeTab === tab.id
                                            ? "border-primary text-primary"
                                            : "border-transparent text-muted-foreground hover:text-foreground"
                                    )}
                                >
                                    <tab.icon className="w-4 h-4" />
                                    {tab.label}
                                </button>
                            ))}
                        </div>
                    </div>
                </div>

                {/* Content Area */}
                <div className="flex-1 overflow-y-auto p-6 bg-muted/10">

                    {/* PROFILE TAB */}
                    {activeTab === "profile" && (
                        <div className="space-y-6">
                            <div className="grid grid-cols-2 gap-6">
                                <div className="bg-card p-6 rounded-xl border space-y-4">
                                    <h3 className="font-bold flex items-center gap-2">
                                        <Shield className="w-5 h-5 text-blue-500" /> Credentials
                                    </h3>
                                    <div className="space-y-3">
                                        <div className="flex justify-between py-2 border-b">
                                            <span className="text-sm text-muted-foreground">System Role</span>
                                            <span className="font-mono text-sm font-bold capitalize">{staff.role}</span>
                                        </div>
                                        <div className="flex justify-between py-2 border-b">
                                            <span className="text-sm text-muted-foreground">Last Login</span>
                                            <span className="text-sm font-bold">Today, 09:42 AM</span>
                                        </div>
                                        <div className="flex justify-between py-2 border-b">
                                            <span className="text-sm text-muted-foreground">Access Level</span>
                                            <span className="text-xs bg-green-100 text-green-700 px-2 py-0.5 rounded-full font-bold">Level 3 (High)</span>
                                        </div>
                                    </div>
                                    <button className="w-full mt-2 py-2 border rounded-lg text-sm font-bold hover:bg-muted transition-colors">
                                        Reset Password
                                    </button>
                                </div>

                                <div className="bg-card p-6 rounded-xl border space-y-4">
                                    <h3 className="font-bold flex items-center gap-2">
                                        <Award className="w-5 h-5 text-orange-500" /> Qualifications
                                    </h3>
                                    <div className="space-y-2">
                                        <div className="text-sm p-3 bg-muted/30 rounded-lg">
                                            <div className="font-bold">UEFA Pro License</div>
                                            <div className="text-xs text-muted-foreground">Valid until 2026</div>
                                        </div>
                                        <div className="text-sm p-3 bg-muted/30 rounded-lg">
                                            <div className="font-bold">MSc Sports Science</div>
                                            <div className="text-xs text-muted-foreground">University of Lisbon</div>
                                        </div>
                                    </div>
                                    <button className="w-full mt-2 py-2 border-2 border-dashed rounded-lg text-sm font-bold text-muted-foreground hover:border-primary/50 hover:text-primary transition-colors">
                                        + Add Qualification
                                    </button>
                                </div>
                            </div>
                        </div>
                    )}

                    {/* DOCUMENTS TAB */}
                    {activeTab === "docs" && (
                        <div className="space-y-4">
                            <div className="flex justify-between items-center mb-2">
                                <h3 className="font-bold text-lg">Employment & Legal</h3>
                                <button className="text-sm bg-primary text-primary-foreground px-4 py-2 rounded-lg font-bold shadow-md hover:bg-primary/90">
                                    Upload Document
                                </button>
                            </div>
                            <div className="bg-card rounded-xl border overflow-hidden">
                                {documents.map((doc, i) => (
                                    <div key={doc.id} className={cn("flex items-center justify-between p-4 hover:bg-muted/30 transition-colors", i !== documents.length - 1 && "border-b")}>
                                        <div className="flex items-center gap-4">
                                            <div className="p-3 bg-blue-500/10 text-blue-600 rounded-lg">
                                                <FileText className="w-5 h-5" />
                                            </div>
                                            <div>
                                                <div className="font-bold text-sm">{doc.name}</div>
                                                <div className="text-xs text-muted-foreground flex gap-2">
                                                    <span>{doc.type}</span>
                                                    <span>•</span>
                                                    <span>{doc.date}</span>
                                                </div>
                                            </div>
                                        </div>
                                        <div className="flex items-center gap-4">
                                            <span className="px-2.5 py-1 rounded-full text-xs font-bold bg-green-100 text-green-700">
                                                {doc.status}
                                            </span>
                                            <div className="flex gap-2">
                                                <button className="p-2 hover:bg-muted rounded-full text-muted-foreground hover:text-foreground">
                                                    <Eye className="w-4 h-4" />
                                                </button>
                                                <button className="p-2 hover:bg-muted rounded-full text-muted-foreground hover:text-foreground">
                                                    <Download className="w-4 h-4" />
                                                </button>
                                            </div>
                                        </div>
                                    </div>
                                ))}
                            </div>
                        </div>
                    )}

                    {/* PERFORMANCE TAB */}
                    {activeTab === "performance" && (
                        <div className="space-y-6">
                            {/* AI Projection Header */}
                            <div className="bg-gradient-to-r from-indigo-600 to-violet-600 rounded-2xl p-6 text-white shadow-lg relative overflow-hidden">
                                <div className="absolute top-0 right-0 w-64 h-64 bg-white/10 rounded-full blur-3xl translate-x-1/2 -translate-y-1/2" />
                                <div className="relative z-10">
                                    <div className="flex items-center gap-2 mb-2 opacity-90">
                                        <Bot className="w-5 h-5" />
                                        <span className="text-sm font-bold uppercase tracking-wider">Athena AI Analysis</span>
                                    </div>
                                    <h3 className="text-2xl font-black mb-2">Performance Projection</h3>
                                    <p className="opacity-90 max-w-xl">
                                        Based on current season data, {staff.name} is tracking <strong>12% above</strong> the expected baseline for squad output efficiency.
                                    </p>
                                </div>
                            </div>

                            <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
                                {/* Metrics Cards */}
                                {performanceMetrics.map((metric) => (
                                    <div key={metric.label} className="bg-card p-5 rounded-xl border shadow-sm">
                                        <div className="text-xs text-muted-foreground font-bold uppercase mb-2">{metric.label}</div>
                                        <div className="flex items-end gap-2">
                                            <span className="text-3xl font-black">{metric.current}{metric.unit}</span>
                                            <span className="text-sm text-muted-foreground mb-1">/ {metric.target}{metric.unit}</span>
                                        </div>
                                        <div className="w-full bg-muted/50 h-2 rounded-full mt-3 overflow-hidden">
                                            <div
                                                className="bg-primary h-full rounded-full"
                                                style={{ width: `${(metric.current / metric.target) * 100}%` }}
                                            />
                                        </div>
                                    </div>
                                ))}
                            </div>

                            {/* Chart Placeholder */}
                            <div className="bg-card p-6 rounded-xl border shadow-sm">
                                <h4 className="font-bold flex items-center gap-2 mb-6">
                                    <TrendingUp className="w-5 h-5 text-green-500" /> Monthly Impact Analysis
                                </h4>
                                <div className="h-64 flex items-end justify-between px-4 gap-2">
                                    {[65, 78, 72, 85, 88, 92, 90, 95].map((val, i) => (
                                        <div key={i} className="flex-1 flex flex-col justify-end group cursor-pointer">
                                            <div
                                                className="w-full bg-primary/20 group-hover:bg-primary transition-all rounded-t-sm relative"
                                                style={{ height: `${val}%` }}
                                            >
                                                <div className="absolute -top-8 left-1/2 -translate-x-1/2 bg-popover text-popover-foreground text-xs font-bold px-2 py-1 rounded opacity-0 group-hover:opacity-100 transition-opacity shadow-lg">
                                                    {val}%
                                                </div>
                                            </div>
                                            <div className="text-xs text-center text-muted-foreground mt-2 font-mono">
                                                M{i + 1}
                                            </div>
                                        </div>
                                    ))}
                                </div>
                            </div>
                        </div>
                    )}

                </div>
            </DialogContent>
        </Dialog>
    );
}
