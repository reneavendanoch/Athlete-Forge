import { useState, useEffect, useMemo } from "react";
import { X, ChevronLeft, ChevronRight, Heart, Send, MoreHorizontal, Grid } from "lucide-react";
import { cn } from "@/lib/utils";
import { Story, ICON_MAP, BRAND_COLORS } from "@/features/athlete/data/social-data";

// Reuse BRAND_COLORS logic or map from shared
// valid keys in BRAND_COLORS are lowercase

interface SocialStoriesModalProps {
    isOpen: boolean;
    onClose: () => void;
    stories: Story[];
    initialStoryIndex?: number;
}

export function SocialStoriesModal({ isOpen, onClose, stories, initialStoryIndex = 0 }: SocialStoriesModalProps) {
    const [currentIndex, setCurrentIndex] = useState(initialStoryIndex);
    const [activePlatform, setActivePlatform] = useState<string>('all');
    const [progress, setProgress] = useState(0);
    const [isPaused, setIsPaused] = useState(false);
    const [isGridView, setIsGridView] = useState(false);

    // Filter stories
    const filteredStories = useMemo(() => {
        if (activePlatform === 'all') return stories;
        return stories.filter(s => s.platform === activePlatform);
    }, [stories, activePlatform]);

    const currentStory = filteredStories[currentIndex] || filteredStories[0];

    // Reset when opening
    useEffect(() => {
        if (isOpen) {
            // If initialStoryIndex provided, try to find that story's platform and set it active?
            // Or just default to 'all' and correct index?
            // The initialStoryIndex is typically from the GLOBAL list.
            // So we should stay on 'all' initially to match the index.
            setCurrentIndex(initialStoryIndex);
            setActivePlatform('all');
            setIsGridView(false);
            setProgress(0);
            setIsPaused(false);
        }
    }, [isOpen, initialStoryIndex]);

    // Timer Logic
    useEffect(() => {
        if (!isOpen || isPaused || isGridView || !currentStory) return;

        const step = 100 / (currentStory.duration * 10);

        const timer = setInterval(() => {
            setProgress(prev => {
                if (prev >= 100) return 100;
                return prev + step;
            });
        }, 100);

        return () => clearInterval(timer);
    }, [isOpen, currentIndex, isPaused, currentStory, isGridView]);

    // Handle Story Completion
    useEffect(() => {
        if (progress >= 100) {
            handleNext();
        }
        // eslint-disable-next-line react-hooks/exhaustive-deps
    }, [progress]);

    const handleNext = () => {
        if (currentIndex < filteredStories.length - 1) {
            setCurrentIndex(prev => prev + 1);
            setProgress(0);
        } else {
            // Loop or close? Usually close if end of list.
            // If in strict filter mode, maybe loop? NO, close is standard.
            onClose();
        }
    };

    const handlePrev = () => {
        if (currentIndex > 0) {
            setCurrentIndex(prev => prev - 1);
            setProgress(0);
        } else {
            setProgress(0); // Restart story
        }
    };

    // Extract unique platforms
    const platforms = useMemo(() => {
        const unique = Array.from(new Set(stories.map(s => s.platform)));
        return unique;
    }, [stories]);

    if (!isOpen) return null;

    if (!currentStory && !isGridView) return null; // Should not happen

    const PlatformIcon = currentStory ? (ICON_MAP[currentStory.platform] || Grid) : Grid; // Fallback
    const platformGradient = currentStory ? (BRAND_COLORS[currentStory.platform] || "from-gray-500 to-gray-600") : "";

    return (
        <div className="fixed inset-0 z-[200] bg-black/95 flex items-center justify-center p-0 md:p-4 animate-in fade-in duration-200">

            {/* Close Button (Desktop) */}
            <button onClick={onClose} className="absolute top-4 right-4 text-white/50 hover:text-white z-50 p-2 hidden md:block">
                <X className="w-8 h-8" />
            </button>

            {/* Main Content Area */}
            <div className="relative w-full h-full md:w-[400px] md:h-[80vh] bg-black md:rounded-3xl overflow-hidden shadow-2xl border-white/10 md:border flex flex-col">

                {/* Platform Switcher Header */}
                <div className="absolute top-0 left-0 right-0 z-40 p-4 pt-12 md:pt-4 bg-gradient-to-b from-black/80 to-transparent">
                    <div className="flex items-center gap-2 overflow-x-auto no-scrollbar pb-2">
                        {/* All Apps / Grid Toggle */}
                        <button
                            onClick={() => {
                                setIsGridView(!isGridView);
                                setIsPaused(true);
                            }}
                            className={cn(
                                "flex items-center gap-1.5 px-3 py-1.5 rounded-full text-xs font-bold transition-all border shrink-0 backdrop-blur-md",
                                isGridView ? "bg-white text-black border-white" : "bg-black/40 text-white border-white/20 hover:bg-white/20"
                            )}
                        >
                            <Grid className="w-3 h-3" />
                            All Apps
                        </button>

                        {/* Platform Filters */}
                        {!isGridView && platforms.map(p => {
                            const Icon = ICON_MAP[p];
                            const isActive = activePlatform === p;
                            return (
                                <button
                                    key={p}
                                    onClick={() => {
                                        setActivePlatform(isActive ? 'all' : p);
                                        setCurrentIndex(0);
                                        setProgress(0);
                                    }}
                                    className={cn(
                                        "flex items-center gap-1.5 px-3 py-1.5 rounded-full text-xs font-bold transition-all border shrink-0 backdrop-blur-md uppercase",
                                        isActive ? "bg-white text-black border-white shadow-lg" : "bg-black/40 text-white border-white/20 hover:bg-white/20"
                                    )}
                                >
                                    {Icon && <Icon className="w-3 h-3" />}
                                    {p}
                                </button>
                            );
                        })}
                    </div>
                </div>

                {isGridView ? (
                    // GRID VIEW
                    <div className="flex-1 overflow-y-auto pt-24 pb-8 px-4 custom-scrollbar">
                        <div className="grid grid-cols-2 gap-3">
                            {stories.map((story, idx) => {
                                const PIcon = ICON_MAP[story.platform];
                                return (
                                    <div
                                        key={story.id}
                                        onClick={() => {
                                            // Switch to this story
                                            // We need to set activePlatform possibly to 'all' or match story?
                                            // Let's set 'all' to be safe so index matches global list
                                            setActivePlatform('all');
                                            setCurrentIndex(idx);
                                            setIsGridView(false);
                                            setProgress(0);
                                            setIsPaused(false);
                                        }}
                                        className="aspect-[9/16] relative rounded-xl overflow-hidden cursor-pointer group"
                                    >
                                        <img src={story.url} alt="" className="w-full h-full object-cover group-hover:scale-105 transition-transform" />
                                        <div className="absolute inset-0 bg-black/40 group-hover:bg-transparent transition-colors" />
                                        <div className="absolute top-2 right-2">
                                            {PIcon && <PIcon className="w-4 h-4 text-white drop-shadow-md" />}
                                        </div>
                                        <div className="absolute bottom-2 left-2 text-white text-xs font-bold truncate px-1">
                                            {story.user.handle}
                                        </div>
                                    </div>
                                );
                            })}
                        </div>
                    </div>
                ) : (
                    // STORY VIEW
                    <>
                        {/* Progress Bars */}
                        <div className="absolute top-20 left-0 right-0 z-30 flex gap-1 px-2 md:top-14">
                            {filteredStories.map((_, idx) => (
                                <div key={idx} className="h-1 flex-1 bg-white/30 rounded-full overflow-hidden">
                                    <div
                                        className={cn("h-full bg-white transition-all duration-100 ease-linear",
                                            idx < currentIndex ? "w-full" :
                                                idx === currentIndex ? "w-full" : "w-0"
                                        )}
                                        style={{
                                            width: idx === currentIndex ? `${progress}%` : undefined
                                        }}
                                    />
                                </div>
                            ))}
                        </div>

                        {/* Middle Info (User) */}
                        <div className="absolute top-24 left-0 right-0 z-30 p-4 flex items-center justify-between md:top-16">
                            <div className="flex items-center gap-3">
                                <div className={cn("w-8 h-8 rounded-full p-[2px] bg-gradient-to-tr", platformGradient)}>
                                    <img src={currentStory.user.avatar} alt={currentStory.user.name} className="w-full h-full rounded-full object-cover border border-black" />
                                </div>
                                <div>
                                    <div className="flex items-center gap-2">
                                        <span className="text-white font-semibold text-sm shadow-black drop-shadow-md">{currentStory.user.handle}</span>
                                        <span className="text-white/60 text-xs">{currentStory.timestamp}</span>
                                    </div>
                                </div>
                            </div>
                            <button onClick={onClose} className="text-white md:hidden"><X className="w-6 h-6" /></button>
                        </div>

                        {/* Content */}
                        <div className="absolute inset-0 flex items-center justify-center bg-zinc-900 pointer-events-none">
                            {currentStory.type === 'image' ? (
                                <img src={currentStory.url} alt="Story" className="w-full h-full object-cover" />
                            ) : (
                                <div className="text-white text-center">
                                    <div className="bg-red-600 rounded-lg p-4 font-bold">VIDEO MOCK</div>
                                    <p className="text-sm mt-2">Video playback would be here</p>
                                </div>
                            )}

                            {/* Gradient Overlay */}
                            <div className="absolute inset-0 bg-gradient-to-b from-black/60 via-transparent to-black/60 pointer-events-none" />
                        </div>

                        {/* Tap Zones */}
                        <div className="absolute inset-0 z-10 flex pt-32 pb-24">
                            <div className="w-1/3 h-full" onClick={handlePrev} />
                            <div className="w-1/3 h-full" onClick={() => setIsPaused(!isPaused)} />
                            <div className="w-1/3 h-full" onClick={handleNext} />
                        </div>

                        {/* Footer */}
                        <div className="absolute bottom-0 left-0 right-0 z-30 p-4 pb-8 md:pb-4 flex items-center gap-4">
                            <div className="flex-1 relative">
                                <input
                                    type="text"
                                    placeholder={`Reply on ${currentStory.platform}...`}
                                    className="w-full bg-transparent border border-white/50 text-white placeholder-white/70 rounded-full py-3 px-4 text-sm focus:outline-none focus:border-white focus:bg-white/10 backdrop-blur-sm"
                                />
                            </div>
                            <button className="text-white hover:scale-110 transition-transform"><Heart className="w-7 h-7" /></button>
                            <button className="text-white hover:scale-110 transition-transform"><Send className="w-6 h-6" /></button>
                        </div>
                    </>
                )}
            </div>

            {/* Desktop Nav Arrows */}
            {!isGridView && (
                <>
                    <button onClick={handlePrev} disabled={currentIndex === 0} className="hidden md:flex absolute left-4 md:left-[20%] text-white/50 hover:text-white disabled:opacity-0 transition-opacity">
                        <ChevronLeft className="w-12 h-12" />
                    </button>
                    <button onClick={handleNext} disabled={currentIndex === filteredStories.length - 1} className="hidden md:flex absolute right-4 md:right-[20%] text-white/50 hover:text-white disabled:opacity-0 transition-opacity">
                        <ChevronRight className="w-12 h-12" />
                    </button>
                </>
            )}

        </div>
    );
}
