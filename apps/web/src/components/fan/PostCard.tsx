"use client";

import {
    Heart, MessageCircle, Share2, Play, Bookmark, MoreHorizontal,
    Flame, CheckCircle2, TrendingUp, Zap
} from "lucide-react";
import { motion } from "framer-motion";

export interface PostProps {
    id: string;
    user: {
        name: string;
        handle: string;
        avatar: string;
        isBrand?: boolean;
    };
    content: string;
    media?: {
        type: string;
        url: string;
    };
    stats: {
        likes: string;
        comments: string;
        shares: string;
    };
    time: string;
    badge?: string;
}

export function PostCard({ user, content, media, stats, time, badge }: PostProps) {
    return (
        <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-50px" }}
            transition={{ duration: 0.5 }}
            className="bg-[#0f0f0f] border border-white/5 rounded-2xl overflow-hidden hover:border-white/20 transition-all duration-300 group"
        >
            {/* Header */}
            <div className="p-4 flex items-start justify-between">
                <div className="flex items-center gap-3">
                    <div className="relative w-10 h-10 rounded-full bg-zinc-800 overflow-hidden cursor-pointer ring-2 ring-transparent group-hover:ring-white/20 transition-all">
                        <img src={user.avatar} alt={user.name} className="w-full h-full object-cover" />
                    </div>
                    <div>
                        <div className="flex items-center gap-1">
                            <h4 className="font-bold text-white hover:underline cursor-pointer">{user.name}</h4>
                            {user.isBrand ? (
                                <span className="text-[10px] bg-white text-black px-1.5 py-0.5 rounded-sm font-bold tracking-wider">AD</span>
                            ) : (
                                <div className="w-3.5 h-3.5 bg-blue-500 rounded-full flex items-center justify-center p-[1px]">
                                    <CheckCircle2 className="w-full h-full text-white" />
                                </div>
                            )}
                        </div>
                        <div className="flex items-center gap-2 text-xs text-zinc-500">
                            <span>{user.handle}</span>
                            <span>•</span>
                            <span>{time}</span>
                        </div>
                    </div>
                </div>
                <button className="text-zinc-500 hover:text-white p-2 hover:bg-white/5 rounded-full transition-colors">
                    <MoreHorizontal className="w-5 h-5" />
                </button>
            </div>

            {/* Content */}
            <div className="px-4 pb-3">
                <p className="text-white/90 text-[15px] leading-relaxed whitespace-pre-line">{content}</p>
                {badge && (
                    <div className="mt-3 flex items-center gap-2">
                        {badge === 'Viral' && (
                            <span className="inline-flex items-center gap-1.5 text-xs font-bold text-pink-500 bg-pink-500/10 px-2.5 py-1 rounded-full border border-pink-500/20">
                                <Flame className="w-3.5 h-3.5 fill-current animate-pulse" />
                                Viral Topic
                            </span>
                        )}
                        {badge === 'Trending' && (
                            <span className="inline-flex items-center gap-1.5 text-xs font-bold text-blue-500 bg-blue-500/10 px-2.5 py-1 rounded-full border border-blue-500/20">
                                <TrendingUp className="w-3.5 h-3.5" />
                                Trending
                            </span>
                        )}
                        {badge === 'Hype' && (
                            <span className="inline-flex items-center gap-1.5 text-xs font-bold text-amber-500 bg-amber-500/10 px-2.5 py-1 rounded-full border border-amber-500/20">
                                <Zap className="w-3.5 h-3.5 fill-current" />
                                Hype Alert
                            </span>
                        )}
                    </div>
                )}
            </div>

            {/* Media */}
            {media && (
                <div className="relative aspect-[4/3] sm:aspect-video bg-zinc-900 mt-1 cursor-pointer overflow-hidden">
                    <img
                        src={media.url}
                        alt="Post content"
                        className="w-full h-full object-cover transform transition-transform duration-700 group-hover:scale-105"
                    />
                    {media.type === 'video' && (
                        <div className="absolute inset-0 flex items-center justify-center bg-black/20 group-hover:bg-black/40 transition-colors">
                            <div className="w-16 h-16 rounded-full bg-white/20 backdrop-blur-md flex items-center justify-center border border-white/30 group-hover:scale-110 group-hover:bg-white/30 transition-all duration-300">
                                <Play className="w-8 h-8 text-white fill-white ml-1" />
                            </div>
                        </div>
                    )}
                </div>
            )}

            {/* Actions */}
            <div className="p-3 sm:p-4 flex items-center justify-between border-t border-white/5 bg-[#0f0f0f] relative z-10">
                <div className="flex items-center gap-1 sm:gap-4">
                    <ActionButton icon={Heart} label={stats.likes} color="pink" />
                    <ActionButton icon={MessageCircle} label={stats.comments} color="blue" />
                    <ActionButton icon={Share2} label={stats.shares} color="green" />
                </div>
                <button className="p-2 text-zinc-400 hover:text-white hover:bg-white/5 rounded-full transition-colors">
                    <Bookmark className="w-5 h-5" />
                </button>
            </div>
        </motion.div>
    )
}

function ActionButton({ icon: Icon, label, color }: { icon: any, label: string, color: string }) {
    const colorClasses: Record<string, string> = {
        pink: "hover:text-pink-500 hover:bg-pink-500/10",
        blue: "hover:text-blue-500 hover:bg-blue-500/10",
        green: "hover:text-green-500 hover:bg-green-500/10"
    };

    return (
        <button className={`flex items-center gap-1.5 sm:gap-2 text-zinc-400 transition-colors group/btn p-1.5 sm:p-2 rounded-full ${colorClasses[color]}`}>
            <Icon className="w-5 h-5 group-hover/btn:scale-110 transition-transform" />
            <span className="text-sm font-medium">{label}</span>
        </button>
    );
}
