"use client";

import { cn } from "@/lib/utils";
import { useEffect, useState } from "react";

const NAV_ITEMS = [
    { label: "Overview", href: "#overview" },
    { label: "Score", href: "#score" },
    { label: "Performance", href: "#performance" },
    { label: "Workload", href: "#workload" },
    { label: "Community", href: "#community" },
    { label: "Shop", href: "#shop" },
    { label: "Network", href: "#network" },
];

export function ProfileNav() {
    const [activeSection, setActiveSection] = useState("");

    // Handle scroll spy
    useEffect(() => {
        const handleScroll = () => {
            const sections = NAV_ITEMS.map(item => item.href.substring(1));
            const scrollPosition = window.scrollY + 100; // Offset for main header

            for (const section of sections) {
                const element = document.getElementById(section);
                if (element && element.offsetTop <= scrollPosition && (element.offsetTop + element.offsetHeight) > scrollPosition) {
                    setActiveSection(section);
                    break;
                }
            }
        };

        window.addEventListener("scroll", handleScroll);
        return () => window.removeEventListener("scroll", handleScroll);
    }, []);

    const scrollToSection = (e: React.MouseEvent<HTMLAnchorElement>, href: string) => {
        e.preventDefault();
        const element = document.querySelector(href);
        if (element) {
            const offset = 80; // Height of Header + buffer
            const bodyRect = document.body.getBoundingClientRect().top;
            const elementRect = element.getBoundingClientRect().top;
            const elementPosition = elementRect - bodyRect;
            const offsetPosition = elementPosition - offset;

            window.scrollTo({
                top: offsetPosition,
                behavior: "smooth"
            });
        }
    };

    return (
        <div className="flex items-center gap-1 overflow-x-auto no-scrollbar py-2 max-w-xl mx-auto">
            {NAV_ITEMS.map((item) => (
                <a
                    key={item.href}
                    href={item.href}
                    onClick={(e) => scrollToSection(e, item.href)}
                    className={cn(
                        "text-xs font-medium px-3 py-1.5 rounded-full whitespace-nowrap transition-colors",
                        activeSection === item.href.substring(1)
                            ? "bg-primary text-primary-foreground font-bold"
                            : "text-muted-foreground hover:text-foreground hover:bg-muted"
                    )}
                >
                    {item.label}
                </a>
            ))}
        </div>
    );
}
