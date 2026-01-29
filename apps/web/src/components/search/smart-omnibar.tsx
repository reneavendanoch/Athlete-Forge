"use client";

import { useState, useEffect, useRef } from "react";
import { Search, X, User, Calendar, Play, ChevronRight, TrendingUp, MapPin, Mic, Camera, Sparkles, Building2, Binoculars, Globe } from "lucide-react";
import NextLink from "next/link";
import { cn } from "@/lib/utils";

// Data Sources
import { MARKETPLACE_ATHLETES, MarketplaceAthlete } from "@/features/marketplace/data/mock-marketplace-data";
import { GLOBAL_EVENTS, GlobalEvent } from "@/features/calendar/data/mock-global-events";
import { MEDIA_ITEMS, MediaItem } from "@/features/media/data/mock-media-items";
import { CLUBS, SCOUTS, LOCATIONS } from "@/features/ecosystem/data/mock-ecosystem-data";

interface SearchResult {
    type: 'athlete' | 'event' | 'media' | 'club' | 'scout' | 'location' | 'ai-insight';
    id: string;
    title: string;
    subtitle: string;
    image?: string;
    url: string;
    meta?: string;
    insightText?: string; // For AI results
}

export function SmartOmnibar() {
    const [query, setQuery] = useState("");
    const [isOpen, setIsOpen] = useState(false);
    const [results, setResults] = useState<SearchResult[]>([]);
    const [isListening, setIsListening] = useState(false);
    const [isAiMode, setIsAiMode] = useState(false);

    const wrapperRef = useRef<HTMLDivElement>(null);
    const fileInputRef = useRef<HTMLInputElement>(null);

    // Voice Search Handler
    const toggleVoiceSearch = () => {
        if (isListening) {
            setIsListening(false);
            return;
        }

        if ('webkitSpeechRecognition' in window) {
            const SpeechRecognition = (window as any).webkitSpeechRecognition;
            const recognition = new SpeechRecognition();
            recognition.continuous = false;
            recognition.interimResults = false;
            recognition.lang = 'en-US';

            recognition.onstart = () => setIsListening(true);
            recognition.onend = () => setIsListening(false);
            recognition.onresult = (event: any) => {
                const transcript = event.results[0][0].transcript;
                setQuery(transcript);
                setIsOpen(true);
            };
            recognition.start();
        } else {
            alert("Voice search is not supported in this browser.");
        }
    };

    // Image Search Simulation
    const handleImageUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
        if (e.target.files && e.target.files[0]) {
            setQuery(isAiMode ? "Analyzing visual patterns..." : "Scanning photo...");
            setTimeout(() => {
                setQuery("Sarah Jenkins");
                setIsOpen(true);
            }, 1500);
        }
    };

    // Close on click outside
    useEffect(() => {
        function handleClickOutside(event: MouseEvent) {
            if (wrapperRef.current && !wrapperRef.current.contains(event.target as Node)) {
                setIsOpen(false);
            }
        }
        document.addEventListener("mousedown", handleClickOutside);
        return () => document.removeEventListener("mousedown", handleClickOutside);
    }, []);

    // Search Logic
    useEffect(() => {
        if (query.trim().length === 0) {
            setResults([]);
            return;
        }

        const q = query.toLowerCase();

        // AI Mode Logic
        if (isAiMode) {
            // Simulate NLP Parsing
            const aiResults: SearchResult[] = [];

            // Mock Insight
            aiResults.push({
                type: 'ai-insight',
                id: 'ai-1',
                title: 'AI Copilot Insight',
                subtitle: 'Analysis',
                url: '#',
                insightText: `I've analyzed the platform for "${query}". Here are the top matches based on performance data and recent trends.`
            });

            // Fallback to normal search for actual results underneath
            const athleteResults = MARKETPLACE_ATHLETES
                .filter(a => a.name.toLowerCase().includes(q) || a.sport.toLowerCase().includes(q))
                .slice(0, 2)
                .map(a => ({
                    type: 'athlete' as const,
                    id: a.id,
                    title: a.name,
                    subtitle: `${a.sport} • Match: 98%`, // AI Match Score
                    image: a.avatar,
                    url: '/#marketplace',
                    meta: 'Top Pick'
                }));

            setResults([...aiResults, ...athleteResults]);
            setIsOpen(true);
            return;
        }

        // Standard Universal Search

        // 1. Athletes
        const athleteResults = MARKETPLACE_ATHLETES
            .filter(a => a.name.toLowerCase().includes(q) || a.sport.toLowerCase().includes(q))
            .slice(0, 3)
            .map(a => ({
                type: 'athlete' as const,
                id: a.id,
                title: a.name,
                subtitle: `${a.sport} • ${a.club || 'Free Agent'}`,
                image: a.avatar,
                url: '/#marketplace',
                meta: a.ranking
            }));

        // 2. Events
        const eventResults = GLOBAL_EVENTS
            .filter(e => e.title.toLowerCase().includes(q) || e.location.toLowerCase().includes(q))
            .slice(0, 2)
            .map(e => ({
                type: 'event' as const,
                id: e.id,
                title: e.title,
                subtitle: `${e.date} • ${e.location}`,
                url: '/events',
                meta: e.status === 'live' ? 'LIVE' : undefined
            }));

        // 3. Media
        const mediaResults = MEDIA_ITEMS
            .filter(m => m.title.toLowerCase().includes(q))
            .slice(0, 2)
            .map(m => ({
                type: 'media' as const,
                id: m.id,
                title: m.title,
                subtitle: `${m.athlete}`,
                image: m.thumbnail,
                url: '/media'
            }));

        // 4. Clubs
        const clubResults = CLUBS
            .filter(c => c.name.toLowerCase().includes(q))
            .slice(0, 2)
            .map(c => ({
                type: 'club' as const,
                id: c.id,
                title: c.name,
                subtitle: `${c.league} • ${c.country}`,
                image: c.logo,
                url: '/club/dashboard'
            }));

        // 5. Scouts
        const scoutResults = SCOUTS
            .filter(s => s.name.toLowerCase().includes(q))
            .slice(0, 2)
            .map(s => ({
                type: 'scout' as const,
                id: s.id,
                title: s.name,
                subtitle: `Scout • ${s.agency}`,
                image: s.avatar,
                url: '/scout/dashboard'
            }));

        // 6. Locations
        const locationResults = LOCATIONS
            .filter(l => l.city.toLowerCase().includes(q))
            .slice(0, 2)
            .map(l => ({
                type: 'location' as const,
                id: l.id,
                title: l.city,
                subtitle: l.country,
                url: '/events', // Link to map
            }));

        setResults([
            ...athleteResults,
            ...clubResults,
            ...scoutResults,
            ...eventResults,
            ...mediaResults,
            ...locationResults
        ]);
        setIsOpen(true);

    }, [query, isAiMode]);

    // Grouping for UI
    const aiInsight = results.find(r => r.type === 'ai-insight');
    const athletes = results.filter(r => r.type === 'athlete');
    const ecosystem = results.filter(r => ['club', 'scout', 'location'].includes(r.type));
    const content = results.filter(r => ['event', 'media'].includes(r.type));

    return (
        <div ref={wrapperRef} className="relative w-full max-w-2xl mx-auto z-50">
            {/* Input Field */}
            <div className="relative group">
                <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none">
                    {isAiMode ? (
                        <Sparkles className="h-5 w-5 text-purple-500 animate-pulse" />
                    ) : (
                        <Search className="h-5 w-5 text-muted-foreground group-focus-within:text-primary transition-colors" />
                    )}
                </div>
                <input
                    type="text"
                    className={cn(
                        "block w-full pl-12 pr-40 py-4 border-2 bg-background/95 backdrop-blur shadow-xl rounded-2xl text-lg font-semibold placeholder:text-muted-foreground focus:outline-none focus:ring-4 transition-all",
                        isAiMode
                            ? "border-purple-500/50 focus:border-purple-500 focus:ring-purple-500/10 placeholder:text-purple-400/70"
                            : "border-transparent focus:border-primary/50 focus:ring-primary/10"
                    )}
                    placeholder={isAiMode ? "Ask anything (e.g. 'Fast strikers in Brazil')..." : (isListening ? "Listening..." : "Search entire ecosystem...")}
                    value={query}
                    onChange={(e) => setQuery(e.target.value)}
                    onFocus={() => query.length > 0 && setIsOpen(true)}
                />

                <div className="absolute inset-y-0 right-0 pr-4 flex items-center gap-2">
                    {/* Toggle AI Mode */}
                    <button
                        onClick={() => setIsAiMode(!isAiMode)}
                        className={cn(
                            "p-2 rounded-full transition-all border",
                            isAiMode
                                ? "bg-purple-100 text-purple-600 border-purple-200 hover:bg-purple-200"
                                : "bg-transparent text-muted-foreground border-transparent hover:bg-muted hover:text-primary"
                        )}
                        title="Toggle AI Copilot"
                    >
                        <Sparkles className="h-4 w-4" />
                    </button>

                    <div className="w-px h-6 bg-border mx-1" />

                    {/* Voice */}
                    <button
                        onClick={toggleVoiceSearch}
                        className={cn("p-2 rounded-full transition-all", isListening ? "bg-red-500 text-white animate-pulse" : "hover:bg-muted text-muted-foreground hover:text-primary")}
                        title="Search by Voice"
                    >
                        <Mic className="h-5 w-5" />
                    </button>

                    {/* Vision */}
                    <button
                        onClick={() => fileInputRef.current?.click()}
                        className="p-2 rounded-full hover:bg-muted text-muted-foreground hover:text-primary transition-all"
                        title="Search by Photo"
                    >
                        <Camera className="h-5 w-5" />
                    </button>
                    <input
                        type="file"
                        ref={fileInputRef}
                        className="hidden"
                        accept="image/*"
                        capture="environment"
                        onChange={handleImageUpload}
                    />

                    {query.length > 0 && (
                        <button
                            onClick={() => { setQuery(""); setIsOpen(false); }}
                            className="p-2 rounded-full hover:bg-muted text-muted-foreground hover:text-destructive transition-all"
                        >
                            <X className="h-5 w-5" />
                        </button>
                    )}
                </div>
            </div>

            {/* Dropdown Results */}
            {isOpen && results.length > 0 && (
                <div className="absolute top-full left-0 right-0 mt-2 bg-background/95 backdrop-blur-xl border border-border/50 rounded-2xl shadow-2xl overflow-hidden animate-in fade-in slide-in-from-top-2 duration-200">
                    <div className="max-h-[70vh] overflow-y-auto p-2">

                        {/* AI Insight Card */}
                        {aiInsight && (
                            <div className="mx-1 mb-3 p-4 bg-gradient-to-br from-purple-500/10 to-blue-500/10 border border-purple-500/20 rounded-xl">
                                <div className="flex items-start gap-3">
                                    <div className="p-2 bg-purple-500/20 rounded-lg text-purple-600 mt-1">
                                        <Sparkles className="w-4 h-4" />
                                    </div>
                                    <div>
                                        <h4 className="font-bold text-sm text-purple-900 dark:text-purple-100 mb-1">AI Copilot Analysis</h4>
                                        <p className="text-sm text-muted-foreground leading-relaxed">
                                            {aiInsight.insightText}
                                        </p>
                                    </div>
                                </div>
                            </div>
                        )}

                        {/* Athletes */}
                        {athletes.length > 0 && (
                            <div className="mb-2">
                                <div className="px-3 py-2 text-xs font-bold text-muted-foreground uppercase tracking-wider flex items-center gap-2">
                                    <User className="w-3 h-3" /> Athletes
                                </div>
                                {athletes.map(item => (
                                    <NextLink key={item.id} href={item.url} className="flex items-center gap-3 p-3 rounded-xl hover:bg-muted/50 transition-colors group">
                                        <img src={item.image} alt={item.title} className="w-10 h-10 rounded-full object-cover ring-2 ring-background group-hover:ring-primary/20 transition-all" />
                                        <div className="flex-1 min-w-0">
                                            <div className="font-bold text-sm text-foreground truncate">{item.title}</div>
                                            <div className="text-xs text-muted-foreground truncate">{item.subtitle}</div>
                                        </div>
                                    </NextLink>
                                ))}
                            </div>
                        )}

                        {/* Ecosystem (Clubs, Scouts, Locations) */}
                        {ecosystem.length > 0 && (
                            <div className="pt-2 border-t border-border/50 mb-2">
                                <div className="px-3 py-2 text-xs font-bold text-muted-foreground uppercase tracking-wider flex items-center gap-2">
                                    <Globe className="w-3 h-3" /> Ecosystem
                                </div>
                                {ecosystem.map(item => (
                                    <NextLink key={item.id} href={item.url} className="flex items-center gap-3 p-3 rounded-xl hover:bg-muted/50 transition-colors group">
                                        <div className="w-10 h-10 rounded-lg bg-muted flex items-center justify-center overflow-hidden shrink-0">
                                            {item.image ? (
                                                <img src={item.image} alt={item.title} className="w-full h-full object-cover" />
                                            ) : (
                                                item.type === 'location' ? <MapPin className="w-5 h-5 text-muted-foreground" /> :
                                                    item.type === 'club' ? <Building2 className="w-5 h-5 text-muted-foreground" /> :
                                                        <Binoculars className="w-5 h-5 text-muted-foreground" />
                                            )}
                                        </div>
                                        <div className="flex-1 min-w-0">
                                            <div className="font-bold text-sm text-foreground truncate">{item.title}</div>
                                            <div className="text-xs text-muted-foreground truncate">{item.subtitle}</div>
                                        </div>
                                    </NextLink>
                                ))}
                            </div>
                        )}

                        {/* Content (Events & Media) */}
                        {content.length > 0 && (
                            <div className="pt-2 border-t border-border/50">
                                <div className="px-3 py-2 text-xs font-bold text-muted-foreground uppercase tracking-wider flex items-center gap-2">
                                    <Play className="w-3 h-3" /> Content & Events
                                </div>
                                {content.map(item => (
                                    <NextLink key={item.id} href={item.url} className="flex items-center gap-3 p-3 rounded-xl hover:bg-muted/50 transition-colors group">
                                        <div className="w-10 h-10 rounded-lg bg-orange-500/10 flex items-center justify-center text-orange-500 font-bold text-xs shrink-0">
                                            {item.type === 'event' ? 'EVT' : 'MED'}
                                        </div>
                                        <div className="flex-1 min-w-0">
                                            <div className="font-bold text-sm text-foreground truncate">{item.title}</div>
                                            <div className="text-xs text-muted-foreground truncate">{item.subtitle}</div>
                                        </div>
                                    </NextLink>
                                ))}
                            </div>
                        )}

                    </div>
                    {/* Footer */}
                    <div className="px-3 py-2 bg-muted/30 border-t border-border/50 flex items-center justify-between text-xs text-muted-foreground">
                        <span className="flex items-center gap-1"><TrendingUp className="w-3 h-3" /> Trending: "F1 Finals", "Neymar"</span>
                        <span className="font-mono">Press ⏎ to search</span>
                    </div>
                </div>
            )}
        </div>
    );
}
