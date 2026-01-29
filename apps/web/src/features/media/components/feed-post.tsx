
import { SocialPost, MOCK_CREATORS } from "../data/mock-social-data";
import { Youtube, Instagram, Twitter, Share2, Heart, MessageCircle, Music, Mic } from "lucide-react";
import { cn } from "@/lib/utils";
import { CreatorHoverCard } from "./creator-hover-card";

interface FeedPostProps {
    post: SocialPost;
    onOpenCreator: (creatorId: string) => void;
}

export function FeedPost({ post, onOpenCreator }: FeedPostProps) {
    const creator = MOCK_CREATORS.find(c => c.id === post.authorId);
    if (!creator) return null;

    const Icon = {
        youtube: Youtube,
        instagram: Instagram,
        tiktok: () => <span className="text-sm">🎵</span>,
        twitter: Twitter,
        spotify: Music,
        apple_podcasts: Mic
    }[post.platform];

    const platformColor = {
        youtube: "text-red-500",
        instagram: "text-pink-500",
        tiktok: "text-black",
        twitter: "text-blue-400",
        spotify: "text-green-500",
        apple_podcasts: "text-purple-500"
    }[post.platform];

    return (
        <div
            className="break-inside-avoid mb-6 bg-card border rounded-2xl transition-all duration-300 hover:shadow-xl hover:-translate-y-1"
        >
            {/* Header */}
            <div className="p-3 flex items-center justify-between relative z-20">
                <div
                    className="flex items-center gap-2 group/avatar relative cursor-pointer"
                    onClick={(e) => {
                        e.stopPropagation();
                        onOpenCreator(creator.id);
                    }}
                >
                    <img
                        src={creator.avatarUrl}
                        alt={creator.username}
                        className="w-8 h-8 rounded-full object-cover border border-zinc-200"
                    />
                    <div>
                        <div className="text-sm font-bold leading-none hover:underline text-zinc-900">{creator.displayName}</div>
                        <div className="text-[10px] text-muted-foreground">@{creator.username}</div>
                    </div>

                    {/* HOVER CARD */}
                    <CreatorHoverCard creator={creator} />
                </div>

                <div className={cn("p-1.5 rounded-full bg-muted/50", platformColor)}>
                    <Icon className="w-4 h-4" />
                </div>
            </div>

            {/* Content Container (Manually Rounded) */}
            <div
                className="relative aspect-video bg-zinc-100 overflow-hidden cursor-pointer group rounded-b-2xl"
                onClick={() => onOpenCreator(creator.id)}
            >
                {post.contentUrl && (
                    <img
                        src={post.contentUrl}
                        alt="content"
                        className={cn(
                            "w-full h-full object-cover transition-transform duration-700",
                            post.type === 'audio' ? "blur-sm scale-110" : "group-hover:scale-105"
                        )}
                    />
                )}

                {/* Play Button Overlay for Videos */}
                {post.type === 'video' && (
                    <div className="absolute inset-0 flex items-center justify-center bg-black/20 group-hover:bg-transparent transition-colors">
                        <div className="w-12 h-12 bg-white/20 backdrop-blur rounded-full flex items-center justify-center border border-white/40 shadow-lg group-hover:scale-110 transition-transform">
                            <div className="w-0 h-0 border-t-[8px] border-t-transparent border-l-[14px] border-l-white border-b-[8px] border-b-transparent ml-1" />
                        </div>
                    </div>
                )}

                {/* Audio Player Overlay */}
                {post.type === 'audio' && (
                    <div className="absolute inset-0 flex flex-col items-center justify-center bg-black/40 p-6 text-center text-white">
                        <div className="w-16 h-16 bg-white/10 backdrop-blur-md rounded-full flex items-center justify-center border border-white/20 shadow-xl mb-4 group-hover:scale-110 transition-transform">
                            {post.platform === 'spotify' ? <Music className="w-8 h-8" /> : <Mic className="w-8 h-8" />}
                        </div>
                        <h4 className="font-bold text-lg leading-tight mb-1">{post.trackName}</h4>
                        <p className="text-sm opacity-80">{post.artistName}</p>
                        <div className="mt-4 w-full h-1 bg-white/20 rounded-full overflow-hidden">
                            <div className="h-full w-1/3 bg-white rounded-full" />
                        </div>
                        <div className="flex justify-between w-full text-[10px] mt-1 opacity-70">
                            <span>1:12</span>
                            <span>{post.duration}</span>
                        </div>
                    </div>
                )}
            </div>

            {/* Footer */}
            <div className="p-4 space-y-3">
                <p className="text-sm line-clamp-2 text-muted-foreground group-hover:text-foreground transition-colors">
                    {post.caption}
                </p>

                <div className="flex items-center justify-between text-xs text-muted-foreground pt-2 border-t border-border/50">
                    <div className="flex items-center gap-4">
                        <div className="flex items-center gap-1 group-hover:text-pink-500 transition-colors">
                            <Heart className="w-4 h-4" />
                            <span>{(post.likes / 1000).toFixed(1)}k</span>
                        </div>
                        <div className="flex items-center gap-1 hover:text-blue-400 transition-colors">
                            <MessageCircle className="w-4 h-4" />
                            <span>Comments</span>
                        </div>
                    </div>
                    <div className="flex items-center gap-1 hover:text-green-500 transition-colors">
                        <Share2 className="w-4 h-4" />
                        <span>{post.shares}</span>
                    </div>
                </div>
            </div>
        </div>
    );
}
