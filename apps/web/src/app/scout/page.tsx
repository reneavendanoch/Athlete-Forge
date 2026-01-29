"use client";

import { useState, useCallback, useEffect } from "react";
import { ScoutHero } from "@/features/scout/components/scout-hero";
import { ScoutFilters } from "@/features/scout/components/scout-filters";
import { AthleteCardNuclear } from "@/features/scout/components/athlete-card-nuclear";
import { searchAthletes, type AthleteResult } from "@/actions/scout";
import { Loader2, LayoutDashboard, List, Star } from "lucide-react";
import { motion } from "framer-motion";
import Link from "next/link";
import { TalentMarketTable } from "@/features/scout/components/talent-market-table";
import { cn } from "@/lib/utils";

import { usePersistentState } from "@/hooks/use-persistent-state";
import { AthletePreviewModal } from "@/features/scout/components/athlete-preview-modal";

export default function ScoutPage() {
    const [searchQuery, setSearchQuery] = useState("");
    const [selectedSport, setSelectedSport] = useState<string | null>(null);
    const [athletes, setAthletes] = useState<AthleteResult[]>([]);
    const [isLoading, setIsLoading] = useState(true);

    const [viewMode, setViewMode] = usePersistentState<"grid" | "market">("scout-view-mode", "grid");
    const [selectedAthlete, setSelectedAthlete] = useState<AthleteResult | null>(null);

    const [favorites, setFavorites] = usePersistentState<string[]>("scout-favorites", []);
    const [activeTab, setActiveTab] = useState<"prospects" | "watchlist">("prospects");

    const toggleFavorite = (athleteId: string) => {
        setFavorites(prev =>
            prev.includes(athleteId)
                ? prev.filter(id => id !== athleteId)
                : [...prev, athleteId]
        );
    };

    const displayedAthletes = activeTab === "watchlist"
        ? athletes.filter(a => favorites.includes(a.id))
        : athletes;

    // Debounced search
    const performSearch = useCallback(async (search: string, sport: string | null) => {
        setIsLoading(true);
        try {
            const results = await searchAthletes({
                search,
                sport: sport || undefined
            });
            setAthletes(results);
        } catch (error) {
            console.error("Failed to fetch athletes", error);
        } finally {
            setIsLoading(false);
        }
    }, []);

    useEffect(() => {
        const timer = setTimeout(() => {
            performSearch(searchQuery, selectedSport);
        }, 500);

        return () => clearTimeout(timer);
    }, [searchQuery, selectedSport, performSearch]);

    return (
        <div className="min-h-screen bg-slate-950 text-white font-sans selection:bg-blue-500/30">
            <div className="container mx-auto px-4 py-8">
                <ScoutHero
                    searchQuery={searchQuery}
                    onSearchChange={setSearchQuery}
                />

                <div className="flex flex-col md:flex-row gap-8">
                    {/* Filters */}
                    <ScoutFilters
                        selectedSport={selectedSport}
                        onSportChange={setSelectedSport}
                    />

                    {/* Results Grid */}
                    <main className="flex-1">
                        <div className="flex items-center justify-between mb-6">
                            <h2 className="font-bold text-xl flex items-center gap-2">
                                <span className="w-2 h-8 bg-blue-500 rounded-full inline-block" />
                                <span className="bg-clip-text text-transparent bg-gradient-to-r from-white to-slate-400">
                                    {activeTab === "prospects" ? "Top Prospects" : "My Watchlist"}
                                </span>
                                <span className="text-sm font-normal text-slate-500 ml-2 bg-slate-900 border border-slate-800 px-2 py-0.5 rounded-full">
                                    {displayedAthletes.length}
                                </span>
                            </h2>

                            <div className="flex items-center gap-3">
                                {/* Tab Switcher */}
                                <div className="bg-slate-900/50 p-1 rounded-lg border border-white/5 flex gap-1">
                                    <button
                                        onClick={() => setActiveTab("prospects")}
                                        className={cn(
                                            "px-4 py-2 rounded-md text-sm font-bold transition-all",
                                            activeTab === "prospects" ? "bg-blue-600 text-white shadow-lg" : "text-slate-500 hover:text-white"
                                        )}
                                    >
                                        Prospects
                                    </button>
                                    <button
                                        onClick={() => setActiveTab("watchlist")}
                                        className={cn(
                                            "px-4 py-2 rounded-md text-sm font-bold transition-all flex items-center gap-2",
                                            activeTab === "watchlist" ? "bg-blue-600 text-white shadow-lg" : "text-slate-500 hover:text-white"
                                        )}
                                    >
                                        <Star className="w-4 h-4" />
                                        Watchlist
                                    </button>
                                </div>
                                {/* View Toggle */}
                                <div className="bg-slate-900 border border-slate-800 p-1 rounded-lg flex items-center">
                                    <button
                                        onClick={() => setViewMode("grid")}
                                        className={cn(
                                            "p-1.5 rounded-md transition-all",
                                            viewMode === "grid" ? "bg-slate-800 text-white shadow" : "text-slate-500 hover:text-slate-400"
                                        )}
                                    >
                                        <LayoutDashboard className="w-4 h-4" />
                                    </button>
                                    <button
                                        onClick={() => setViewMode("market")}
                                        className={cn(
                                            "p-1.5 rounded-md transition-all",
                                            viewMode === "market" ? "bg-slate-800 text-white shadow" : "text-slate-500 hover:text-slate-400"
                                        )}
                                    >
                                        <List className="w-4 h-4" />
                                    </button>
                                </div>

                                <Link
                                    href="/scout/portfolio"
                                    className="bg-slate-900 hover:bg-slate-800 border border-slate-800 text-white text-sm px-4 py-2 rounded-lg font-medium transition-colors flex items-center gap-2"
                                >
                                    <LayoutDashboard className="w-4 h-4 text-blue-400" />
                                    My Portfolio
                                </Link>
                            </div>
                        </div>

                        {isLoading ? (
                            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                                {Array.from({ length: 6 }).map((_, i) => (
                                    <div key={i} className="h-[350px] bg-white/5 rounded-2xl animate-pulse border border-white/5" />
                                ))}
                            </div>
                        ) : (
                            <>
                                {displayedAthletes.length > 0 ? (
                                    viewMode === "grid" ? (
                                        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                                            {displayedAthletes.map((athlete, index) => (
                                                <AthleteCardNuclear
                                                    key={athlete.id}
                                                    athlete={athlete}
                                                    index={index}
                                                    onClick={() => {
                                                        console.log("Card clicked:", athlete.username);
                                                        setSelectedAthlete(athlete);
                                                    }}
                                                    isFavorite={favorites.includes(athlete.id)}
                                                    onToggleFavorite={() => toggleFavorite(athlete.id)}
                                                />
                                            ))}
                                        </div>
                                    ) : (
                                        <TalentMarketTable
                                            athletes={displayedAthletes}
                                            onSelect={(athlete) => {
                                                console.log("Row clicked:", athlete.username);
                                                setSelectedAthlete(athlete);
                                            }}
                                        />
                                    )
                                ) : (
                                    <motion.div
                                        initial={{ opacity: 0 }}
                                        animate={{ opacity: 1 }}
                                        className="flex flex-col items-center justify-center py-20 text-slate-500"
                                    >
                                        <div className="w-16 h-16 bg-slate-900 rounded-full flex items-center justify-center mb-4 border border-slate-800">
                                            <Loader2 className="w-6 h-6 animate-spin-slow" />
                                        </div>
                                        <p>No athletes found matching your criteria.</p>
                                    </motion.div>
                                )}
                            </>
                        )}
                    </main>
                </div>
            </div>

            <AthletePreviewModal
                isOpen={!!selectedAthlete}
                onClose={() => setSelectedAthlete(null)}
                athlete={selectedAthlete}
                isFavorite={selectedAthlete ? favorites.includes(selectedAthlete.id) : false}
                onToggleFavorite={() => selectedAthlete && toggleFavorite(selectedAthlete.id)}
            />
        </div>
    );
}
