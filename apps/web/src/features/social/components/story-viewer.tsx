import { useState, useEffect, useCallback } from "react";
import { X, ChevronLeft, ChevronRight } from "lucide-react";
import { Story, StoryGroup } from "../data/mock-stories";

interface StoryViewerProps {
    initialGroupIndex: number;
    groups: StoryGroup[];
    onClose: () => void;
}

export function StoryViewer({ initialGroupIndex, groups, onClose }: StoryViewerProps) {
    const [currentGroupIndex, setCurrentGroupIndex] = useState(initialGroupIndex);
    const [currentStoryIndex, setCurrentStoryIndex] = useState(0);
    const [progress, setProgress] = useState(0);

    const currentGroup = groups[currentGroupIndex];
    const currentStory = currentGroup.stories[currentStoryIndex];

    const nextStory = useCallback(() => {
        if (currentStoryIndex < currentGroup.stories.length - 1) {
            setCurrentStoryIndex(prev => prev + 1);
            setProgress(0);
        } else if (currentGroupIndex < groups.length - 1) {
            setCurrentGroupIndex(prev => prev + 1);
            setCurrentStoryIndex(0);
            setProgress(0);
        } else {
            onClose();
        }
    }, [currentStoryIndex, currentGroup.stories.length, currentGroupIndex, groups.length, onClose]);

    const prevStory = useCallback(() => {
        if (currentStoryIndex > 0) {
            setCurrentStoryIndex(prev => prev - 1);
            setProgress(0);
        } else if (currentGroupIndex > 0) {
            setCurrentGroupIndex(prev => prev - 1);
            // Go to last story of previous user
            const prevGroup = groups[currentGroupIndex - 1];
            setCurrentStoryIndex(prevGroup.stories.length - 1);
            setProgress(0);
        }
    }, [currentStoryIndex, currentGroupIndex, groups]);

    useEffect(() => {
        const interval = setInterval(() => {
            setProgress(prev => {
                if (prev >= 100) {
                    nextStory();
                    return 0;
                }
                return prev + (100 / (currentStory.duration * 10)); // Update every 100ms
            });
        }, 100);

        return () => clearInterval(interval);
    }, [currentStory, nextStory]);

    return (
        <div className="fixed inset-0 z-[100] bg-black flex items-center justify-center">
            {/* Close Button */}
            <button
                onClick={onClose}
                className="absolute top-4 right-4 z-50 text-white p-2"
            >
                <X className="w-8 h-8" />
            </button>

            {/* Mobile Container */}
            <div className="relative w-full max-w-lg h-full md:h-[90vh] md:rounded-2xl overflow-hidden bg-zinc-900 border border-white/10">

                {/* Progress Bars */}
                <div className="absolute top-4 left-0 w-full px-2 flex gap-1 z-20">
                    {currentGroup.stories.map((story, idx) => (
                        <div key={story.id} className="h-1 flex-1 bg-white/30 rounded-full overflow-hidden">
                            <div
                                className="h-full bg-white transition-all duration-100 ease-linear"
                                style={{
                                    width: idx < currentStoryIndex ? '100%' :
                                        idx === currentStoryIndex ? `${progress}%` : '0%'
                                }}
                            />
                        </div>
                    ))}
                </div>

                {/* Header User Info */}
                <div className="absolute top-8 left-4 flex items-center gap-3 z-20">
                    <img
                        src={currentGroup.userAvatar}
                        alt={currentGroup.username}
                        className="w-10 h-10 rounded-full border border-white/20"
                    />
                    <span className="text-white font-bold text-sm shadow-black drop-shadow-md">
                        {currentGroup.username}
                    </span>
                    <span className="text-white/60 text-xs shadow-black drop-shadow-md">
                        {new Date(currentStory.timestamp).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
                    </span>
                </div>

                {/* Content */}
                <div className="w-full h-full"> {/* Relative parent handled by container */}
                    <img
                        src={currentStory.url}
                        className="w-full h-full object-cover"
                        alt="story"
                    />
                </div>

                {/* Navigation Overlays */}
                <div className="absolute inset-0 flex z-10">
                    <div className="w-1/3 h-full" onClick={prevStory} />
                    <div className="w-2/3 h-full" onClick={nextStory} />
                </div>
            </div>
        </div>
    );
}
