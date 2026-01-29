"use client";

import { MainNav } from "@/components/layout/main-nav";
import { SiteFooter } from "@/components/layout/footer";
import Link from "next/link";
import { ArrowRight, Search, Briefcase, Globe } from "lucide-react";

export default function ScoutsPage() {
    return (
        <div className="min-h-screen bg-background">
            <MainNav />

            <div className="container mx-auto px-4 py-20 text-center">
                <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-indigo-500/10 text-indigo-600 text-xs font-bold uppercase tracking-wider mb-6 border border-indigo-500/20">
                    <Search className="w-3 h-3" />
                    For Scouts & Agents
                </div>

                <h1 className="text-5xl md:text-7xl font-black tracking-tight mb-6">
                    Discover <span className="text-indigo-600">Undiscovered</span> Talent
                </h1>

                <p className="text-xl text-muted-foreground max-w-2xl mx-auto mb-12">
                    Professional tools to find, track, and represent the next generation of athletes before anyone else using AI-powered analytics.
                </p>

                <div className="grid md:grid-cols-3 gap-8 max-w-4xl mx-auto mb-16 text-left">
                    <FeatureCard title="Deal Flow Pipeline" icon={Briefcase} description="Manage contracts, offers, and negotiations in a visual Kanban board." />
                    <FeatureCard title="Global Talent Pool" icon={Globe} description="Search thousands of verified athlete profiles with deep performance data." />
                    <FeatureCard title="AI Valuation" icon={Search} description="Get real-time market value estimates based on performance trends." />
                </div>

                <Link href="/login" className="inline-flex items-center gap-2 bg-indigo-600 hover:bg-indigo-700 text-white font-bold py-4 px-8 rounded-xl text-lg transition-all shadow-xl shadow-indigo-600/20">
                    Open Scout Portal
                    <ArrowRight className="w-5 h-5" />
                </Link>
            </div>

            <SiteFooter />
        </div>
    );
}

function FeatureCard({ title, icon: Icon, description }: { title: string, icon: any, description: string }) {
    return (
        <div className="bg-card border p-6 rounded-2xl">
            <div className="w-12 h-12 bg-indigo-100 text-indigo-600 rounded-lg flex items-center justify-center mb-4">
                <Icon className="w-6 h-6" />
            </div>
            <h3 className="font-bold text-lg mb-2">{title}</h3>
            <p className="text-sm text-muted-foreground">{description}</p>
        </div>
    );
}
