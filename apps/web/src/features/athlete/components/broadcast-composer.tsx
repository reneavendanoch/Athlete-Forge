"use client";

import { useState } from "react";
import {
    Instagram,
    Twitter,
    Facebook,
    Linkedin,
    Image as ImageIcon,
    Send,
    Loader2,
    CheckCircle,
    X,
    Globe,
    Youtube,
    Twitch,
    Music,
    Ghost,
    Smartphone,
    Activity,
    Gamepad2,
    Video,
    AtSign,
    Disc,
    Radio,
    Flame
} from "lucide-react";
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";
import { useToast } from "@/components/ui/use-toast";

type PlatformCategory = 'social' | 'video' | 'stream' | 'music' | 'fitness';

interface Platform {
    id: string;
    name: string;
    icon: any;
    category: PlatformCategory;
    color: string;
    bg: string;
}

const PLATFORMS: Platform[] = [
    // SOCIAL
    { id: 'instagram', name: 'Instagram', icon: Instagram, category: 'social', color: 'text-pink-600', bg: 'bg-pink-500/10 hover:bg-pink-500/20' },
    { id: 'twitter', name: 'Twitter / X', icon: Twitter, category: 'social', color: 'text-blue-400', bg: 'bg-blue-400/10 hover:bg-blue-400/20' },
    { id: 'facebook', name: 'Facebook', icon: Facebook, category: 'social', color: 'text-blue-600', bg: 'bg-blue-600/10 hover:bg-blue-600/20' },
    { id: 'linkedin', name: 'LinkedIn', icon: Linkedin, category: 'social', color: 'text-blue-700', bg: 'bg-blue-700/10 hover:bg-blue-700/20' },
    { id: 'threads', name: 'Threads', icon: AtSign, category: 'social', color: 'text-black dark:text-white', bg: 'bg-zinc-500/10 hover:bg-zinc-500/20' },
    { id: 'tiktok', name: 'TikTok', icon: Smartphone, category: 'social', color: 'text-black dark:text-white', bg: 'bg-zinc-900/10 hover:bg-zinc-900/20' },
    { id: 'snapchat', name: 'Snapchat', icon: Ghost, category: 'social', color: 'text-yellow-500', bg: 'bg-yellow-400/10 hover:bg-yellow-400/20' },

    // VIDEO
    { id: 'youtube', name: 'YouTube', icon: Youtube, category: 'video', color: 'text-red-600', bg: 'bg-red-600/10 hover:bg-red-600/20' },
    { id: 'vimeo', name: 'Vimeo', icon: Video, category: 'video', color: 'text-sky-500', bg: 'bg-sky-500/10 hover:bg-sky-500/20' },

    // STREAMING
    { id: 'twitch', name: 'Twitch', icon: Twitch, category: 'stream', color: 'text-purple-600', bg: 'bg-purple-600/10 hover:bg-purple-600/20' },
    { id: 'kick', name: 'Kick', icon: Radio, category: 'stream', color: 'text-green-600', bg: 'bg-green-600/10 hover:bg-green-600/20' },

    // MUSIC
    { id: 'spotify', name: 'Spotify', icon: Music, category: 'music', color: 'text-green-500', bg: 'bg-green-500/10 hover:bg-green-500/20' },
    { id: 'soundcloud', name: 'SoundCloud', icon: Disc, category: 'music', color: 'text-orange-500', bg: 'bg-orange-500/10 hover:bg-orange-500/20' },

    // FITNESS / COMMUNITY
    { id: 'strava', name: 'Strava', icon: Activity, category: 'fitness', color: 'text-orange-600', bg: 'bg-orange-600/10 hover:bg-orange-600/20' },
    { id: 'discord', name: 'Discord', icon: Gamepad2, category: 'fitness', color: 'text-indigo-500', bg: 'bg-indigo-500/10 hover:bg-indigo-500/20' },
];

export function BroadcastComposer() {
    const { toast } = useToast();
    const [isOpen, setIsOpen] = useState(false);
    const [content, setContent] = useState("");
    const [selectedPlatforms, setSelectedPlatforms] = useState<string[]>([]);
    const [isPublishing, setIsPublishing] = useState(false);
    const [media, setMedia] = useState<string | null>(null);

    const togglePlatform = (id: string) => {
        if (selectedPlatforms.includes(id)) {
            setSelectedPlatforms(selectedPlatforms.filter(p => p !== id));
        } else {
            setSelectedPlatforms([...selectedPlatforms, id]);
        }
    };

    const toggleAll = () => {
        if (selectedPlatforms.length === PLATFORMS.length) {
            setSelectedPlatforms([]);
        } else {
            setSelectedPlatforms(PLATFORMS.map(p => p.id));
        }
    };

    const toggleCategory = (category: PlatformCategory) => {
        const categoryIds = PLATFORMS.filter(p => p.category === category).map(p => p.id);
        const allSelected = categoryIds.every(id => selectedPlatforms.includes(id));

        if (allSelected) {
            setSelectedPlatforms(selectedPlatforms.filter(id => !categoryIds.includes(id)));
        } else {
            const newSelection = [...selectedPlatforms];
            categoryIds.forEach(id => {
                if (!newSelection.includes(id)) newSelection.push(id);
            });
            setSelectedPlatforms(newSelection);
        }
    };

    const handlePublish = async () => {
        if (!content && !media) return;
        if (selectedPlatforms.length === 0) return;

        setIsPublishing(true);

        setTimeout(() => {
            setIsPublishing(false);
            setIsOpen(false);
            setContent("");
            setMedia(null);
            setSelectedPlatforms([]);
            toast({
                title: "Broadcast Sent! 🚀",
                description: `Successfully blasted content to ${selectedPlatforms.length} platforms.`
            });
        }, 2000);
    };

    const handleMockUpload = () => {
        setMedia("https://images.unsplash.com/photo-1517649763962-0c623066013b?q=80&w=1000&auto=format&fit=crop");
    };

    const categories: { id: PlatformCategory; label: string }[] = [
        { id: 'social', label: 'Social Media' },
        { id: 'video', label: 'Video Platforms' },
        { id: 'stream', label: 'Streaming' },
        { id: 'music', label: 'Music & Audio' },
        { id: 'fitness', label: 'Fitness & Community' },
    ];

    return (
        <Dialog open={isOpen} onOpenChange={setIsOpen}>
            <DialogTrigger asChild>
                <Button className="bg-gradient-to-r from-indigo-500 to-purple-600 hover:from-indigo-600 hover:to-purple-700 text-white font-bold shadow-lg shadow-indigo-500/25 border-0">
                    <Send className="w-4 h-4 mr-2" />
                    Broadcast Post
                </Button>
            </DialogTrigger>
            <DialogContent className="sm:max-w-3xl p-0 overflow-hidden gap-0 max-h-[90vh] flex flex-col">

                {/* Header */}
                <DialogHeader className="p-6 bg-muted/30 border-b m-0 shrink-0">
                    <DialogTitle className="text-xl font-black flex items-center gap-2">
                        <Flame className="w-5 h-5 text-orange-500" />
                        Nuclear Broadcast
                    </DialogTitle>
                    <p className="text-sm text-muted-foreground mt-1">Simultaneously publish to your entire digital ecosystem.</p>
                </DialogHeader>

                <div className="flex-1 overflow-y-auto flex flex-col md:flex-row">

                    {/* LEFT: Platform Selector */}
                    <div className="w-full md:w-2/3 p-6 space-y-6 border-b md:border-b-0 md:border-r bg-muted/10">
                        <div className="flex items-center justify-between mb-2">
                            <label className="text-xs font-bold uppercase text-muted-foreground tracking-wider">Target Platforms</label>
                            <Button
                                variant="outline"
                                size="sm"
                                onClick={toggleAll}
                                className={cn("text-xs h-7 font-bold", selectedPlatforms.length === PLATFORMS.length ? "text-primary border-primary bg-primary/10" : "")}
                            >
                                {selectedPlatforms.length === PLATFORMS.length ? "Deselect All" : "Select All"}
                            </Button>
                        </div>

                        <div className="space-y-6">
                            {categories.map(cat => (
                                <div key={cat.id} className="space-y-3">
                                    <div className="flex items-center gap-2">
                                        <h4 className="text-sm font-bold">{cat.label}</h4>
                                        <button
                                            onClick={() => toggleCategory(cat.id)}
                                            className="text-[10px] text-muted-foreground hover:text-primary underline"
                                        >
                                            Toggle
                                        </button>
                                    </div>
                                    <div className="grid grid-cols-2 sm:grid-cols-3 gap-2">
                                        {PLATFORMS.filter(p => p.category === cat.id).map(platform => (
                                            <button
                                                key={platform.id}
                                                onClick={() => togglePlatform(platform.id)}
                                                className={cn(
                                                    "flex items-center gap-2 px-3 py-2 rounded-lg text-xs font-bold transition-all border text-left relative overflow-hidden group",
                                                    selectedPlatforms.includes(platform.id)
                                                        ? `border-indigo-500/50 ${platform.bg} text-foreground`
                                                        : "border-transparent bg-muted text-muted-foreground hover:bg-muted/80 opacity-60 grayscale hover:grayscale-0 hover:opacity-100"
                                                )}
                                            >
                                                <platform.icon className={cn("w-3.5 h-3.5 shrink-0 transition-colors", selectedPlatforms.includes(platform.id) ? platform.color : "")} />
                                                <span className="truncate">{platform.name}</span>
                                                {selectedPlatforms.includes(platform.id) && (
                                                    <div className="absolute inset-0 border-2 border-indigo-500/20 rounded-lg pointer-events-none" />
                                                )}
                                            </button>
                                        ))}
                                    </div>
                                </div>
                            ))}
                        </div>
                    </div>

                    {/* RIGHT: Editor */}
                    <div className="w-full md:w-1/3 p-6 flex flex-col bg-background">
                        <label className="text-xs font-bold uppercase text-muted-foreground tracking-wider mb-3">Composer</label>

                        <div className="flex-1 flex flex-col border rounded-2xl bg-muted/20 shadow-inner focus-within:ring-2 ring-indigo-500/20 transition-all overflow-hidden">
                            <textarea
                                value={content}
                                onChange={(e) => setContent(e.target.value)}
                                placeholder="What's happening?"
                                className="flex-1 w-full p-4 bg-transparent border-none resize-none outline-none text-sm placeholder:text-muted-foreground/50"
                            />

                            {/* Mock Media Preview */}
                            {media && (
                                <div className="px-4 pb-4">
                                    <div className="relative aspect-video rounded-xl overflow-hidden group bg-black">
                                        <img src={media} alt="Upload" className="w-full h-full object-cover opacity-80" />
                                        <button
                                            onClick={() => setMedia(null)}
                                            className="absolute top-1 right-1 bg-black/50 text-white rounded-full p-1 hover:bg-red-500 transition-colors"
                                        >
                                            <X className="w-3 h-3" />
                                        </button>
                                    </div>
                                </div>
                            )}

                            {/* Toolbar */}
                            <div className="flex items-center justify-between p-2 border-t bg-muted/30">
                                <div className="flex items-center gap-1">
                                    <button
                                        onClick={handleMockUpload}
                                        className="p-1.5 hover:bg-background rounded-lg text-muted-foreground hover:text-indigo-600 transition-colors"
                                        title="Add Media"
                                    >
                                        <ImageIcon className="w-4 h-4" />
                                    </button>
                                    <button className="p-1.5 hover:bg-background rounded-lg text-muted-foreground hover:text-indigo-600 transition-colors">
                                        <Globe className="w-4 h-4" />
                                    </button>
                                </div>
                                <span className={cn(
                                    "text-[10px] font-bold",
                                    content.length > 280 ? "text-red-500" : "text-muted-foreground"
                                )}>
                                    {content.length}
                                </span>
                            </div>
                        </div>

                        {/* Summary Stats */}
                        <div className="mt-6 p-4 bg-muted/30 rounded-xl space-y-2">
                            <div className="flex justify-between text-xs">
                                <span className="text-muted-foreground">Platforms:</span>
                                <span className="font-bold">{selectedPlatforms.length}</span>
                            </div>
                            <div className="flex justify-between text-xs">
                                <span className="text-muted-foreground">Est. Reach:</span>
                                <span className="font-bold text-green-600">{(selectedPlatforms.length * 15.2).toFixed(1)}k</span>
                            </div>
                        </div>

                    </div>
                </div>

                {/* Footer */}
                <div className="p-4 border-t bg-muted/30 flex justify-end gap-3 shrink-0">
                    <Button variant="ghost" onClick={() => setIsOpen(false)} disabled={isPublishing}>Cancel</Button>
                    <Button
                        onClick={handlePublish}
                        disabled={(!content && !media) || selectedPlatforms.length === 0 || isPublishing}
                        className={cn(
                            "font-bold min-w-[140px] transition-all duration-500",
                            selectedPlatforms.length > 5
                                ? "bg-gradient-to-r from-red-500 via-orange-500 to-red-600 hover:from-red-600 hover:to-orange-600 text-white shadow-orange-500/25 shadow-lg"
                                : "bg-indigo-600 hover:bg-indigo-700 text-white"
                        )}
                    >
                        {isPublishing ? (
                            <Loader2 className="w-4 h-4 animate-spin" />
                        ) : (
                            <>
                                {selectedPlatforms.length > 5 ? "🔥 LAUNCH" : "Post"}
                            </>
                        )}
                    </Button>
                </div>

            </DialogContent>
        </Dialog>
    );
}
