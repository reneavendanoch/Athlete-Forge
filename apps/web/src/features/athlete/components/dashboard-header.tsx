"use client";

import { useState, useTransition } from "react";
import { AddEarningModal } from "./add-earning-modal";
import { AddEventModal } from "./add-event-modal";
import { Plus, Settings, Search, Database } from "lucide-react";
import { KPICard } from "./kpi-card";
import { DollarSign, Calendar, Activity, Users } from "lucide-react";
import { seedDashboardData } from "@/app/dashboard/seed-actions";
import { useToast } from "@/components/ui/use-toast";

interface DashboardHeaderProps {
    metrics: {
        totalEarnings: string;
        score: number | string;
        rank: string;
        views: number;
    }
}

export function DashboardHeader({ metrics }: DashboardHeaderProps) {
    const [isEarningModalOpen, setIsEarningModalOpen] = useState(false);
    const [isEventModalOpen, setIsEventModalOpen] = useState(false);
    const [isPending, startTransition] = useTransition();
    const { toast } = useToast();

    const handleSeedData = () => {
        startTransition(async () => {
            await seedDashboardData();
            toast({
                title: "Data Simulated",
                description: "Dashboard populated with sample data.",
            });
        });
    };

    return (
        <>
            {/* Top Bar */}
            <div className="flex items-center justify-between mb-8">
                <div>
                    <h1 className="text-3xl font-black tracking-tight text-foreground">Command Center</h1>
                    <p className="text-muted-foreground">Welcome back, Athlete.</p>
                </div>
                <div className="flex items-center gap-3">
                    <button
                        onClick={handleSeedData}
                        disabled={isPending}
                        className="flex items-center gap-2 bg-secondary/50 hover:bg-secondary text-secondary-foreground px-4 py-2 rounded-full text-xs font-bold transition-all disabled:opacity-50"
                    >
                        <Database className="w-3 h-3" />
                        {isPending ? "Simulating..." : "Simulate Data"}
                    </button>
                    <div className="relative hidden md:block">
                        <Search className="absolute left-3 top-2.5 w-4 h-4 text-muted-foreground" />
                        <input className="bg-muted/50 border rounded-full pl-9 pr-4 py-2 text-sm w-64 focus:ring-2 focus:ring-primary outline-none transition-all" placeholder="Search data, contacts..." />
                    </div>
                </div>
            </div>

            {/* KPI Grid */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4 mb-8">
                <KPICard
                    title="Total Earnings"
                    value={metrics.totalEarnings}
                    icon={DollarSign}
                    variant="primary"
                    trend="12%"
                    trendUp={true}
                    onAction={() => setIsEarningModalOpen(true)}
                    actionLabel="Log Income"
                    href="/dashboard/finances" // hypothetical link
                />
                <KPICard
                    title="Athlete Score"
                    value={metrics.score}
                    icon={Activity}
                    variant="secondary"
                    subValue="/ 100"
                    trend="2.4"
                    trendUp={true}
                    href="/dashboard/analytics"
                />
                <KPICard
                    title="Global Rank"
                    value={metrics.rank}
                    icon={Users}
                    variant="accent"
                    subValue="Top 1%"
                    href="/dashboard/rankings"
                />
                <KPICard
                    title="Season Schedule"
                    value="Upcoming"
                    subValue="3 Events"
                    icon={Calendar}
                    onAction={() => setIsEventModalOpen(true)}
                    actionLabel="Add Event"
                    href="/dashboard/calendar"
                />
            </div>

            {/* Modals placed here to be accessible from top level */}
            <AddEarningModal isOpen={isEarningModalOpen} onClose={() => setIsEarningModalOpen(false)} />
            <AddEventModal isOpen={isEventModalOpen} onClose={() => setIsEventModalOpen(false)} />
        </>
    );
}
