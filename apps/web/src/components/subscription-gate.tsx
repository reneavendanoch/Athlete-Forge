"use client";

import { useAuth, SubscriptionTier, UserRole } from "@/context/auth-context";
import { Lock } from "lucide-react";
import { Button } from "@/components/ui/button";
import Link from "next/link";
import { ReactNode } from "react";

interface SubscriptionGateProps {
    children: ReactNode;
    minTier?: SubscriptionTier;
    allowedRoles?: UserRole[];
    fallback?: ReactNode;
    blur?: boolean;
}

const TIER_LEVELS: Record<SubscriptionTier, number> = {
    "free": 0,
    "pro": 1,
    "elite": 2
};

export function SubscriptionGate({
    children,
    minTier = "free",
    allowedRoles,
    fallback,
    blur = false
}: SubscriptionGateProps) {
    const { user } = useAuth();

    if (!user) {
        return null; // or redirect to login
    }

    // Role Check
    if (allowedRoles && !allowedRoles.includes(user.role)) {
        return null; // Hide completely if wrong role
    }

    // Tier Check
    const userLevel = TIER_LEVELS[user.tier];
    const requiredLevel = TIER_LEVELS[minTier];

    if (userLevel >= requiredLevel) {
        return <>{children}</>;
    }

    // If locked
    if (fallback) {
        return <>{fallback}</>;
    }

    // Default Locked UI
    return (
        <div className="relative overflow-hidden rounded-xl border border-dashed border-border p-6 bg-muted/30 flex flex-col items-center justify-center text-center min-h-[200px]">
            {blur && (
                <div className="absolute inset-0 blur-md opacity-50 pointer-events-none select-none" aria-hidden="true">
                    {children}
                </div>
            )}

            <div className="relative z-10 flex flex-col items-center max-w-sm mx-auto">
                <div className="w-12 h-12 bg-background rounded-full flex items-center justify-center shadow-sm mb-4">
                    <Lock className="w-5 h-5 text-muted-foreground" />
                </div>
                <h3 className="font-bold text-lg mb-2">
                    {minTier === "elite" ? "Elite Feature" : "Pro Feature"}
                </h3>
                <p className="text-sm text-muted-foreground mb-6">
                    Upgrade to the <span className="font-bold text-foreground capitalize">{minTier}</span> plan to unlock this content and accelerate your career.
                </p>
                <Link href="/pricing">
                    <Button variant="default" className="font-bold">
                        Upgrade Now
                    </Button>
                </Link>
            </div>
        </div>
    );
}
