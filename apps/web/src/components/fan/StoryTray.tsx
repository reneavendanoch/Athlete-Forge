"use client";

import { motion } from "framer-motion";
import { Plus } from "lucide-react";

interface StoryTrayProps {
    athletes: {
        name: string;
        avatar: string;
        hasStory: boolean;
    }[];
    onOpenStory: (index: number) => void;
}

export function StoryTray({ athletes, onOpenStory }: StoryTrayProps) {
    return (
        <div className="relative">
            <div className="flex gap-2 overflow-x-auto pb-4 pt-2 px-0 sm:px-4 no-scrollbar snap-x">
                {/* Your Story - Card Style */}
                <div className="relative flex-shrink-0 w-28 h-48 rounded-xl bg-zinc-800 overflow-hidden cursor-pointer group snap-start transition-transform hover:scale-105">
                    <div className="absolute inset-0 flex flex-col items-center justify-center pt-8">
                        <div className="w-10 h-10 rounded-full bg-zinc-700 flex items-center justify-center border-2 border-zinc-600">
                            <Plus className="w-6 h-6 text-white" />
                        </div>
                    </div>
                    <div className="absolute bottom-0 inset-x-0 h-1/3 bg-zinc-900 flex flex-col items-center justify-center">
                        <span className="text-xs font-medium text-white pb-2">Create Story</span>
                    </div>
                    <div className="absolute bottom-8 inset-x-0 flex justify-center">
                        <div className="w-8 h-8 rounded-full bg-indigo-500 border-4 border-zinc-900 flex items-center justify-center -mb-4 z-10">
                            <Plus className="w-4 h-4 text-white" />
                        </div>
                    </div>
                </div>

                {athletes.map((athlete, i) => (
                    <StoryCard
                        key={i}
                        name={athlete.name}
                        avatar={athlete.avatar}
                        mediaUrl={('mediaUrl' in athlete) ? (athlete as any).mediaUrl : undefined}
                        mediaType={('mediaType' in athlete) ? (athlete as any).mediaType : 'image'}
                        viewed={!athlete.hasStory}
                        onClick={() => onOpenStory(i)}
                    />
                ))}
            </div>
        </div>
    );
}

function StoryCard({ name, avatar, mediaUrl, mediaType, viewed, onClick }: {
    name: string,
    avatar: string,
    mediaUrl?: string,
    mediaType?: 'image' | 'video',
    viewed: boolean,
    onClick?: () => void
}) {
    return (
        <motion.div
            whileHover={{ scale: 1.02 }}
            whileTap={{ scale: 0.98 }}
            onClick={onClick}
            className="relative flex-shrink-0 w-28 h-48 rounded-xl overflow-hidden cursor-pointer group snap-start border border-white/10"
        >
            {/* Background Image/Video */}
            <div className="absolute inset-0 bg-zinc-800">
                {mediaUrl ? (
                    mediaType === 'video' ? (
                        <video
                            src={mediaUrl}
                            className="w-full h-full object-cover opacity-80 group-hover:opacity-100 group-hover:scale-110 transition-all duration-700"
                            muted
                            playsInline
                        />
                    ) : (
                        <img
                            src={mediaUrl}
                            alt={name}
                            className="w-full h-full object-cover opacity-80 group-hover:opacity-100 group-hover:scale-110 transition-all duration-700"
                        />
                    )
                ) : (
                    <div className="w-full h-full bg-zinc-800" />
                )}

                {/* Gradient Overlay */}
                <div className="absolute inset-0 bg-gradient-to-b from-black/30 via-transparent to-black/80" />
            </div>

            {/* Avatar - Top Left */}
            <div className={`absolute top-3 left-3 w-10 h-10 rounded-full p-[2px] ${!viewed ? 'bg-indigo-500' : 'bg-transparent border border-white/30'} overflow-hidden z-10`}>
                <div className="w-full h-full rounded-full border-2 border-black overflow-hidden bg-black">
                    <img src={avatar} alt={name} className="w-full h-full object-cover" />
                </div>
            </div>

            {/* Name - Bottom Left */}
            <div className="absolute bottom-3 left-3 right-3 z-10">
                <span className="text-sm font-semibold text-white leading-tight block shadow-black drop-shadow-md">
                    {name.split(" ")[0]} {name.split(" ")[1]?.charAt(0)}.
                </span>
            </div>
        </motion.div>
    )
}
