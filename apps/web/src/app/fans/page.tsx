"use client";

import { useState, useEffect } from "react";
import { SocialStoriesModal } from "@/features/athlete/components/social-stories-modal";
import { StoryTray } from "@/components/fan/StoryTray";
import { ViralFeed } from "@/components/fan/ViralFeed";
import { getViralFeed, getActiveStories, Post, Story } from "@/features/fan/actions";

export default function ViralFeedPage() {
    const [isStoryOpen, setIsStoryOpen] = useState(false);
    const [storyOpenIndex, setStoryOpenIndex] = useState(0);

    const [posts, setPosts] = useState<Post[]>([]);
    const [stories, setStories] = useState<Story[]>([]);
    const [loading, setLoading] = useState(true);

    // Fetch Data
    useEffect(() => {
        async function loadData() {
            setLoading(true);
            try {
                // Parallel fetching
                const [fetchedPosts, fetchedStories] = await Promise.all([
                    getViralFeed(),
                    getActiveStories()
                ]);
                setPosts(fetchedPosts);
                setStories(fetchedStories);
            } catch (err) {
                console.error("Failed to load fan hub data", err);
            } finally {
                setLoading(false);
            }
        }
        loadData();
    }, []);

    // Group stories by athlete for the Tray
    // We need to know which athlete corresponds to which 'global' story index
    // Map: AthleteID -> Index of their first story in 'stories' array
    const { trayAthletes, athleteFirstStoryIndex } = (stories || []).reduce<{
        trayAthletes: { name: string; avatar: string; hasStory: boolean; athleteId: string; mediaUrl: string; mediaType: 'image' | 'video' }[];
        athleteFirstStoryIndex: Record<string, number>;
        seenAthletes: Set<string>;
    }>((acc, story, index) => {
        const athleteName = story.user.name;
        const id = story.user.handle;

        if (!acc.seenAthletes.has(id)) {
            acc.seenAthletes.add(id);
            acc.trayAthletes.push({
                name: story.user.name,
                avatar: story.user.avatar,
                hasStory: true,
                athleteId: id,
                mediaUrl: story.url,
                mediaType: story.type
            });
            acc.athleteFirstStoryIndex[id] = index;
        }
        return acc;
    }, { trayAthletes: [], athleteFirstStoryIndex: {}, seenAthletes: new Set() });


    const handleOpenStory = (trayIndex: number) => {
        const athlete = trayAthletes[trayIndex];
        const globalIndex = athleteFirstStoryIndex[athlete.athleteId];
        setStoryOpenIndex(globalIndex);
        setIsStoryOpen(true);
    };

    if (loading) {
        return (
            <div className="flex items-center justify-center min-h-screen bg-black">
                <div className="animate-spin rounded-full h-8 w-8 border-t-2 border-pink-500 border-white/10"></div>
            </div>
        );
    }

    return (
        <div className="flex-1 max-w-2xl mx-auto min-h-screen bg-black text-white p-0 pb-20">
            {/* Header / Top Bar could go here */}

            <div className="space-y-6 animate-in fade-in duration-500">
                {stories.length > 0 && (
                    <StoryTray
                        athletes={trayAthletes}
                        onOpenStory={handleOpenStory}
                    />
                )}

                <div className="px-0 sm:px-4">
                    <ViralFeed posts={posts} />
                </div>
            </div>

            <SocialStoriesModal
                isOpen={isStoryOpen}
                onClose={() => setIsStoryOpen(false)}
                stories={stories}
                initialStoryIndex={storyOpenIndex}
            />
        </div>
    );
}
