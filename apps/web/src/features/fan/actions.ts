"use server";

import { createClient } from "@/lib/supabase/server";
import { MOCK_STORIES } from "@/features/athlete/data/social-data";

export interface Post {
    id: string;
    content: string;
    media: {
        type: 'image' | 'video';
        url: string;
    };
    stats: {
        likes: string;
        comments: string;
        shares: string;
    };
    badges?: string[];
    is_sponsored?: boolean;
    time: string; // Calculated from created_at
    user: {
        name: string;
        handle: string;
        avatar: string;
        isBrand?: boolean;
    };
}

export interface Story {
    id: string;
    platform: 'instagram' | 'tiktok' | 'twitter' | 'x' | 'youtube' | 'snapchat' | 'twitch' | 'discord' | 'whatsapp' | 'default';
    url: string;
    type: 'image' | 'video';
    duration: number;
    timestamp: string;
    user: {
        name: string;
        avatar: string;
        handle: string;
    };
}

function formatRelativeTime(dateString: string): string {
    const date = new Date(dateString);
    const now = new Date();
    const diffInSeconds = Math.floor((now.getTime() - date.getTime()) / 1000);

    if (diffInSeconds < 60) return `${diffInSeconds}s ago`;
    const diffInMinutes = Math.floor(diffInSeconds / 60);
    if (diffInMinutes < 60) return `${diffInMinutes}m ago`;
    const diffInHours = Math.floor(diffInMinutes / 60);
    if (diffInHours < 24) return `${diffInHours}h ago`;
    const diffInDays = Math.floor(diffInHours / 24);
    return `${diffInDays}d ago`;
}

export async function getViralFeed(): Promise<Post[]> {
    try {
        const supabase = await createClient();

        const { data: posts, error } = await supabase
            .from('posts')
            .select(`
                *,
                profiles:athlete_id (
                    username,
                    full_name,
                    avatar_url,
                    role
                )
            `)
            .order('created_at', { ascending: false });

        if (error) {
            console.error('SERVER ACTION ERROR: Error fetching viral feed:', error);
            // Return empty array on DB error to prevent UI crash
            return [];
        }

        if (!posts) {
            console.warn('SERVER ACTION: No posts data returned (null)');
            return [];
        }

        return posts.map((post: any) => {
            try {
                // Defensive mapping
                const profile = post.profiles as any; // Cast to avoid TS issues if types aren't perfect
                return {
                    id: post.id,
                    content: post.content || '',
                    media: {
                        type: (post.media_type as 'image' | 'video') || 'image',
                        url: post.media_url || '',
                    },
                    stats: post.stats || { likes: '0', comments: '0', shares: '0' },
                    badges: post.badges || [],
                    is_sponsored: !!post.is_sponsored,
                    time: post.is_sponsored ? 'Sponsored' : formatRelativeTime(post.created_at),
                    user: {
                        name: profile?.full_name || 'Unknown',
                        handle: `@${profile?.username || 'unknown'}`,
                        avatar: profile?.avatar_url || '',
                        isBrand: !!post.is_sponsored
                    }
                };
            } catch (mapErr) {
                console.error('SERVER ACTION: Error mapping post:', mapErr, post);
                return null;
            }
        }).filter((p: any) => p !== null) as Post[];

    } catch (err) {
        console.error('SERVER ACTION CRITICAL FAILURE (getViralFeed):', err);
        return [];
    }
}


export async function getActiveStories() {
    const supabase = await createClient();

    const { data: stories, error } = await supabase
        .from('stories')
        .select(`
            *,
            user:profiles(name:full_name, handle:username, avatar:avatar_url)
        `)
        .gt('expires_at', new Date().toISOString())
        .order('created_at', { ascending: false });

    const dbStories = error || !stories ? [] : stories.map(s => ({
        id: s.id,
        user: {
            name: s.user?.name || 'Unknown',
            handle: '@' + (s.user?.handle || 'unknown'),
            avatar: s.user?.avatar || '',
        },
        url: s.media_url,
        type: s.media_type,
        viewed: false
    }));

    // Combine DB stories with Mock stories, avoiding duplicates by handle
    const seenHandles = new Set(dbStories.map(s => s.user.handle));
    const newMockStories = MOCK_STORIES.filter(s => !seenHandles.has(s.user.handle));

    return [...dbStories, ...newMockStories];
}
