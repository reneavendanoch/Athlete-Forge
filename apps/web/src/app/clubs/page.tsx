"use client";

import { MainNav } from "@/components/layout/main-nav";
import { SiteFooter } from "@/components/layout/footer";
import { ClubSearchHero } from "@/features/club/components/club-search-hero";
import { ClubCard } from "@/features/club/components/club-card";
import { CLUBS } from "@/features/ecosystem/data/mock-ecosystem-data";
import { Filter, SlidersHorizontal, Map } from "lucide-react";
import { MarketplaceAdUnit } from "@/features/marketplace/components/marketplace-ad-unit";
import { AdManagerModal } from "@/features/marketplace/components/ad-manager-modal";
import { AdCampaign } from "@/features/marketplace/data/mock-ads";
import { useState } from "react";
import { SportsCategoryFilter } from "@/components/common/sports-category-filter";

export default function ClubMarketplacePage() {
    const [isAdModalOpen, setIsAdModalOpen] = useState(false);
    const [activeSport, setActiveSport] = useState<string | null>(null);
    const [ads, setAds] = useState<AdCampaign[]>([
        // Initial Demo Ad
        {
            id: "demo-ad-initial",
            type: "native",
            brandName: "Nike",
            brandLogo: "https://upload.wikimedia.org/wikipedia/commons/thumb/a/a6/Logo_NIKE.svg/1200px-Logo_NIKE.svg.png",
            title: "NIKE MERCURIAL",
            description: "Engineered for speed. The new Air Zoom Mercurial is here.",
            image: "https://images.unsplash.com/photo-1542291026-7eec264c27ff?q=80&w=400",
            ctaText: "Shop Now",
            ctaLink: "#",
            tags: ["Sponsored"]
        }
    ]);

    const handleCreateAd = (newAd: AdCampaign) => {
        setAds([newAd, ...ads]);
    };

    return (
        <div className="min-h-screen bg-background font-sans">
            <MainNav />

            <ClubSearchHero />

            <div className="container mx-auto px-4 py-12">
                <div className="flex flex-col md:flex-row gap-8">

                    {/* Sidebar Filters */}
                    <aside className="w-full md:w-64 space-y-8 flex-shrink-0">
                        <div>
                            <div className="flex items-center gap-2 font-bold text-lg mb-4">
                                <Filter className="w-5 h-5" /> Filters
                            </div>

                            {/* NEW: Shared Sports Filter */}
                            <SportsCategoryFilter
                                selectedSport={activeSport}
                                onSportChange={setActiveSport}
                                className="mb-8"
                                showAdvanced={false}
                            />

                            <div className="space-y-6">
                                <hr className="border-border/50" />

                                {/* Hiring Status */}
                                <div className="space-y-3">
                                    <h4 className="text-sm font-bold text-muted-foreground uppercase tracking-wider">Status</h4>
                                    {['Actively Hiring', 'Open Tryouts', 'Academy Only'].map((label) => (
                                        <label key={label} className="flex items-center gap-3 cursor-pointer group">
                                            <div className="w-4 h-4 rounded border border-muted-foreground/30 group-hover:border-primary transition-colors flex items-center justify-center">
                                                {/* Checkbox mock */}
                                            </div>
                                            <span className="text-sm font-medium">{label}</span>
                                        </label>
                                    ))}
                                </div>

                                <hr className="border-border/50" />

                                {/* Club Type */}
                                <div className="space-y-3">
                                    <h4 className="text-sm font-bold text-muted-foreground uppercase tracking-wider">Type</h4>
                                    {['Professional', 'Semi-Pro', 'Academy', 'University'].map((label) => (
                                        <label key={label} className="flex items-center gap-3 cursor-pointer group">
                                            <div className="w-4 h-4 rounded-full border border-muted-foreground/30 group-hover:border-primary transition-colors"></div>
                                            <span className="text-sm font-medium">{label}</span>
                                        </label>
                                    ))}
                                </div>
                            </div>
                        </div>
                    </aside>

                    {/* Main Grid */}
                    <div className="flex-1 space-y-6">
                        {/* Toolbar */}
                        <div className="flex items-center justify-between pb-4 border-b">
                            <h2 className="font-bold text-xl">Showing all clubs</h2>
                            <div className="flex gap-2">
                                <button
                                    onClick={() => setIsAdModalOpen(true)}
                                    className="p-2 border border-indigo-500/30 bg-indigo-500/10 text-indigo-500 rounded-lg hover:bg-indigo-500 hover:text-white flex items-center gap-2 text-sm font-bold transition-all"
                                >
                                    <span className="text-xs uppercase bg-indigo-500 text-white px-1.5 rounded-[4px]">New</span>
                                    Manage Ads
                                </button>
                                <button className="lg:hidden p-2 border rounded-lg hover:bg-muted">
                                    <SlidersHorizontal className="w-4 h-4" />
                                </button>
                                <button className="p-2 border rounded-lg hover:bg-muted flex items-center gap-2 text-sm font-bold">
                                    <Map className="w-4 h-4" /> Map View
                                </button>
                            </div>
                        </div>

                        {/* Grid with Ad Injection */}
                        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
                            {CLUBS.map((club, index) => {
                                // Logic: Process this Club card
                                const elements = [<ClubCard key={club.id} club={club} />];

                                // Logic: Should we inject an ad here?
                                // Let's inject ad[0] at index 1, ad[1] at index 5, etc.
                                // Simple modulo logic for demo.
                                if (index === 1 && ads[0]) {
                                    elements.push(<MarketplaceAdUnit key={ads[0].id} ad={ads[0]} />);
                                }
                                else if (index === 3 && ads[1]) {
                                    elements.push(<MarketplaceAdUnit key={ads[1].id} ad={ads[1]} />);
                                }

                                return elements;
                            })}

                            {/* Duplicate generic clubs to fill grid for demo */}
                            {Array.from({ length: 3 }).map((_, i) => (
                                <ClubCard
                                    key={`dummy-${i}`}
                                    club={{
                                        ...CLUBS[0],
                                        id: `dummy-${i}`,
                                        name: `Generic FC ${i + 1}`,
                                        logo: '',
                                        gallery: []
                                    }}
                                />
                            ))}
                        </div>

                        {/* Pagination Mock */}
                        <div className="flex justify-center pt-8">
                            <button className="px-6 py-2 border rounded-lg hover:bg-muted text-sm font-bold">
                                Load More
                            </button>
                        </div>
                    </div>

                </div>

                <AdManagerModal
                    isOpen={isAdModalOpen}
                    onClose={() => setIsAdModalOpen(false)}
                    onSave={handleCreateAd}
                />

                {/* CTA Section */}
                <div className="mt-20 rounded-2xl bg-primary text-primary-foreground p-12 text-center relative overflow-hidden">
                    <div className="relative z-10 max-w-2xl mx-auto space-y-6">
                        <h2 className="text-3xl font-black tracking-tight">Are you a Club Director?</h2>
                        <p className="text-lg text-primary-foreground/80 font-medium">
                            Join the global network to scout elite talent, manage your medical data, and showcase your academy to the world.
                        </p>
                        <div className="flex items-center justify-center gap-4 pt-2">
                            <a href="/auth/signin?role=club" className="bg-white text-primary px-8 py-3 rounded-xl font-bold hover:bg-white/90 transition-colors">
                                Register Club
                            </a>
                            <a href="/auth/signin" className="px-8 py-3 rounded-xl font-bold border-2 border-white/20 hover:bg-white/10 transition-colors">
                                Sign In
                            </a>
                        </div>
                    </div>

                    {/* Decorative Background */}
                    <div className="absolute top-0 left-0 w-full h-full opacity-10 pointer-events-none">
                        <div className="absolute top-1/2 left-0 w-64 h-64 bg-white rounded-full blur-3xl -translate-y-1/2 -translate-x-1/2" />
                        <div className="absolute top-0 right-0 w-96 h-96 bg-black rounded-full blur-3xl translate-x-1/2 -translate-y-1/2" />
                    </div>
                </div>
            </div>

            <SiteFooter />
        </div>
    );
}
