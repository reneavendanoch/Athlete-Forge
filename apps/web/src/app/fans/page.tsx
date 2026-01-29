"use client";

import { MainNav } from "@/components/layout/main-nav";
import { SiteFooter } from "@/components/layout/footer";
import Link from "next/link";
import { ArrowRight, Users, Heart, Crown } from "lucide-react";
import { TrendingFeed } from "@/features/fan/components/trending-feed";

export default function FansPage() {
    return (
        <div className="min-h-screen bg-background">
            <MainNav />

            <div className="container mx-auto px-4 py-8">
                {/* Header */}
                <div className="text-center mb-12 animate-in fade-in slide-in-from-bottom-4 duration-700">
                    <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-primary/10 text-primary text-xs font-bold uppercase tracking-wider mb-6 border border-primary/20">
                        <Users className="w-3 h-3" />
                        Fan Hub
                    </div>
                    <h1 className="text-4xl md:text-6xl font-black tracking-tight mb-4">
                        PULSE OF <span className="text-primary">THE GAME</span>
                    </h1>
                    <p className="text-lg text-muted-foreground max-w-xl mx-auto">
                        Don't miss a beat. The latest highlights, drops, and updates from the athletes redefining sport.
                    </p>
                </div>

                {/* Feed */}
                <TrendingFeed />
            </div>

            <SiteFooter />
        </div>
    );
}

function FeatureCard({ title, icon: Icon, description }: { title: string, icon: any, description: string }) {
    return (
        <div className="bg-card border p-6 rounded-2xl">
            <div className="w-12 h-12 bg-purple-100 text-purple-600 rounded-lg flex items-center justify-center mb-4">
                <Icon className="w-6 h-6" />
            </div>
            <h3 className="font-bold text-lg mb-2">{title}</h3>
            <p className="text-sm text-muted-foreground">{description}</p>
        </div>
    );
}
