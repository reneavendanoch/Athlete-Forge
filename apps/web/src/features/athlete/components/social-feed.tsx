"use client";

import { useState } from "react";
import {
    Instagram,
    Twitter,
    Youtube,
    Activity,
    Music,
    MessageCircle,
    Heart,
    Share2,
    MoreHorizontal,
    PlayCircle,
    BarChart3
} from "lucide-react";
import { cn } from "@/lib/utils";
import { SOCIAL_POSTS, SocialPost } from "@/features/athlete/data/social-feed-data";

export function SocialFeed() {
    const [filter, setFilter] = useState<'all' | 'instagram' | 'twitter' | 'youtube' | 'whoop' | 'spotify'>('all');

    const filteredPosts = filter === 'all'
        ? SOCIAL_POSTS
        : SOCIAL_POSTS.filter(p => p.platform === filter);

    const platformFilters = [
        { id: 'all', label: 'All Updates', icon: null },
        { id: 'instagram', label: 'Instagram', icon: Instagram, color: 'text-pink-600' },
        { id: 'twitter', label: 'Twitter', icon: Twitter, color: 'text-blue-400' },
        { id: 'youtube', label: 'YouTube', icon: Youtube, color: 'text-red-600' },
        { id: 'whoop', label: 'Whoop', icon: Activity, color: 'text-slate-900' },
        { id: 'spotify', label: 'Spotify', icon: Music, color: 'text-green-500' },
    ];

    return (
        <div className="space-y-6 animate-in fade-in slide-in-from-bottom-4 duration-700">
            {/* Filter Bar */}
            <div className="flex gap-2 overflow-x-auto pb-2 scrollbar-hide">
                {platformFilters.map(pf => (
                    <button
                        key={pf.id}
                        onClick={() => setFilter(pf.id as any)}
                        className={cn(
                            "flex items-center gap-2 px-4 py-2 rounded-full text-xs font-bold whitespace-nowrap border transition-all",
                            filter === pf.id
                                ? "bg-primary text-primary-foreground border-primary"
                                : "bg-card hover:bg-muted border text-muted-foreground"
                        )}
                    >
                        {pf.icon && <pf.icon className={cn("w-3.5 h-3.5", pf.color)} />}
                        {pf.label}
                    </button>
                ))}
            </div>

            {/* Masonry-style Grid (using columns CSS or simple flex for now) */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {filteredPosts.map(post => (
                    <PostCard key={post.id} post={post} />
                ))}
            </div>
        </div>
    );
}

function PostCard({ post }: { post: SocialPost }) {
    const getPlatformIcon = (platform: string) => {
        switch (platform) {
            case 'instagram': return <Instagram className="w-4 h-4 text-pink-500" />;
            case 'twitter': return <Twitter className="w-4 h-4 text-blue-400" />;
            case 'youtube': return <Youtube className="w-4 h-4 text-red-600" />;
            case 'whoop': return <Activity className="w-4 h-4 text-slate-800" />;
            case 'spotify': return <Music className="w-4 h-4 text-green-500" />;
            default: return null;
        }
    };

    return (
        <div className="group bg-card border rounded-2xl overflow-hidden hover:shadow-lg transition-all duration-300 flex flex-col h-full">
            {/* Header */}
            <div className="p-4 flex items-center justify-between">
                <div className="flex items-center gap-3">
                    <div className="relative">
                        <div className="w-10 h-10 rounded-full overflow-hidden border-2 border-background shadow-sm">
                            <img src={post.author.avatar} alt={post.author.name} className="w-full h-full object-cover" />
                        </div>
                        <div className="absolute -bottom-1 -right-1 bg-background rounded-full p-0.5 shadow-sm">
                            {getPlatformIcon(post.platform)}
                        </div>
                    </div>
                    <div>
                        <h4 className="text-sm font-bold leading-none">{post.author.name}</h4>
                        <p className="text-xs text-muted-foreground">{post.author.handle} • {post.timestamp}</p>
                    </div>
                </div>
                <button className="text-muted-foreground hover:text-foreground">
                    <MoreHorizontal className="w-4 h-4" />
                </button>
            </div>

            {/* Content Body - Height depends on type */}
            <div className="flex-1">
                {post.content.text && (
                    <p className="px-4 pb-4 text-sm leading-relaxed text-pretty">
                        {post.content.text}
                    </p>
                )}

                {post.content.image && (
                    <div className="relative aspect-square w-full bg-muted">
                        <img src={post.content.image} alt="Post content" className="w-full h-full object-cover" />
                    </div>
                )}

                {/* YouTube Video Style */}
                {post.content.videoThumbnail && (
                    <div className="px-4 pb-2">
                        <div className="relative aspect-video rounded-xl overflow-hidden bg-black group-hover:scale-[1.02] transition-transform">
                            <img src={post.content.videoThumbnail} alt="Thumbnail" className="w-full h-full object-cover opacity-80 group-hover:opacity-100 transition-opacity" />
                            <div className="absolute inset-0 flex items-center justify-center">
                                <PlayCircle className="w-12 h-12 text-white/90 drop-shadow-md" />
                            </div>
                        </div>
                        <h3 className="font-bold text-sm mt-3 line-clamp-2 leading-tight">{post.content.title}</h3>
                    </div>
                )}

                {/* Whoop Stats Style */}
                {post.content.stats && (
                    <div className="px-4 pb-4">
                        <div className="bg-slate-900 text-white rounded-xl p-4 shadow-inner">
                            <div className="flex justify-between items-center mb-4">
                                <span className="text-xs font-bold uppercase tracking-wider text-slate-400">Daily Strain</span>
                                <BarChart3 className="w-4 h-4 text-slate-400" />
                            </div>
                            <div className="grid grid-cols-3 gap-2 text-center divide-x divide-slate-700">
                                {post.content.stats.map((stat, i) => (
                                    <div key={i} className="px-1">
                                        <div className="text-lg font-black">{stat.value}</div>
                                        <div className="text-[10px] text-slate-400">{stat.label}</div>
                                    </div>
                                ))}
                            </div>
                        </div>
                    </div>
                )}

                {/* Spotify Track Style */}
                {post.content.track && (
                    <div className="px-4 pb-4">
                        <div className="bg-gradient-to-br from-green-500/10 to-transparent border border-green-500/20 rounded-xl p-3 flex items-center gap-3">
                            <div className="w-12 h-12 rounded-lg bg-muted flex-shrink-0 overflow-hidden shadow-sm">
                                <img src={post.content.track.cover} alt="Cover" className="w-full h-full object-cover" />
                            </div>
                            <div className="flex-1 min-w-0">
                                <p className="text-xs font-bold truncate text-green-700">Now Listening</p>
                                <p className="text-sm font-bold truncate">{post.content.track.title}</p>
                                <p className="text-xs text-muted-foreground truncate">{post.content.track.artist}</p>
                            </div>
                            <div className="animate-pulse flex gap-0.5 items-end h-4">
                                <div className="w-1 h-2 bg-green-500 rounded-full" />
                                <div className="w-1 h-4 bg-green-500 rounded-full" />
                                <div className="w-1 h-3 bg-green-500 rounded-full" />
                            </div>
                        </div>
                    </div>
                )}
            </div>

            {/* Footer / Actions */}
            <div className="p-4 border-t flex items-center justify-between text-muted-foreground text-xs font-medium">
                <button className="flex items-center gap-1 hover:text-red-500 transition-colors">
                    <Heart className="w-4 h-4" />
                    <span>{post.metrics.likes > 1000 ? (post.metrics.likes / 1000).toFixed(1) + 'k' : post.metrics.likes}</span>
                </button>
                <button className="flex items-center gap-1 hover:text-blue-500 transition-colors">
                    <MessageCircle className="w-4 h-4" />
                    <span>{post.metrics.comments}</span>
                </button>
                <button className="flex items-center gap-1 hover:text-green-500 transition-colors">
                    <Share2 className="w-4 h-4" />
                    <span>{post.metrics.shares || 0}</span>
                </button>
            </div>
        </div>
    );
}
