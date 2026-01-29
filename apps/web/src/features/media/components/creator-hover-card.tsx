import { CreatorProfile } from "@/features/media/data/mock-social-data";
import { ArrowRight, Music, Play, Video } from "lucide-react";
import Link from "next/link";

interface CreatorHoverCardProps {
    creator: CreatorProfile;
}

export function CreatorHoverCard({ creator }: CreatorHoverCardProps) {
    const latestPost = creator.posts[0];
    const isVideo = latestPost?.type === 'video' || latestPost?.type === 'audio';

    return (
        // Wrapper with padding to create invisible hover bridge
        <div className="absolute left-0 top-6 pt-6 z-[100] w-72 hidden group-hover/avatar:block hover:block">
            <div className="bg-zinc-900 border border-zinc-800 rounded-xl shadow-2xl p-0 overflow-hidden animate-in fade-in zoom-in-95 duration-200">
                {/* Preview Media Header */}
                {latestPost && (
                    <div className="h-32 w-full relative bg-black/50 overflow-hidden">
                        {latestPost.contentUrl ? (
                            <img
                                src={latestPost.contentUrl}
                                alt="Preview"
                                className="w-full h-full object-cover opacity-60"
                            />
                        ) : (
                            <div className="w-full h-full bg-gradient-to-r from-zinc-800 to-zinc-700 opacity-60" />
                        )}
                        <div className="absolute inset-0 flex items-center justify-center">
                            {isVideo && (
                                <div className="w-10 h-10 bg-white/20 backdrop-blur rounded-full flex items-center justify-center">
                                    <Play className="w-5 h-5 text-white fill-current" />
                                </div>
                            )}
                        </div>
                        <div className="absolute bottom-2 left-2 right-2 text-xs text-white line-clamp-1 font-medium text-shadow">
                            {latestPost.caption}
                        </div>
                    </div>
                )}

                {/* Quick Stats */}
                <div className="p-4 bg-white text-zinc-900">
                    <div className="flex justify-between items-center mb-3">
                        <div className="text-center">
                            <div className="font-bold text-sm">{creator.followers}</div>
                            <div className="text-[10px] text-zinc-500 uppercase font-bold">Followers</div>
                        </div>
                        <div className="h-6 w-[1px] bg-zinc-100" />
                        <div className="text-center">
                            <div className="font-bold text-sm">{creator.metrics.engagementRate}</div>
                            <div className="text-[10px] text-zinc-500 uppercase font-bold">Eng. Rate</div>
                        </div>
                        <div className="h-6 w-[1px] bg-zinc-100" />
                        <div className="text-center">
                            <div className="font-bold text-sm">{creator.posts.length}</div>
                            <div className="text-[10px] text-zinc-500 uppercase font-bold">Posts</div>
                        </div>
                    </div>

                    <Link href={`/athlete/sarah`} className="block">
                        <button className="w-full py-2 bg-zinc-900 text-white rounded-lg text-xs font-bold uppercase tracking-wider hover:bg-black transition-colors flex items-center justify-center gap-2">
                            View Profile <ArrowRight className="w-3 h-3" />
                        </button>
                    </Link>
                </div>
            </div>
        </div>
    );
}
