"use client";

import { usePathname } from "next/navigation";
import Link from "next/link";
import { ChevronRight, Home } from "lucide-react";
import { cn } from "@/lib/utils";

export function Breadcrumbs() {
    const pathname = usePathname();

    // Don't show on home page
    if (pathname === "/") return null;

    const segments = pathname.split("/").filter((segment) => segment !== "");

    // Map for prettifying segment names
    const segmentNameMap: Record<string, string> = {
        scout: "Scouting",
        athlete: "Athletes",
        marketplace: "Marketplace",
        collections: "Collections",
        login: "Log In",
        signup: "Sign Up",
    };

    const getSegmentName = (segment: string) => {
        // Check map first
        if (segmentNameMap[segment]) return segmentNameMap[segment];

        // If it looks like a handle (starts with @ or standard user format), leave it, else format it
        // Simple formatter: replace dashes with spaces, capitalize words
        return segment
            .replace(/-/g, " ")
            .replace(/%20/g, " ")
            .replace(/\b\w/g, (char) => char.toUpperCase());
    };

    return (
        <div className="bg-muted/30 border-b">
            <div className="container mx-auto px-4 h-10 flex items-center text-sm text-muted-foreground">
                <Link
                    href="/"
                    className="flex items-center gap-1 hover:text-foreground transition-colors"
                    title="Home"
                >
                    <Home className="w-3.5 h-3.5" />
                </Link>

                {segments.map((segment, index) => {
                    const path = `/${segments.slice(0, index + 1).join("/")}`;
                    const isLast = index === segments.length - 1;
                    const name = getSegmentName(segment);

                    return (
                        <div key={path} className="flex items-center">
                            <ChevronRight className="w-3.5 h-3.5 mx-2 text-muted-foreground/50" />
                            {isLast ? (
                                <span className="font-medium text-foreground">{name}</span>
                            ) : (
                                <Link
                                    href={path}
                                    className="hover:text-foreground transition-colors"
                                >
                                    {name}
                                </Link>
                            )}
                        </div>
                    );
                })}
            </div>
        </div>
    );
}
