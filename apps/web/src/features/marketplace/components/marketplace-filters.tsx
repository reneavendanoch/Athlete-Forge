"use client";

import { Search, ChevronRight, Star, Check, Trophy } from "lucide-react";
import { useState } from "react";
import { cn } from "@/lib/utils";
import { SportsCategoryFilter } from "@/components/common/sports-category-filter";

export function MarketplaceFilters() {
    const [minPrice, setMinPrice] = useState("");
    const [maxPrice, setMaxPrice] = useState("");

    const [activeSport, setActiveSport] = useState<string | null>(null);

    // Reusable Amazon-style section
    const FilterSection = ({ title, children, showBorder = true }: { title: string, children: React.ReactNode, showBorder?: boolean }) => (
        <div className={cn("py-4", showBorder && "border-b border-gray-200")}>
            <h3 className="text-sm font-bold text-gray-900 mb-2">{title}</h3>
            <div className="space-y-1">
                {children}
            </div>
        </div>
    );

    // Amazon-style Link Item (Checkbox equivalent)
    const FilterItem = ({ label, count, checked, icon }: { label: string, count?: number, checked?: boolean, icon?: React.ReactNode }) => (
        <label className="flex items-center gap-2 group cursor-pointer hover:text-indigo-600">
            <div className={cn(
                "w-4 h-4 rounded-[4px] border border-gray-300 flex items-center justify-center transition-colors bg-white",
                checked && "bg-indigo-600 border-indigo-600"
            )}>
                {checked && <Check className="w-3 h-3 text-white" strokeWidth={3} />}
            </div>
            {icon && <span className="opacity-80">{icon}</span>}
            <span className={cn("text-sm text-gray-700 group-hover:text-indigo-600 font-medium", checked && "text-gray-900 font-bold")}>
                {label}
            </span>
            {count && <span className="text-xs text-gray-400 ml-auto">{count}</span>}
        </label>
    );

    // Star Rating Row
    const RatingRow = ({ stars }: { stars: number }) => (
        <div className="flex items-center gap-2 cursor-pointer hover:bg-gray-100 py-0.5 -ml-2 px-2 rounded">
            <div className="flex items-center gap-0.5 text-yellow-500">
                {[...Array(5)].map((_, i) => (
                    <Star
                        key={i}
                        className={cn("w-4 h-4", i < stars ? "fill-current" : "text-gray-300")}
                    />
                ))}
            </div>
            <span className="text-sm text-gray-700">& Up</span>
        </div>
    );

    return (
        <div className="flex flex-col h-[calc(100vh-6rem)] bg-white rounded-lg shadow-sm border border-gray-200">

            {/* SCROLLABLE FILTER CONTENT */}
            <div className="flex-1 overflow-y-auto custom-scrollbar px-4 py-2">

                {/* 1. DEPARTMENT (Category Tree) - REPLACED */}
                <div className="py-4 border-b border-gray-200">
                    <SportsCategoryFilter
                        selectedSport={activeSport}
                        onSportChange={setActiveSport}
                        showAdvanced={false}
                    />
                </div>

                {/* 2. ATHLETE TIER */}
                <FilterSection title="Athlete Tier">
                    <RatingRow stars={5} />
                    <RatingRow stars={4} />
                    <RatingRow stars={3} />
                    <RatingRow stars={2} />
                </FilterSection>

                {/* 3. NATIONALITY */}
                <FilterSection title="Nationality">
                    <FilterItem label="United States" icon="🇺🇸" count={85} />
                    <FilterItem label="United Kingdom" icon="🇬🇧" count={42} />
                    <FilterItem label="Brazil" icon="🇧🇷" count={30} />
                    <FilterItem label="France" icon="🇫🇷" count={28} />
                    <FilterItem label="Spain" icon="🇪🇸" count={24} />
                    <FilterItem label="Germany" icon="🇩🇪" count={18} />
                    <a href="#" className="text-xs text-indigo-600 hover:underline mt-2 inline-block ml-6">See all countries</a>
                </FilterSection>

                {/* 4. CONTRACT STATUS (From Passport) */}
                <FilterSection title="Contract Status">
                    <FilterItem label="Free Agent" count={45} />
                    <FilterItem label="Expiring (< 6 Months)" count={12} icon={<span className="w-2 h-2 rounded-full bg-red-500 block" />} />
                    <FilterItem label="Expiring (< 1 Year)" count={28} icon={<span className="w-2 h-2 rounded-full bg-yellow-500 block" />} />
                    <FilterItem label="Under Contract" count={150} />
                </FilterSection>

                {/* 5. BRAND SPONSORS */}
                <FilterSection title="Brand Affiliation">
                    <FilterItem label="Nike" count={65} />
                    <FilterItem label="Adidas" count={48} />
                    <FilterItem label="Puma" count={22} />
                    <FilterItem label="Under Armour" count={15} />
                    <FilterItem label="Red Bull" count={8} />
                </FilterSection>

                {/* 6. TOURNAMENTS & ACHIEVEMENTS */}
                <FilterSection title="Achievements">
                    <FilterItem label="Olympian" count={12} icon="🥇" />
                    <FilterItem label="World Cup Participant" count={24} icon="🌍" />
                    <FilterItem label="National Champion" count={45} />
                    <FilterItem label="All-Star Selection" count={18} />
                </FilterSection>

                {/* 7. VERIFICATION */}
                <FilterSection title="Verification">
                    <div className="flex items-center gap-2 mb-2">
                        <label className="flex items-center gap-2 cursor-pointer">
                            <div className="w-4 h-4 rounded-[4px] border border-gray-300 bg-white" />
                            <span className="text-sm text-gray-700">Verified Pro</span>
                            <img src="https://upload.wikimedia.org/wikipedia/commons/e/e4/Twitter_Verified_Badge.svg" className="w-4 h-4" alt="verified" />
                        </label>
                    </div>
                </FilterSection>

                {/* 8. MARKET VALUE */}
                <FilterSection title="Contract Value (Annual)">
                    <div className="flex items-center gap-2 mb-2">
                        <div className="relative flex-1">
                            <span className="absolute left-2 top-2 text-gray-500 text-xs">$</span>
                            <input
                                type="text"
                                placeholder="Min"
                                value={minPrice}
                                onChange={(e) => setMinPrice(e.target.value)}
                                className="w-full bg-gray-50 border border-gray-300 rounded-md py-1.5 pl-4 pr-2 text-sm text-gray-900 focus:border-indigo-500 outline-none"
                            />
                        </div>
                        <span className="text-gray-400">-</span>
                        <div className="relative flex-1">
                            <span className="absolute left-2 top-2 text-gray-500 text-xs">$</span>
                            <input
                                type="text"
                                placeholder="Max"
                                value={maxPrice}
                                onChange={(e) => setMaxPrice(e.target.value)}
                                className="w-full bg-gray-50 border border-gray-300 rounded-md py-1.5 pl-4 pr-2 text-sm text-gray-900 focus:border-indigo-500 outline-none"
                            />
                        </div>
                        <button className="px-3 py-1.5 border border-gray-300 rounded-md text-sm text-gray-700 hover:bg-gray-100 hover:border-gray-400">Go</button>
                    </div>
                </FilterSection>

                {/* 9. SOCIAL MEDIA */}
                <FilterSection title="Social Platforms" showBorder={false}>
                    <FilterItem label="Instagram (>500k)" />
                    <FilterItem label="TikTok Viral" />
                    <FilterItem label="YouTube" />
                </FilterSection>

            </div>

            {/* FIXED ACTIONS FOOTER */}
            <div className="p-4 border-t border-gray-200 bg-gray-50 rounded-b-lg flex gap-3">
                <button className="flex-1 py-2.5 bg-indigo-600 hover:bg-indigo-700 text-white text-sm font-bold rounded-lg shadow-sm transition-colors">
                    Apply Filters
                </button>
                <button className="px-4 py-2.5 bg-white border border-gray-300 hover:bg-gray-100 text-gray-700 text-sm font-bold rounded-lg transition-colors">
                    Clear All
                </button>
            </div>
        </div>
    );
}
