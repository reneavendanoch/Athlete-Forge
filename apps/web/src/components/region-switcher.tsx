"use client";

import { useGlobalContext } from "@/context/global-context";
import { Globe, Check, Search } from "lucide-react";
import { useState, useMemo } from "react";
import { cn } from "@/lib/utils";
import { useToast } from "@/components/ui/use-toast";

const REGIONS = [
    { id: 'Argentina', name: 'Argentina', flag: '🇦🇷', label: 'Spanish (ARS)' },
    { id: 'Chile', name: 'Chile', flag: '🇨🇱', label: 'Spanish (CLP)' },
    { id: 'USA', name: 'USA', flag: '🇺🇸', label: 'English (USD)' },
    { id: 'Spain', name: 'Spain', flag: '🇪🇸', label: 'Spanish (EUR)' },
    { id: 'Germany', name: 'Germany', flag: '🇩🇪', label: 'German (EUR)' },
    { id: 'UK', name: 'UK', flag: '🇬🇧', label: 'English (GBP)' },
    { id: 'France', name: 'France', flag: '🇫🇷', label: 'French (EUR)' },
    { id: 'Italy', name: 'Italy', flag: '🇮🇹', label: 'Italian (EUR)' },
    { id: 'Brazil', name: 'Brazil', flag: '🇧🇷', label: 'Portuguese (BRL)' },
    { id: 'China', name: 'China', flag: '🇨🇳', label: 'Chinese (CNY)' },
    { id: 'Japan', name: 'Japan', flag: '🇯🇵', label: 'Japanese (JPY)' },
    { id: 'Korea', name: 'Korea', flag: '🇰🇷', label: 'Korean (KRW)' },
    { id: 'Russia', name: 'Russia', flag: '🇷🇺', label: 'Russian (RUB)' },
    { id: 'India', name: 'India', flag: '🇮🇳', label: 'Hindi (INR)' },
    { id: 'Saudi', name: 'Saudi Arabia', flag: '🇸🇦', label: 'Arabic (SAR)' },
    // South America Expansion
    { id: 'Bolivia', name: 'Bolivia', flag: '🇧🇴', label: 'Spanish (BOB)' },
    { id: 'Colombia', name: 'Colombia', flag: '🇨🇴', label: 'Spanish (COP)' },
    { id: 'Ecuador', name: 'Ecuador', flag: '🇪🇨', label: 'Spanish (USD)' },
    { id: 'Paraguay', name: 'Paraguay', flag: '🇵🇾', label: 'Spanish (PYG)' },
    { id: 'Peru', name: 'Peru', flag: '🇵🇪', label: 'Spanish (PEN)' },
    { id: 'Uruguay', name: 'Uruguay', flag: '🇺🇾', label: 'Spanish (UYU)' },
    { id: 'Venezuela', name: 'Venezuela', flag: '🇻🇪', label: 'Spanish (VES)' },
];

export function RegionSwitcher({ variant = 'fixed' }: { variant?: 'fixed' | 'inline' }) {
    const { region, setRegion } = useGlobalContext();
    const { toast } = useToast();
    const [isOpen, setIsOpen] = useState(false);
    const [searchQuery, setSearchQuery] = useState("");

    const isFixed = variant === 'fixed';

    const filteredRegions = useMemo(() => {
        if (!searchQuery) return REGIONS;
        const lowerQ = searchQuery.toLowerCase();
        return REGIONS.filter(r =>
            r.name.toLowerCase().includes(lowerQ) ||
            r.id.toLowerCase().includes(lowerQ) ||
            r.label.toLowerCase().includes(lowerQ)
        );
    }, [searchQuery]);

    return (
        <div className={cn(
            "z-[9999]",
            isFixed ? "fixed bottom-20 right-4" : "relative"
        )}>
            {isOpen && (
                <div className={cn(
                    "absolute right-0 bg-card border shadow-xl rounded-xl p-2 w-80 animate-in slide-in-from-bottom-2 duration-200 flex flex-col gap-2",
                    isFixed ? "bottom-full mb-4" : "top-full mt-2"
                )}>
                    {/* Search Bar */}
                    <div className="relative px-1">
                        <Search className="absolute left-3 top-2.5 w-4 h-4 text-muted-foreground" />
                        <input
                            type="text"
                            placeholder="Search country..."
                            value={searchQuery}
                            onChange={(e) => setSearchQuery(e.target.value)}
                            className="w-full bg-muted/50 border rounded-lg pl-9 pr-3 py-1.5 text-sm focus:outline-none focus:ring-1 focus:ring-primary placeholder:text-muted-foreground/70"
                            autoFocus
                        />
                    </div>

                    <div className="max-h-60 overflow-y-auto space-y-1 pr-1 custom-scrollbar">
                        {filteredRegions.length === 0 && (
                            <div className="text-xs text-center text-muted-foreground py-4">
                                No regions found.
                            </div>
                        )}
                        {filteredRegions.map((r) => (
                            <button
                                key={r.id}
                                onClick={() => {
                                    setRegion(r.id);
                                    setIsOpen(false);
                                    setSearchQuery("");
                                    // Feedback
                                    toast({
                                        title: "Region Switched",
                                        description: `Currency updated to ${r.label.split('(')[1].replace(')', '')}`,
                                    });
                                }}
                                className={cn(
                                    "w-full flex items-center gap-3 px-3 py-2 rounded-lg text-sm transition-colors hover:bg-accent hover:text-accent-foreground text-left",
                                    region === r.id ? "bg-accent text-accent-foreground font-medium" : "text-foreground"
                                )}
                            >
                                <span className="text-lg">{r.flag}</span>
                                <div className="flex-1">
                                    <div className="leading-none">{r.name}</div>
                                    <div className="text-[10px] text-muted-foreground mt-0.5">{r.label}</div>
                                </div>
                                {region === r.id && <Check className="w-4 h-4 text-primary" />}
                            </button>
                        ))}
                    </div>
                </div>
            )}

            <button
                onClick={() => setIsOpen(!isOpen)}
                className={cn(
                    "rounded-full flex items-center justify-center hover:scale-105 transition-all shrink-0 relative",
                    isFixed ? "bg-primary text-primary-foreground shadow-lg h-12 w-12 hover:shadow-xl" : "bg-muted hover:bg-muted/80 text-foreground h-10 w-10 border"
                )}
                title="Change Region/Language"
            >
                <div className="relative">
                    <Globe className={cn(isFixed ? "w-6 h-6" : "w-5 h-5")} />
                    {/* Active Flag Badge */}
                    <span className="absolute -top-2 -right-2 text-[10px] bg-background rounded-full border shadow-sm w-4 h-4 flex items-center justify-center overflow-hidden leading-none">
                        {REGIONS.find(r => r.id === region)?.flag}
                    </span>
                </div>
            </button>
        </div>
    );
}
