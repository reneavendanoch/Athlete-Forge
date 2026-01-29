"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { Trophy } from "lucide-react";
import { RegionSwitcher } from "@/components/region-switcher";
import { cn } from "@/lib/utils";

const NAV_ITEMS = [
    { label: "World Pulse", href: "/events", color: "text-indigo-500" },
    { label: "Athletes", href: "/", exact: true },
    { label: "Clubs", href: "/clubs" },
    { label: "Scouts", href: "/scouts" },
    { label: "Fans", href: "/fans" },
    { label: "In-Media", href: "/media", color: "text-pink-500" },
    { label: "Pricing", href: "/pricing" },
];

export function MainNav() {
    const pathname = usePathname();

    return (
        <header className="px-6 h-16 flex items-center justify-between border-b bg-background/95 backdrop-blur-md sticky top-0 z-50">
            <div className="flex items-center gap-2">
                <Link href="/" className="flex items-center gap-2">
                    <div className="w-8 h-8 bg-primary rounded-lg flex items-center justify-center">
                        <Trophy className="w-5 h-5 text-primary-foreground" />
                    </div>
                    <span className="font-bold text-xl tracking-tight">AthleteForge</span>
                </Link>
            </div>
            <nav className="hidden md:flex items-center gap-6 text-sm font-medium">
                {NAV_ITEMS.map((item) => {
                    const isActive = item.exact
                        ? pathname === item.href
                        : pathname.startsWith(item.href);

                    const isAthletePage = pathname.startsWith("/athlete/");
                    const isAthleteMenu = item.label === "Athletes";

                    return (
                        <div key={item.href} className="relative group/nav">
                            <Link
                                href={item.href}
                                className={cn(
                                    "transition-colors relative py-4 flex items-center gap-1",
                                    item.color
                                        ? cn(item.color, isActive && "font-bold", !isActive && "opacity-70 hover:opacity-100")
                                        : (isActive ? "text-foreground font-bold" : "text-muted-foreground hover:text-foreground"),
                                    isActive && "after:absolute after:bottom-3 after:left-0 after:right-0 after:h-0.5 after:bg-current after:rounded-full"
                                )}
                            >
                                {item.label}
                            </Link>

                            {/* Athlete Sub-Menu (Only on Athlete Profile Pages) */}
                            {isAthleteMenu && isAthletePage && (
                                <div className="absolute top-full left-1/2 -translate-x-1/2 pt-2 opacity-0 translate-y-2 pointer-events-none group-hover/nav:opacity-100 group-hover/nav:translate-y-0 group-hover/nav:pointer-events-auto transition-all duration-200">
                                    <div className="bg-background/95 backdrop-blur-xl border rounded-xl shadow-xl p-2 min-w-[200px] flex flex-col gap-1">
                                        {[
                                            { label: "Overview", href: "#overview" },
                                            { label: "Score", href: "#score" },
                                            { label: "Performance", href: "#performance" },
                                            { label: "Workload", href: "#workload" },
                                            { label: "Community", href: "#community" },
                                            { label: "Shop", href: "#shop" },
                                            { label: "Network", href: "#network" },
                                        ].map((subItem) => (
                                            <a
                                                key={subItem.href}
                                                href={subItem.href}
                                                onClick={(e) => {
                                                    e.preventDefault();
                                                    document.querySelector(subItem.href)?.scrollIntoView({ behavior: 'smooth', block: 'start' });
                                                }}
                                                className="px-3 py-2 rounded-lg hover:bg-muted text-muted-foreground hover:text-foreground text-xs font-medium transition-colors text-left"
                                            >
                                                {subItem.label}
                                            </a>
                                        ))}
                                    </div>
                                </div>
                            )}
                        </div>
                    )
                })}
            </nav>
            <div className="flex items-center gap-4">
                <RegionSwitcher variant="inline" />
                <div className="h-4 w-[1px] bg-border" />
                <Link href="/login" className="text-sm font-medium hover:underline">
                    Log in
                </Link>
                <Link
                    href="/signup"
                    className="bg-primary text-primary-foreground px-4 py-2 rounded-md text-sm font-medium hover:bg-primary/90 transition-colors"
                >
                    JOIN
                </Link>
            </div>
        </header>
    );
}
