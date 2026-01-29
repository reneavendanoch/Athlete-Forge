"use client";

import { MainNav } from "@/components/layout/main-nav";
import { SiteFooter } from "@/components/layout/footer";
import { CLUBS } from "@/features/ecosystem/data/mock-ecosystem-data";
import { Button } from "@/components/ui/button"; // Assuming we have or will use standard button
import { MapPin, Trophy, Users, ArrowRight, LayoutDashboard } from "lucide-react";
import Link from "next/link";
import { notFound } from "next/navigation";

// Mock implementation of standard UI Button if not present, but using HTML button for safety
function ActionButton({ children, href, className }: { children: React.ReactNode, href: string, className?: string }) {
    return (
        <Link
            href={href}
            className={`inline-flex items-center justify-center rounded-xl text-sm font-bold h-10 px-4 py-2 transition-colors ${className}`}
        >
            {children}
        </Link>
    );
}

export default function ClubProfilePage({ params }: { params: { id: string } }) {
    const club = CLUBS.find(c => c.id === params.id);

    if (!club) {
        return <div className="min-h-screen flex items-center justify-center">Club Not Found</div>;
    }

    return (
        <div className="min-h-screen bg-background font-sans">
            <MainNav />

            {/* Hero Section */}
            <div className="relative h-[300px] w-full bg-zinc-900 overflow-hidden">
                <img src={club.logo} className="absolute inset-0 w-full h-full object-cover opacity-30 blur-xl" alt="Background" />
                <div className="absolute inset-0 bg-gradient-to-t from-background to-transparent" />

                <div className="relative container mx-auto px-4 h-full flex flex-col justify-end pb-8">
                    <div className="flex flex-col md:flex-row items-end gap-6">
                        <img
                            src={club.logo}
                            alt={club.name}
                            className="w-32 h-32 rounded-2xl border-4 border-background shadow-2xl bg-white object-cover"
                        />
                        <div className="flex-1 mb-2">
                            <h1 className="text-4xl font-black tracking-tight text-white mb-2">{club.name}</h1>
                            <div className="flex items-center gap-4 text-white/80 text-sm font-medium">
                                <span className="flex items-center gap-1"><MapPin className="w-4 h-4" /> {club.city || club.country}</span>
                                <span className="flex items-center gap-1"><Trophy className="w-4 h-4" /> {club.league}</span>
                            </div>
                        </div>
                        <div className="flex gap-3 mb-2">
                            <ActionButton
                                href={`/club/dashboard?clubId=${club.id}`}
                                className="bg-white text-black hover:bg-zinc-200"
                            >
                                <LayoutDashboard className="w-4 h-4 mr-2" />
                                Manage Club
                            </ActionButton>
                            <ActionButton
                                href="#"
                                className="bg-primary text-primary-foreground hover:bg-primary/90"
                            >
                                Follow
                            </ActionButton>
                        </div>
                    </div>
                </div>
            </div>

            {/* Content Grid */}
            <div className="container mx-auto px-4 py-12">
                <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                    {/* Left Column: About */}
                    <div className="md:col-span-2 space-y-8">
                        <section>
                            <h2 className="text-xl font-bold mb-4">About</h2>
                            <p className="text-muted-foreground leading-relaxed">
                                {club.description || "A prestigious club with a rich history of developing talent and competing at the highest level."}
                            </p>
                        </section>

                        <section>
                            <h2 className="text-xl font-bold mb-4">Squad</h2>
                            <div className="bg-card border rounded-2xl p-6 text-center text-muted-foreground">
                                Squad list visualization coming soon...
                            </div>
                        </section>
                    </div>

                    {/* Right Column: Stats */}
                    <div className="space-y-6">
                        <div className="bg-card border rounded-2xl p-6 shadow-sm">
                            <h3 className="font-bold text-sm text-muted-foreground uppercase mb-4">Club Stats</h3>
                            <div className="space-y-4">
                                <div className="flex justify-between items-center">
                                    <span className="text-sm font-medium">Founded</span>
                                    <span className="font-bold">{club.founded || '1900'}</span>
                                </div>
                                <div className="flex justify-between items-center">
                                    <span className="text-sm font-medium">Stadium</span>
                                    <span className="font-bold">Main Arena</span>
                                </div>
                                <div className="flex justify-between items-center">
                                    <span className="text-sm font-medium">Academy Grade</span>
                                    <span className="font-bold text-green-600">Category 1</span>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </div>

            <SiteFooter />
        </div>
    );
}
