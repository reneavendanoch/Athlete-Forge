import { Dialog, DialogContent } from "@/components/ui/dialog";
import Link from "next/link";
import { CreatorProfile, SocialPost } from "../data/mock-social-data";
import { X, Youtube, Instagram, Twitter, MessageCircle, BarChart3, Check, ArrowRight } from "lucide-react";
import { Button } from "@/components/ui/button";

interface CreatorDetailModalProps {
    isOpen: boolean;
    onClose: () => void;
    creator: CreatorProfile;
}

export function CreatorDetailModal({ isOpen, onClose, creator }: CreatorDetailModalProps) {
    if (!creator) return null;

    return (
        <div className={`fixed inset-0 z-[100] flex items-center justify-center p-4 bg-black/80 backdrop-blur-sm transition-opacity duration-300 ${isOpen ? 'opacity-100' : 'opacity-0 pointer-events-none'}`}>
            <div className="bg-background w-full max-w-5xl h-[85vh] rounded-3xl overflow-hidden shadow-2xl flex flex-col md:flex-row relative animate-in zoom-in-95 duration-300">
                {/* Close Button */}
                <button
                    onClick={onClose}
                    className="absolute top-4 right-4 z-50 p-2 bg-black/20 hover:bg-black/40 rounded-full text-white transition-colors"
                >
                    <X className="w-5 h-5" />
                </button>

                {/* LEFT PANEL: PROFILE & COMMERCE */}
                <div className="w-full md:w-1/3 bg-zinc-900 text-white p-8 flex flex-col border-r border-white/10">
                    {/* Header */}
                    <div className="flex flex-col items-center text-center mb-8">
                        <div className="w-24 h-24 rounded-full p-[3px] bg-gradient-to-tr from-yellow-400 via-orange-500 to-purple-600 mb-4">
                            <img
                                src={creator.avatarUrl}
                                alt={creator.username}
                                className="w-full h-full rounded-full object-cover border-4 border-black"
                            />
                        </div>
                        <h2 className="text-2xl font-black tracking-tight">{creator.displayName}</h2>
                        <span className="text-zinc-400 font-medium">@{creator.username}</span>
                        <div className="mt-2 inline-flex items-center px-3 py-1 rounded-full bg-white/10 text-xs font-bold uppercase tracking-wider">
                            {creator.sport}
                        </div>
                    </div>

                    {/* Stats Row */}
                    <div className="flex justify-around py-6 border-y border-white/10 mb-8">
                        <div className="text-center">
                            <div className="text-xl font-bold">{creator.followers}</div>
                            <div className="text-xs text-zinc-500 uppercase">Followers</div>
                        </div>
                        <div className="text-center">
                            <div className="text-xl font-bold">{creator.metrics.engagementRate}</div>
                            <div className="text-xs text-zinc-500 uppercase">Eng. Rate</div>
                        </div>
                        <div className="text-center">
                            <div className="text-xl font-bold">{creator.metrics.avgReach}</div>
                            <div className="text-xs text-zinc-500 uppercase">Avg Reach</div>
                        </div>
                    </div>

                    {/* Actions */}
                    <div className="space-y-4 mb-auto">
                        <Button className="w-full h-12 bg-white text-black hover:bg-zinc-200 font-bold text-md rounded-xl">
                            Subscribe to Data ({creator.subscriptionTier})
                        </Button>
                        <Button variant="outline" className="w-full h-12 bg-transparent border-white/20 text-white hover:bg-white/10 font-bold text-md rounded-xl">
                            <MessageCircle className="w-4 h-4 mr-2" />
                            Send Direct Request
                        </Button>
                        <Link href={`/athlete/sarah`} className="block w-full">
                            <Button variant="ghost" className="w-full h-12 text-zinc-400 hover:text-white hover:bg-white/5 font-medium text-sm rounded-xl">
                                View Complete Profile <ArrowRight className="w-4 h-4 ml-2" />
                            </Button>
                        </Link>
                    </div>

                    {/* Social Links */}
                    <div className="flex justify-center gap-4 mt-8 pt-6 border-t border-white/10">
                        {creator.socialLinks.instagram && <Instagram className="w-6 h-6 text-pink-500 cursor-pointer hover:scale-110 transition-transform" />}
                        {creator.socialLinks.youtube && <Youtube className="w-6 h-6 text-red-500 cursor-pointer hover:scale-110 transition-transform" />}
                        {creator.socialLinks.tiktok && <span className="text-2xl cursor-pointer hover:scale-110 transition-transform">🎵</span>}
                        {creator.socialLinks.twitter && <Twitter className="w-6 h-6 text-blue-400 cursor-pointer hover:scale-110 transition-transform" />}
                    </div>
                </div>

                {/* RIGHT PANEL: CONTENT GRID */}
                <div className="flex-1 bg-background p-8 overflow-y-auto">
                    <div className="flex items-center justify-between mb-6">
                        <h3 className="text-xl font-bold flex items-center gap-2">
                            <BarChart3 className="w-5 h-5 text-primary" />
                            Recent Publications
                        </h3>
                        <div className="text-sm text-muted-foreground">Showing latest activity</div>
                    </div>

                    <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
                        {creator.posts.map((post) => (
                            <div key={post.id} className="relative aspect-[4/5] group cursor-pointer overflow-hidden rounded-xl bg-muted">
                                <img
                                    src={post.contentUrl}
                                    alt={post.caption}
                                    className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
                                />
                                <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center">
                                    <div className="text-white text-center">
                                        <div className="font-bold text-lg">{(post.likes / 1000).toFixed(1)}k</div>
                                        <div className="text-xs uppercase">Likes</div>
                                    </div>
                                </div>
                                <div className="absolute top-2 right-2 p-1.5 bg-black/50 backdrop-blur rounded-full">
                                    {post.platform === 'youtube' && <Youtube className="w-3 h-3 text-white" />}
                                    {post.platform === 'instagram' && <Instagram className="w-3 h-3 text-white" />}
                                    {post.platform === 'twitter' && <Twitter className="w-3 h-3 text-white" />}
                                    {post.platform === 'tiktok' && <span className="text-[10px]">🎵</span>}
                                </div>
                            </div>
                        ))}
                        {/* Placeholders to fill grid */}
                        <div className="aspect-[4/5] bg-muted/30 rounded-xl flex items-center justify-center border-2 border-dashed border-muted text-muted-foreground font-medium text-sm">
                            View All Posts
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
}
