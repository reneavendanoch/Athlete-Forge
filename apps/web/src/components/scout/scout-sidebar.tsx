"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { cn } from "@/lib/utils";
import {
    LayoutDashboard,
    Users,
    TrendingUp,
    Briefcase,
    Settings,
    LogOut,
    Search,
    MessageSquare
} from "lucide-react";
import { Button } from "@/components/ui/button";

const SCOUT_LINKS = [
    {
        href: "/scout/dashboard",
        label: "Overview",
        icon: LayoutDashboard
    },
    {
        href: "/scout/dashboard/talent",
        label: "Talent Discovery",
        icon: Search
    },
    {
        href: "/scout/dashboard/targets",
        label: "My Targets",
        icon: Users
    },
    {
        href: "/scout/dashboard/portfolio",
        label: "Portfolio",
        icon: Briefcase
    },
    {
        href: "/scout/dashboard/messages",
        label: "Messages",
        icon: MessageSquare
    },
    {
        href: "/scout/dashboard/settings",
        label: "Settings",
        icon: Settings
    }
];

export function ScoutSidebar() {
    const pathname = usePathname();

    return (
        <aside className="fixed left-0 top-0 h-screen w-64 bg-card border-r border-border flex flex-col z-50">
            {/* Header */}
            <div className="p-6 border-b border-border">
                <Link href="/scout/dashboard" className="flex items-center gap-2">
                    <div className="w-8 h-8 bg-indigo-600 rounded-lg flex items-center justify-center">
                        <Users className="w-5 h-5 text-white" />
                    </div>
                    <span className="font-black text-xl tracking-tight">SCOUT<span className="text-indigo-600">PRO</span></span>
                </Link>
            </div>

            {/* Navigation */}
            <nav className="flex-1 p-4 space-y-2">
                {SCOUT_LINKS.map((link) => {
                    const Icon = link.icon;
                    const isActive = pathname === link.href;

                    return (
                        <Link
                            key={link.href}
                            href={link.href}
                            className={cn(
                                "flex items-center gap-3 px-4 py-3 rounded-lg transition-all font-medium",
                                isActive
                                    ? "bg-indigo-600 text-white shadow-lg shadow-indigo-600/20"
                                    : "text-muted-foreground hover:bg-muted hover:text-foreground"
                            )}
                        >
                            <Icon className="w-5 h-5" />
                            {link.label}
                        </Link>
                    );
                })}
            </nav>

            {/* User Profile / Footer */}
            <div className="p-4 border-t border-border bg-muted/20">
                <div className="flex items-center gap-3 mb-4 px-2">
                    <div className="w-10 h-10 rounded-full bg-indigo-100 flex items-center justify-center font-bold text-indigo-700">
                        SC
                    </div>
                    <div className="flex-1 min-w-0">
                        <p className="text-sm font-bold truncate">Demo Scout</p>
                        <p className="text-xs text-muted-foreground truncate">Global T.I.</p>
                    </div>
                </div>
                <Button variant="ghost" className="w-full justify-start text-muted-foreground hover:text-red-500 hover:bg-red-500/10" asChild>
                    <Link href="/login">
                        <LogOut className="w-4 h-4 mr-2" />
                        Sign Out
                    </Link>
                </Button>
            </div>
        </aside>
    );
}
