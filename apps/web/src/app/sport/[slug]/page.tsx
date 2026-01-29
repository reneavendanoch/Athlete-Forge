
import React from 'react';
import { notFound } from 'next/navigation';
import Link from 'next/link';
import { ArrowLeft, Trophy, Users, Globe, ChevronRight, Search, Shield, Building2, BadgeCheck } from 'lucide-react';
import { EXPANDED_MARKETPLACE_ATHLETES } from "@athlete-forge/shared";
import { getEcosystem } from '@/features/marketplace/data/sport-ecosystem-data';
import { AthleteCard } from '@/features/marketplace/components/athlete-card'; // Reuse existing card

// Helper to normalize sport names for URL matching
// e.g. "Soccer" -> "soccer", "Track & Field" -> "track-and-field"
const normalize = (str: string) => str.toLowerCase().replace(/ /g, '-').replace(/&/g, 'and');

interface PageProps {
    params: Promise<{
        slug: string;
    }>
}

export default async function SportPage({ params }: PageProps) {
    const { slug } = await params;

    // 1. Find the Sport Name from the slug by checking the data
    // We scan all athletes to find a matching sport string that normalizes to this slug
    const sportNameModel = EXPANDED_MARKETPLACE_ATHLETES.find(a => normalize(a.sport).includes(slug) || normalize(a.sport) === slug)?.sport;

    // Fallback logic for generic categories if strict match fails, or just capitalize
    const displaySportName = sportNameModel || slug.charAt(0).toUpperCase() + slug.slice(1);

    // Get Ecosystem Data (Clubs & Feds)
    const ecosystem = getEcosystem(slug);

    // 2. Filter Athletes
    const sportAthletes = EXPANDED_MARKETPLACE_ATHLETES.filter(a =>
        normalize(a.sport).includes(slug) ||
        (slug === 'athletics' && (a.classification === 'Anaerobic Power' || a.classification === 'Aerobic Endurance')) // Soft match for generic terms
    );

    if (sportAthletes.length === 0) {
        // Maybe show empty state or simple notFound
        // For demo, we might want to be lenient
    }

    // 3. Group by Country (National Teams)
    const teamsMap = new Map<string, { code: string, flag: string, count: number, athletes: typeof sportAthletes }>();

    sportAthletes.forEach(athlete => {
        if (!teamsMap.has(athlete.countryCode)) {
            teamsMap.set(athlete.countryCode, {
                code: athlete.countryCode,
                flag: athlete.flag,
                count: 0,
                athletes: []
            });
        }
        const team = teamsMap.get(athlete.countryCode)!;
        team.count++;
        team.athletes.push(athlete);
    });

    const nationalTeams = Array.from(teamsMap.values()).sort((a, b) => b.count - a.count);

    return (
        <div className="min-h-screen bg-background">
            {/* Header */}
            <header className="h-16 flex items-center px-6 border-b sticky top-0 bg-background/95 backdrop-blur z-50">
                <Link href="/" className="flex items-center gap-2 text-muted-foreground hover:text-foreground transition-colors mr-4">
                    <ArrowLeft className="w-5 h-5" /> Back
                </Link>
                <div className="h-6 w-[1px] bg-border mx-2" />
                <h1 className="font-bold text-lg flex items-center gap-2">
                    <Trophy className="w-5 h-5 text-primary" />
                    {typeof displaySportName === 'string' ? displaySportName : 'Sport'}
                </h1>
            </header>

            <main className="pb-16">
                {/* Hero */}
                <section className="bg-muted/5 py-12 border-b relative overflow-hidden">
                    <div className="absolute inset-0 bg-gradient-to-br from-primary/5 to-transparent pointer-events-none" />
                    <div className="container mx-auto px-4 relative z-10">
                        <div className="flex flex-col md:flex-row justify-between items-end gap-6 mb-8">
                            <div>
                                <h1 className="text-4xl md:text-5xl font-black uppercase tracking-tight mb-2">{String(displaySportName)}</h1>
                                <p className="text-xl text-muted-foreground flex items-center gap-2">
                                    <Users className="w-5 h-5" />
                                    <span className="font-bold text-foreground">{sportAthletes.length}</span> Active Athletes Listed
                                </p>
                            </div>
                            <button className="bg-primary text-primary-foreground hover:bg-primary/90 px-8 py-3 text-lg font-bold rounded-full transition-colors shadow-lg shadow-primary/20">
                                List in {String(displaySportName)}
                            </button>
                        </div>

                        {/* Ecosystem Search (New Request) */}
                        <div className="bg-background rounded-2xl shadow-xl border p-2 max-w-3xl">
                            <div className="relative">
                                <Search className="absolute left-4 top-3.5 w-5 h-5 text-muted-foreground" />
                                <input
                                    type="text"
                                    placeholder={`Search ${String(displaySportName)} ecosystem (Athletes, Clubs, Teams, Draft)...`}
                                    className="w-full pl-12 pr-4 py-3 text-lg bg-transparent outline-none placeholder:text-muted-foreground/70"
                                />
                            </div>
                            <div className="flex items-center gap-2 px-2 pb-2 mt-2 overflow-x-auto no-scrollbar mask-gradient-right">
                                {['All', 'Athletes', 'Clubs', 'National Teams', 'Draft Picks', 'Scouts', 'Tournaments'].map((filter, i) => (
                                    <button
                                        key={filter}
                                        className={`px-4 py-1.5 rounded-full text-sm font-bold whitespace-nowrap transition-colors ${i === 0 ? 'bg-primary/10 text-primary' : 'bg-muted hover:bg-muted/80 text-muted-foreground hover:text-foreground'}`}
                                    >
                                        {filter}
                                    </button>
                                ))}
                            </div>
                        </div>
                    </div>
                </section>

                {/* National Teams Module */}
                <section className="py-12 container mx-auto px-4 space-y-6">
                    <div className="flex items-center justify-between">
                        <h2 className="text-2xl font-bold flex items-center gap-2">
                            <Globe className="w-6 h-6 text-primary" />
                            National Teams
                        </h2>
                        <Link href="#" className="text-sm font-semibold text-primary hover:underline">View All Teams</Link>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
                        {nationalTeams.map(team => (
                            <div key={team.code} className="group relative bg-card border rounded-xl p-6 hover:shadow-lg transition-all cursor-pointer overflow-hidden">
                                <div className="absolute top-0 right-0 p-4 opacity-10 group-hover:opacity-20 transition-opacity">
                                    <span className="text-6xl">{team.flag}</span>
                                </div>

                                <div className="relative z-10">
                                    <div className="text-4xl mb-4">{team.flag}</div>
                                    <h3 className="font-bold text-xl mb-1">Team {team.code}</h3>
                                    <p className="text-muted-foreground font-medium mb-4">{team.count} Athletes</p>

                                    {/* Avatar Stack */}
                                    <div className="flex -space-x-2 mb-4">
                                        {team.athletes.slice(0, 4).map(a => (
                                            <img key={a.id} src={a.avatar} alt={a.name} className="w-8 h-8 rounded-full border-2 border-background object-cover" />
                                        ))}
                                        {team.count > 4 && (
                                            <div className="w-8 h-8 rounded-full border-2 border-background bg-muted flex items-center justify-center text-[10px] font-bold">
                                                +{team.count - 4}
                                            </div>
                                        )}
                                    </div>

                                    <div className="flex items-center text-sm font-bold text-primary gap-1 group-hover:gap-2 transition-all">
                                        View Roster <ChevronRight className="w-4 h-4" />
                                    </div>
                                </div>
                            </div>
                        ))}
                    </div>
                </section>

                {/* Ecosystem Modules: Clubs & Federations (New Request) */}
                <section className="py-12 bg-background border-t">
                    <div className="container mx-auto px-4">
                        <div className="grid md:grid-cols-3 gap-12">

                            {/* Premier Clubs */}
                            <div className="md:col-span-2 space-y-6">
                                <div className="flex items-center justify-between">
                                    <h2 className="text-2xl font-bold flex items-center gap-2">
                                        <Shield className="w-6 h-6 text-indigo-500" />
                                        Premier Clubs
                                    </h2>
                                    <Link href="#" className="text-sm font-semibold text-primary hover:underline">Find a Club</Link>
                                </div>
                                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                                    {ecosystem.clubs.map((club: Club) => (
                                        <div key={club.id} className="flex items-center gap-4 p-4 border rounded-xl hover:bg-muted/50 transition-colors cursor-pointer group">
                                            <div className="w-16 h-16 bg-muted rounded-full flex items-center justify-center text-2xl shadow-sm group-hover:scale-110 transition-transform">
                                                {club.logo}
                                            </div>
                                            <div>
                                                <h3 className="font-bold text-lg">{club.name}</h3>
                                                <p className="text-sm text-muted-foreground">{club.league} • {club.memberCount}</p>
                                            </div>
                                            <ChevronRight className="w-5 h-5 ml-auto text-muted-foreground group-hover:text-primary transition-colors" />
                                        </div>
                                    ))}
                                </div>
                            </div>

                            {/* Federations & Governance */}
                            <div className="space-y-6">
                                <h2 className="text-xl font-bold flex items-center gap-2">
                                    <Building2 className="w-5 h-5 text-slate-500" />
                                    Governance
                                </h2>
                                <div className="space-y-3">
                                    {ecosystem.federations.map((fed: Federation) => (
                                        <div key={fed.id} className="flex items-center gap-3 p-3 bg-muted/30 rounded-lg">
                                            <div className="w-10 h-10 bg-background rounded-lg flex items-center justify-center text-lg shadow-sm border">
                                                {fed.logo}
                                            </div>
                                            <div>
                                                <div className="font-bold text-sm">{fed.name}</div>
                                                <div className="text-xs text-muted-foreground">{fed.region}</div>
                                            </div>
                                            <BadgeCheck className="w-4 h-4 text-blue-500 ml-auto" />
                                        </div>
                                    ))}
                                </div>
                                <div className="p-4 bg-blue-50/50 dark:bg-blue-950/20 rounded-xl border border-blue-100 dark:border-blue-900">
                                    <h4 className="font-bold text-sm text-blue-700 dark:text-blue-300 mb-1">Federation Verified?</h4>
                                    <p className="text-xs text-muted-foreground mb-3">Link your profile to your national federation for verified status.</p>
                                    <button className="text-xs font-bold bg-blue-600 text-white px-3 py-1.5 rounded-md w-full hover:bg-blue-700 transition-colors">Connect Account</button>
                                </div>
                            </div>

                        </div>
                    </div>
                </section>

                {/* All Athletes Grid */}
                <section className="py-12 bg-muted/5 border-t">
                    <div className="container mx-auto px-4 space-y-6">
                        <h2 className="text-2xl font-bold">All {String(displaySportName)} Athletes</h2>
                        <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-6 gap-4">
                            {sportAthletes.map(athlete => (
                                <AthleteCard key={athlete.id} athlete={athlete} />
                            ))}
                        </div>
                    </div>
                </section>
            </main>
        </div>
    );
}
