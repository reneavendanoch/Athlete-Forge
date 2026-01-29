"use client";

import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { LayoutDashboard, Dumbbell, MessageSquare, Calendar, Users, Settings, LogOut, ChevronRight, FileText, Handshake, Trophy, Search, ShoppingBag, Activity, Wallet } from "lucide-react";
import { cn } from "@/lib/utils";
import { createClient } from "@/lib/supabase/client";

const sidebarItems = [
    {
        title: "Overview",
        href: "/dashboard",
        icon: LayoutDashboard,
    },
    {
        title: "Training Log",
        href: "/dashboard/training",
        icon: Dumbbell,
    },
    {
        title: "Messages",
        href: "/dashboard/messages",
        icon: MessageSquare,
        badge: 3
    },
    {
        title: "Calendar",
        href: "/dashboard/calendar",
        icon: Calendar,
    },
    {
        title: "Contracts",
        href: "/dashboard/contracts",
        icon: FileText,
    },
    {
        title: "Collaborations",
        href: "/dashboard/collaborations",
        icon: Handshake,
    },
    {
        title: "Financials",
        href: "/dashboard/subscriptions",
        icon: Wallet,
    },

    {
        title: "Staff & Coaches",
        href: "/dashboard/staff",
        icon: Users,
    },
    {
        title: "Scouts",
        href: "/dashboard/scouts",
        icon: Search,
    },
    {
        title: "Achievement Vault",
        href: "/dashboard/achievements",
        icon: Trophy,
    },
    {
        title: "Shop & Gear",
        href: "/dashboard/shop",
        icon: ShoppingBag,
    },
    {
        title: "Live Pulse",
        href: "/dashboard/live-pulse",
        icon: Activity,
    },
    {
        title: "Settings",
        href: "/dashboard/settings",
        icon: Settings,
    },
];

export function DashboardSidebar() {
    const pathname = usePathname();
    const router = useRouter();

    const handleSignOut = async () => {
        const supabase = createClient();
        await supabase.auth.signOut();
        router.push("/login");
        router.refresh();
    };

    return (
        <div className="hidden md:flex flex-col w-64 bg-card border-r h-screen sticky top-0">
            <div className="p-6 border-b">
                <Link href="/" className="flex items-center gap-2">
                    <div className="size-8 bg-primary rounded-lg flex items-center justify-center">
                        <span className="text-primary-foreground font-black text-xl leading-none">A</span>
                    </div>
                    <span className="font-black text-xl tracking-tight">AthleteForge</span>
                </Link>
            </div>

            <div className="flex-1 py-6 px-4 space-y-1 overflow-y-auto">
                {sidebarItems.map((item) => {
                    const isActive = pathname === item.href;
                    const Icon = item.icon;

                    return (
                        <Link
                            key={item.href}
                            href={item.href}
                            className={cn(
                                "flex items-center gap-3 px-4 py-3 rounded-xl transition-all group",
                                isActive
                                    ? "bg-primary text-primary-foreground shadow-md font-bold"
                                    : "text-muted-foreground hover:bg-muted hover:text-foreground"
                            )}
                        >
                            <Icon className={cn("size-5", isActive ? "text-primary-foreground" : "text-slate-500 group-hover:text-foreground")} />
                            <span className="flex-1">{item.title}</span>
                            {item.badge && (
                                <span className={cn(
                                    "px-2 py-0.5 rounded-full text-xs font-bold",
                                    isActive ? "bg-white/20 text-white" : "bg-red-100 text-red-600"
                                )}>
                                    {item.badge}
                                </span>
                            )}
                        </Link>
                    );
                })}
            </div>

            <div className="p-4 border-t bg-muted/20 space-y-2">
                <Link href="/athlete/sarah-jenkins" className="block group">
                    <div className="flex items-center gap-3 p-2 rounded-xl hover:bg-white transition-colors cursor-pointer border border-transparent hover:border-border group-hover:shadow-sm">
                        <div className="size-10 rounded-full bg-slate-200 overflow-hidden">
                            {/* Avatar placeholder */}
                            <img src="https://ui.shadcn.com/avatars/04.png" alt="User" />
                        </div>
                        <div className="flex-1 overflow-hidden">
                            <p className="text-sm font-bold truncate group-hover:text-primary transition-colors">Sarah Jenkins</p>
                            <p className="text-xs text-muted-foreground truncate">View Public Profile</p>
                        </div>
                        <ChevronRight className="size-4 text-muted-foreground group-hover:text-primary transition-colors" />
                    </div>
                </Link>

                <button
                    onClick={handleSignOut}
                    className="flex items-center gap-3 w-full p-2 rounded-xl hover:bg-red-50 text-muted-foreground hover:text-red-600 transition-colors"
                >
                    <div className="size-10 flex items-center justify-center">
                        <LogOut className="size-5" />
                    </div>
                    <span className="text-sm font-bold">Sign Out</span>
                </button>
            </div>
        </div>
    );
}
