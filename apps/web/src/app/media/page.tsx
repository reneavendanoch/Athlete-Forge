"use client";

import { useState } from "react";
import { MainNav } from "@/components/layout/main-nav";
import { SiteFooter } from "@/components/layout/footer";
import { CreatorSearch } from "@/features/media/components/creator-search";
import { FeedPost } from "@/features/media/components/feed-post";
import { CreatorDetailModal } from "@/features/media/components/creator-detail-modal";
import { MarketplaceAdUnit } from "@/features/marketplace/components/marketplace-ad-unit";
import { MOCK_FEED_POSTS, MOCK_CREATORS } from "@/features/media/data/mock-social-data";

export default function MediaPage() {
    const [selectedCreatorId, setSelectedCreatorId] = useState<string | null>(null);

    const selectedCreator = MOCK_CREATORS.find(c => c.id === selectedCreatorId);

    return (
        <div className="min-h-screen bg-zinc-50 text-zinc-900">
            <MainNav />

            <main className="container mx-auto px-4 py-12">
                {/* Header Section */}
                <div className="text-center mb-16 animate-in fade-in slide-in-from-top-4 duration-700">
                    <h1 className="text-4xl md:text-6xl font-black tracking-tight mb-4 text-zinc-900">
                        INTEREST MEDIA
                    </h1>
                    <p className="text-xl text-zinc-500 max-w-2xl mx-auto mb-10 font-medium">
                        Discover the pulse of global sports culture. Music, Podcasts, Video, and more.
                    </p>
                    <CreatorSearch />
                </div>

                {/* Feed Grid (Masonry-ish) */}
                <div className="columns-1 md:columns-2 lg:columns-3 xl:columns-4 gap-6 space-y-6">
                    {MOCK_FEED_POSTS.map((post, index) => (
                        <div key={post.id}>
                            <FeedPost
                                post={post}
                                onOpenCreator={setSelectedCreatorId}
                            />
                            {/* Inject Ad every 5 posts */}
                            {(index + 1) % 5 === 0 && <MarketplaceAdUnit />}
                        </div>
                    ))}
                    {/* Fallback Ad if feed is short */}
                    {MOCK_FEED_POSTS.length < 5 && <MarketplaceAdUnit />}
                </div>

                {/* Loading / Infinity Scroll Sentinel */}
                <div className="py-20 text-center">
                    <div className="inline-block w-2 h-2 bg-zinc-300 rounded-full animate-bounce delay-0 mr-1" />
                    <div className="inline-block w-2 h-2 bg-zinc-300 rounded-full animate-bounce delay-100 mr-1" />
                    <div className="inline-block w-2 h-2 bg-zinc-300 rounded-full animate-bounce delay-200" />
                </div>
            </main>

            {/* Detail Modal */}
            {selectedCreator && (
                <CreatorDetailModal
                    isOpen={!!selectedCreator}
                    onClose={() => setSelectedCreatorId(null)}
                    creator={selectedCreator}
                />
            )}

            <SiteFooter />
        </div>
    );
}
