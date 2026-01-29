"use client";

import { useEffect, useState } from "react";
import { useSearchParams, useRouter } from "next/navigation";
import { Crown, Sparkles } from "lucide-react";
import { SubscriptionService } from "@/lib/subscription-service";

export function SubscriptionSuccessHandler() {
    const searchParams = useSearchParams();
    const router = useRouter();
    const [showCelebration, setShowCelebration] = useState(false);

    useEffect(() => {
        const upgradeSuccess = searchParams?.get("upgrade") === "success";

        if (upgradeSuccess) {
            const planParam = searchParams?.get("plan") || 'monthly';

            // 1. Update Local State (Simulation of syncing with server)
            // In a real app, the webhook would have updated the DB, 
            // and we might fetch the fresh profile here.
            // For this demo/hybrid, we explicit set the local service to 'active'.
            SubscriptionService.subscribe(planParam).then(() => {
                setShowCelebration(true);

                // Clear the param to prevent re-triggering on refresh
                const newParams = new URLSearchParams(searchParams?.toString());
                newParams.delete("upgrade");
                newParams.delete("session_id");
                newParams.delete("plan");
                router.replace(`/dashboard?${newParams.toString()}`);
            });
        }
    }, [searchParams, router]);

    if (!showCelebration) return null;

    return (
        <div className="fixed inset-0 z-[100] flex items-center justify-center p-4">
            <div className="absolute inset-0 bg-black/90 backdrop-blur-xl animate-in fade-in duration-500" />

            <div className="relative z-10 text-center space-y-6 max-w-md animate-in zoom-in-50 slide-in-from-bottom-10 duration-700">
                <div className="w-24 h-24 bg-gradient-to-br from-yellow-400 to-orange-500 rounded-full mx-auto flex items-center justify-center shadow-[0_0_50px_rgba(234,179,8,0.5)] animate-pulse">
                    <Crown className="w-12 h-12 text-white fill-white" />
                </div>

                <h2 className="text-4xl md:text-5xl font-black text-white tracking-tight">
                    WELCOME TO <br />
                    <span className="text-transparent bg-clip-text bg-gradient-to-r from-yellow-400 to-orange-500">
                        THE ELITE
                    </span>
                </h2>

                <p className="text-lg text-white/80 font-medium">
                    Your account has been upgraded. Unleash your full potential.
                </p>

                <div className="pt-4">
                    <div className="inline-flex items-center gap-2 bg-white/10 px-4 py-2 rounded-full text-sm font-bold text-white border border-white/20">
                        <Sparkles className="w-4 h-4 text-yellow-400" />
                        Premium Features Unlocked
                    </div>
                </div>

                <button
                    onClick={() => setShowCelebration(false)}
                    className="mt-8 text-sm text-white/50 hover:text-white transition-colors"
                >
                    Close
                </button>
            </div>

            {/* CSS Confetti Placeholder */}
            <div className="absolute inset-0 pointer-events-none overflow-hidden">
                {[...Array(20)].map((_, i) => (
                    <div
                        key={i}
                        className="absolute top-0 w-2 h-2 bg-yellow-500 rounded-full animate-[fall_3s_ease-in-out_infinite]"
                        style={{
                            left: `${Math.random() * 100}%`,
                            animationDelay: `${Math.random() * 2}s`,
                            backgroundColor: ['#fbbf24', '#f59e0b', '#d946ef', '#3b82f6'][Math.floor(Math.random() * 4)]
                        }}
                    />
                ))}
            </div>
        </div>
    );
}
