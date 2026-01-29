"use client";

import { useState } from "react";
import { StoryCircle } from "./story-circle";
import { StoryViewer } from "./story-viewer";
import { MOCK_STORIES } from "../data/mock-stories";

export function StoriesRail() {
    const [activeGroupIndex, setActiveGroupIndex] = useState<number | null>(null);

    return (
        <div className="w-full bg-[#0A0F1C] border-b border-white/5 py-4">
            <div className="flex gap-4 overflow-x-auto px-4 pb-2 no-scrollbar">
                {/* Add Story Button (Placeholder) */}
                <div className="flex flex-col items-center gap-1 min-w-[70px]">
                    <div className="w-16 h-16 rounded-full bg-white/5 border border-white/10 flex items-center justify-center relative cursor-pointer hover:bg-white/10 transition-colors">
                        <span className="text-2xl text-white font-light">+</span>
                        <div className="absolute -bottom-1 -right-1 w-5 h-5 bg-blue-500 rounded-full flex items-center justify-center border-2 border-[#0A0F1C]">
                            <span className="text-[10px] text-white font-bold">+</span>
                        </div>
                    </div>
                    <span className="text-xs text-zinc-400 font-medium truncate w-20 text-center">
                        My Story
                    </span>
                </div>

                {MOCK_STORIES.map((group, idx) => (
                    <div key={group.userId} className="min-w-[70px]">
                        <StoryCircle
                            username={group.username}
                            avatarUrl={group.userAvatar}
                            isViewed={false}
                            onClick={() => setActiveGroupIndex(idx)}
                        />
                    </div>
                ))}
            </div>

            {/* Viewer Modal */}
            {activeGroupIndex !== null && (
                <StoryViewer
                    initialGroupIndex={activeGroupIndex}
                    groups={MOCK_STORIES}
                    onClose={() => setActiveGroupIndex(null)}
                />
            )}
        </div>
    );
}
