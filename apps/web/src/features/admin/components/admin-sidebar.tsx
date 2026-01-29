"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import {
    LayoutDashboard,
    Users,
    DollarSign,
    Megaphone,
    ShieldAlert,
    Settings,
    LogOut,
    Layers,
    ArrowUpRight,
    Activity,
    Briefcase // New Icon
} from "lucide-react";
import { cn } from "@/lib/utils";

const ADMIN_LINKS = [
    { name: "Overview", href: "/admin/dashboard", icon: LayoutDashboard },
    { name: "User Management", href: "/admin/dashboard/users", icon: Users },
    { name: "Financials", href: "/admin/dashboard/financials", icon: DollarSign },
    { name: "Income Sources", href: "/admin/dashboard/income", icon: Layers },
    { name: "Transactions", href: "/admin/dashboard/transactions", icon: ArrowUpRight },
    { name: "Ad Moderation", href: "/admin/dashboard/ads", icon: Megaphone },
    { name: "Operations", href: "/admin/dashboard/ops", icon: Briefcase }, // New Link
    { name: "Reports", href: "/admin/dashboard/reports", icon: ShieldAlert },
    { name: "System Health", href: "/admin/dashboard/system", icon: Activity },
    { name: "Settings", href: "/admin/dashboard/settings", icon: Settings },
];

export function AdminSidebar() {
    const pathname = usePathname();

    return (
        <aside className="w-64 bg-card border-r border-border flex flex-col h-screen sticky top-0">
            {/* Header */}
            <div className="p-6 border-b border-border">
                <div className="flex items-center gap-2">
                    <div className="w-8 h-8 rounded-lg bg-primary flex items-center justify-center font-black text-primary-foreground">A</div>
                    <span className="font-bold text-foreground tracking-tight">Admin Console</span>
                </div>
                <div className="mt-2 text-xs font-mono text-muted-foreground">v1.0.4 • GOD MODE</div>
            </div>

            {/* Navigation */}
            <nav className="flex-1 p-4 space-y-1">
                {ADMIN_LINKS.map((link) => {
                    const isActive = pathname === link.href;
                    return (
                        <Link
                            key={link.href}
                            href={link.href}
                            className={cn(
                                "flex items-center gap-3 px-4 py-3 rounded-lg text-sm font-medium transition-colors",
                                isActive
                                    ? "bg-primary/10 text-primary"
                                    : "text-muted-foreground hover:text-foreground hover:bg-muted/50"
                            )}
                        >
                            <link.icon className="w-4 h-4" />
                            {link.name}
                        </Link>
                    )
                })}
            </nav>

            {/* Footer */}
            <div className="p-4 border-t border-border">
                <Link href="/scout/dashboard" className="block mb-2">
                    <button className="flex items-center gap-3 px-4 py-3 w-full rounded-lg text-sm font-medium text-indigo-500 hover:text-indigo-600 hover:bg-indigo-500/10 transition-colors">
                        <Users className="w-4 h-4" />
                        Switch to Scout Portal
                    </button>
                </Link>
                <button className="flex items-center gap-3 px-4 py-3 w-full rounded-lg text-sm font-medium text-muted-foreground hover:text-destructive hover:bg-destructive/10 transition-colors">
                    <LogOut className="w-4 h-4" />
                    Exit God Mode
                </button>
            </div>
        </aside>
    );
}
