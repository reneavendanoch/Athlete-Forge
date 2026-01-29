"use client";

import { motion, AnimatePresence } from "framer-motion";
import { useState } from "react";
import {
    Trophy, Activity, ShoppingBag, Radio,
    ChevronRight, ChevronLeft, Filter,
    Dumbbell, Target, Bike, Timer,
    Car, Flame, Waves, Swords, Globe,
    Home, LayoutDashboard
} from "lucide-react";
import { cn } from "@/lib/utils";

import { SPORTS_CATEGORIES } from "@/lib/constants";

// Map categories to main icons
const CATEGORY_ICONS: Record<string, any> = {
    "Core Sports": Trophy,
    "Motorsports": Car,
    "Combat Sports": Swords,
    "Target & Precision": Target,
    "Team & Strategy": Globe,
    "Action & Extreme": Flame,
    "Esports": Timer,
    "Winter Sports": Home // using Home as placeholder or import Mountain
};

// Dynamically generate taxonomy from shared constants
const SPORT_DOMAINS = Object.entries(SPORTS_CATEGORIES).map(([category, sports]) => ({
    label: category,
    icon: CATEGORY_ICONS[category] || Activity,
    sports: sports.map(sport => ({
        id: sport.toLowerCase().replace(/\s+/g, '-'),
        label: sport,
        icon: ChevronRight // Simple icon for individual sports
    }))
}));

const CATEGORIES = [
    { id: 'live', label: 'Live Events', icon: Radio },
    { id: 'merch', label: 'Store Drops', icon: ShoppingBag },
    { id: 'transfers', label: 'Transfers', icon: Globe }, // NEW
    { id: 'news', label: 'Breaking News', icon: Filter },
];

interface NexusSidebarProps {
    activeSport: string;
    onSportChange: (id: string) => void;
    activeCategory: string;
    onCategoryChange: (id: string) => void;
}

export function NexusSidebar({ activeSport, onSportChange, activeCategory, onCategoryChange }: NexusSidebarProps) {
    const [isOpen, setIsOpen] = useState(false);
    // Explicitly track expanded domains instead of auto-expanding all
    const [expandedDomains, setExpandedDomains] = useState<string[]>(['Core Sports']);

    const toggleDomain = (label: string) => {
        setExpandedDomains(prev =>
            prev.includes(label) ? prev.filter(d => d !== label) : [...prev, label]
        );
    };

    return (
        <motion.div
            className="fixed top-20 left-4 z-40 h-[calc(100vh-140px)]"
            initial={{ width: 60 }}
            animate={{ width: isOpen ? 260 : 70 }}
            transition={{ type: "spring", stiffness: 300, damping: 30 }}
        >
            <div className={cn(
                "h-full rounded-2xl border border-white/10 backdrop-blur-xl transition-colors duration-300 flex flex-col overflow-hidden relative",
                isOpen ? "bg-black/90" : "bg-black/40 hover:bg-black/60"
            )}>

                {/* Toggle Button */}
                <button
                    onClick={() => setIsOpen(!isOpen)}
                    className="absolute top-4 right-4 text-white/50 hover:text-white z-50 p-1"
                >
                    {isOpen ? <ChevronLeft className="w-4 h-4" /> : <ChevronRight className="w-4 h-4" />}
                </button>

                <div className="flex-1 overflow-y-auto py-6 px-3 scrollbar-hide">

                    {/* HOME / RESET */}
                    <div className="mb-6">
                        <NavOneButton
                            item={{ label: 'Dashboard', icon: LayoutDashboard }}
                            active={activeSport === 'all' && activeCategory === 'all'}
                            expanded={isOpen}
                            onClick={() => {
                                onSportChange('all');
                                onCategoryChange('all');
                            }}
                        />
                    </div>

                    <div className="w-full h-[1px] bg-white/10 mb-6 mx-auto" style={{ width: isOpen ? '90%' : '50%' }} />

                    {/* Categories - Always Visible */}
                    <div className="mb-6">
                        {isOpen && <h3 className="text-[10px] font-black text-white/30 uppercase tracking-widest px-3 mb-3">Modes</h3>}
                        <div className="space-y-1">
                            {CATEGORIES.map((cat) => (
                                <NavOneButton
                                    key={cat.id}
                                    item={cat}
                                    active={activeCategory === cat.id}
                                    expanded={isOpen}
                                    onClick={() => onCategoryChange(cat.id === activeCategory ? 'all' : cat.id)}
                                />
                            ))}
                        </div>
                    </div>

                    {/* Divider */}
                    <div className="w-full h-[1px] bg-white/10 mb-6 mx-auto" style={{ width: isOpen ? '90%' : '50%' }} />

                    {/* Taxonomy - The Tree */}
                    <div>
                        {isOpen && <h3 className="text-[10px] font-black text-white/30 uppercase tracking-widest px-3 mb-3">Ecosystem</h3>}

                        <div className="space-y-4">
                            {SPORT_DOMAINS.map((domain) => (
                                <div key={domain.label}>
                                    {/* Domain Header */}
                                    <button
                                        onClick={() => isOpen && toggleDomain(domain.label)}
                                        className={cn(
                                            "w-full flex items-center gap-3 p-2 rounded-lg transition-colors group",
                                            isOpen ? "hover:bg-white/5" : "justify-center"
                                        )}
                                        title={domain.label}
                                    >
                                        <domain.icon className="w-4 h-4 text-white/40 group-hover:text-white transition-colors" />

                                        {isOpen && (
                                            <>
                                                <span className="text-xs font-bold text-white/40 group-hover:text-white uppercase tracking-wider flex-1 text-left">
                                                    {domain.label}
                                                </span>
                                                <ChevronRight className={cn("w-3 h-3 text-white/20 transition-transform", expandedDomains.includes(domain.label) ? "rotate-90" : "")} />
                                            </>
                                        )}
                                    </button>

                                    {/* Domain Items (Only show if open OR if we are collapsed (in which case we hide subitems entirely usually, but here user might want direct access?? No, generic collapsed only shows top level or flattened. Let's hide subitems when collapsed for cleanliness, user must expand to pick specific sport.) */}
                                    <AnimatePresence>
                                        {isOpen && expandedDomains.includes(domain.label) && (
                                            <motion.div
                                                initial={{ height: 0, opacity: 0 }}
                                                animate={{ height: "auto", opacity: 1 }}
                                                exit={{ height: 0, opacity: 0 }}
                                                className="overflow-hidden pl-2"
                                            >
                                                <div className="space-y-1 mt-1 border-l-2 border-white/5 pl-2">
                                                    {domain.sports.map((sport) => (
                                                        <NavOneButton
                                                            key={sport.id}
                                                            item={sport}
                                                            active={activeSport === sport.id}
                                                            expanded={true}
                                                            isSubItem={true}
                                                            onClick={() => onSportChange(sport.id === activeSport ? 'all' : sport.id)}
                                                        />
                                                    ))}
                                                </div>
                                            </motion.div>
                                        )}
                                    </AnimatePresence>
                                </div>
                            ))}
                        </div>
                    </div>
                </div>

                {/* Bottom Status */}
                {isOpen && (
                    <div className="p-4 border-t border-white/10 bg-white/5">
                        <div className="flex items-center gap-2">
                            <div className="w-2 h-2 rounded-full bg-green-500 animate-pulse" />
                            <div className="text-xs text-white/50 font-mono">Network Online</div>
                        </div>
                    </div>
                )}
            </div>
        </motion.div>
    );
}

function NavOneButton({ item, active, expanded, onClick, isSubItem = false }: { item: any, active: boolean, expanded: boolean, onClick: () => void, isSubItem?: boolean }) {
    const Icon = item.icon;

    // Collapsed view: Only show huge icons, ignore subitems for now (or maybe showing categories is enough)
    if (!expanded) return (
        <button
            onClick={onClick}
            className={cn(
                "w-full flex justify-center p-3 rounded-xl transition-all group relative",
                active ? "bg-white text-black" : "text-white/60 hover:text-white hover:bg-white/5"
            )}
        >
            <Icon className="w-5 h-5" />
        </button>
    );

    return (
        <button
            onClick={onClick}
            className={cn(
                "w-full flex items-center gap-3 px-3 py-2 rounded-lg transition-all group relative text-sm font-medium",
                active ? "bg-white text-black font-bold shadow-lg shadow-white/5" : "text-white/60 hover:text-white hover:bg-white/5"
            )}
        >
            <Icon className={cn("w-4 h-4", active ? "text-black" : "text-white/50 group-hover:text-white")} />
            <span className="whitespace-nowrap flex-1 text-left">{item.label}</span>
            {active && <div className="w-1.5 h-1.5 rounded-full bg-blue-500" />}
        </button>
    )
}
