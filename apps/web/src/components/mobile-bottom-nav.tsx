"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { Home, Search, MessageSquare, User } from "lucide-react";
import { cn } from "@/lib/utils";

export function MobileBottomNav() {
    const pathname = usePathname();

    const NAV_ITEMS = [
        { label: "Home", href: "/", icon: Home },
        { label: "Scout", href: "/scout", icon: Search },
        { label: "Inbox", href: "/messages", icon: MessageSquare },
        { label: "Profile", href: "/athlete/sarah-jenkins", icon: User }, // Hardcoded for demo
    ];

    return (
        <div className="fixed bottom-0 left-0 right-0 z-[100] bg-background/80 backdrop-blur-xl border-t md:hidden pb-safe">
            <div className="flex items-center justify-around h-16">
                {NAV_ITEMS.map((item) => {
                    const isActive = pathname === item.href || (item.label === 'Scout' && pathname.startsWith('/scout')) || (item.label === 'Profile' && pathname.startsWith('/athlete'));
                    return (
                        <Link
                            key={item.label}
                            href={item.href}
                            className={cn(
                                "flex flex-col items-center justify-center w-full h-full transition-colors",
                                isActive ? "text-primary" : "text-muted-foreground hover:text-foreground"
                            )}
                        >
                            <item.icon className={cn("w-6 h-6 mb-1", isActive && "fill-current")} />
                            <span className="text-[10px] font-medium">{item.label}</span>
                        </Link>
                    )
                })}
            </div>
        </div>
    );
}
