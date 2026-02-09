"use client";

import { PostCard, PostProps } from "./PostCard";

interface ViralFeedProps {
    posts: PostProps[];
}

export function ViralFeed({ posts }: ViralFeedProps) {
    return (
        <div className="space-y-6 pb-20">
            {posts.map((post) => (
                <PostCard key={post.id} {...post} />
            ))}

            {/* Loading Indicator / End of Feed */}
            <div className="py-8 text-center">
                <div className="inline-block w-8 h-8 border-4 border-white/10 border-t-pink-500 rounded-full animate-spin" />
            </div>
        </div>
    );
}
