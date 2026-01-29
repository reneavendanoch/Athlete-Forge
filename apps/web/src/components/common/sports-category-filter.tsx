"use client";

import { useState } from "react";
import { Check, ChevronDown, ChevronRight } from "lucide-react";
import { cn } from "@/lib/utils";
import { ScrollArea } from "@/components/ui/scroll-area";
import { SPORTS_CATEGORIES } from "@/lib/constants";

interface SportsCategoryFilterProps {
    selectedSport: string | null;
    onSportChange: (sport: string | null) => void;
    className?: string;
    showAdvanced?: boolean;
}

export function SportsCategoryFilter({
    selectedSport,
    onSportChange,
    className,
    showAdvanced = true
}: SportsCategoryFilterProps) {
    // Default open common categories
    const [openCategories, setOpenCategories] = useState<string[]>(["Core Sports", "Motorsports", "Esports"]);

    const toggleCategory = (category: string) => {
        setOpenCategories(prev =>
            prev.includes(category)
                ? prev.filter(c => c !== category)
                : [...prev, category]
        );
    };

    return (
        <div className={cn("w-full space-y-6", className)}>
            <div className="p-5 rounded-xl border border-white/10 bg-black/20 backdrop-blur-md">
                <h3 className="text-xs font-bold text-slate-400 uppercase tracking-wider mb-4">
                    Disciplines
                </h3>

                <button
                    onClick={() => onSportChange(null)}
                    className={cn(
                        "w-full text-left px-3 py-2 rounded-lg text-sm font-bold transition-all flex items-center justify-between group mb-2",
                        !selectedSport
                            ? "bg-gradient-to-r from-blue-600 to-blue-500 text-white shadow-[0_0_15px_rgba(59,130,246,0.4)] border border-blue-400/20"
                            : "text-slate-400 hover:text-white hover:bg-white/5"
                    )}
                >
                    <span>All Disciplines</span>
                    {!selectedSport && <Check className="w-4 h-4 text-white" />}
                </button>

                <ScrollArea className="h-[400px] pr-3 -mr-3">
                    <div className="space-y-1">
                        {Object.entries(SPORTS_CATEGORIES).map(([category, sports]) => {
                            const isOpen = openCategories.includes(category);
                            // Check if a sport within this category is selected
                            const hasSelection = sports.includes(selectedSport || "");

                            return (
                                <div key={category} className="mb-1">
                                    <button
                                        onClick={() => toggleCategory(category)}
                                        className={cn(
                                            "w-full flex items-center gap-2 text-xs font-bold uppercase tracking-wide py-2 px-2 rounded hover:bg-white/5 transition-colors",
                                            hasSelection ? "text-blue-400" : "text-slate-500"
                                        )}
                                    >
                                        {isOpen ? <ChevronDown className="w-3 h-3" /> : <ChevronRight className="w-3 h-3" />}
                                        {category}
                                    </button>

                                    {isOpen && (
                                        <div className="ml-2 space-y-0.5 border-l border-slate-800 pl-2 my-1">
                                            {sports.map((sport) => (
                                                <button
                                                    key={sport}
                                                    onClick={() => onSportChange(selectedSport === sport ? null : sport)}
                                                    className={cn(
                                                        "w-full text-left px-3 py-1.5 rounded-lg text-sm font-medium transition-all flex items-center justify-between group",
                                                        selectedSport === sport
                                                            ? "bg-blue-500/10 text-blue-400 border border-blue-500/20"
                                                            : "text-slate-400 hover:text-white hover:bg-white/5"
                                                    )}
                                                >
                                                    <span>{sport}</span>
                                                    {selectedSport === sport && (
                                                        <Check className="w-3.5 h-3.5 text-blue-400" />
                                                    )}
                                                </button>
                                            ))}
                                        </div>
                                    )}
                                </div>
                            );
                        })}
                    </div>
                </ScrollArea>
            </div>

            {showAdvanced && (
                <div className="p-5 rounded-xl border border-white/10 bg-black/20 backdrop-blur-md opacity-50 pointer-events-none grayscale">
                    <h3 className="text-xs font-bold text-slate-400 uppercase tracking-wider mb-4">
                        Advanced Filters
                    </h3>
                    <div className="space-y-3">
                        <div className="h-2 bg-white/5 rounded w-1/3 mb-2" />
                        <div className="h-8 bg-white/5 rounded w-full" />
                        <div className="h-8 bg-white/5 rounded w-3/4" />
                    </div>
                </div>
            )}
        </div>
    );
}
