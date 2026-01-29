"use client";

import { ContentUploader } from "@/features/forge/components/content-uploader";
import { SocialSyncPanel } from "@/features/forge/components/social-sync-panel";
import { Film, LayoutGrid, Smartphone } from "lucide-react";

export default function ContentStudioPage() {
    return (
        <div className="max-w-7xl mx-auto space-y-8">
            <div className="flex items-center justify-between">
                <div>
                    <h1 className="text-3xl font-black text-foreground tracking-tight">Content Studio</h1>
                    <p className="text-muted-foreground">Create, Schedule, and Sync your digital presence.</p>
                </div>
                <div className="flex items-center gap-2 text-xs font-medium bg-muted/50 p-1 rounded-lg border">
                    <span className="px-3 py-1.5 rounded-md text-muted-foreground">Storage</span>
                    <div className="w-32 h-2 bg-muted-foreground/20 rounded-full overflow-hidden">
                        <div className="h-full w-[45%] bg-primary" />
                    </div>
                    <span className="text-foreground">45%</span>
                </div>
            </div>

            <div className="grid lg:grid-cols-3 gap-8">
                {/* Left: Create */}
                <div className="lg:col-span-2 space-y-6">
                    <div className="bg-card border rounded-2xl p-6 shadow-sm">
                        <div className="flex items-center gap-3 mb-6 pb-4 border-b">
                            <div className="w-10 h-10 rounded-full bg-primary/10 flex items-center justify-center text-primary">
                                <LayoutGrid className="w-5 h-5" />
                            </div>
                            <div>
                                <h2 className="text-lg font-bold">New Publication</h2>
                                <p className="text-xs text-muted-foreground">Post to your feed or create a story.</p>
                            </div>
                        </div>
                        <ContentUploader />
                    </div>

                    <div className="grid md:grid-cols-2 gap-4">
                        <div className="bg-card border rounded-2xl p-6 flex items-center gap-4 hover:border-primary/50 transition-colors cursor-pointer group">
                            <div className="w-12 h-12 rounded-full bg-purple-500/10 flex items-center justify-center text-purple-600 group-hover:scale-110 transition-transform">
                                <Film className="w-6 h-6" />
                            </div>
                            <div>
                                <h3 className="font-bold">Reels & Clips</h3>
                                <p className="text-xs text-muted-foreground">Open Video Editor</p>
                            </div>
                        </div>
                        <div className="bg-card border rounded-2xl p-6 flex items-center gap-4 hover:border-primary/50 transition-colors cursor-pointer group">
                            <div className="w-12 h-12 rounded-full bg-indigo-500/10 flex items-center justify-center text-indigo-600 group-hover:scale-110 transition-transform">
                                <Smartphone className="w-6 h-6" />
                            </div>
                            <div>
                                <h3 className="font-bold">Mobile Preview</h3>
                                <p className="text-xs text-muted-foreground">Check responsiveness</p>
                            </div>
                        </div>
                    </div>
                </div>

                {/* Right: Sync & Status */}
                <div className="space-y-6">
                    <div className="bg-card border rounded-2xl p-6 shadow-sm">
                        <div className="mb-6">
                            <h2 className="text-lg font-bold">Social Sync</h2>
                            <p className="text-xs text-muted-foreground">Manage your connected platforms.</p>
                        </div>
                        <SocialSyncPanel />
                    </div>

                    <div className="bg-gradient-to-br from-gray-900 to-gray-800 rounded-2xl p-6 text-white relative overflow-hidden">
                        <div className="absolute top-0 right-0 p-3 opacity-10">
                            <LayoutGrid className="w-32 h-32" />
                        </div>
                        <h3 className="font-bold text-lg mb-2 relative z-10">Content Analytics</h3>
                        <p className="text-white/60 text-sm mb-6 relative z-10">Unlock premium insights to see who is viewing your content.</p>
                        <button className="w-full bg-white text-black py-2 rounded-lg font-bold text-sm hover:bg-gray-200 transition-colors relative z-10">
                            Upgrade to Pro
                        </button>
                    </div>
                </div>
            </div>
        </div>
    );
}
