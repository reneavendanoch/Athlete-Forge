"use client";

import { useState } from "react";
import { Copy, Eye, Share2, Video, DollarSign, FileText, CheckCircle, ExternalLink, Lock } from "lucide-react";
import { cn } from "@/lib/utils";
import Link from "next/link";
import { useToast } from "@/components/ui/use-toast";

export function MediaKitBuilder({ username }: { username: string }) {
    const { toast } = useToast();
    const [config, setConfig] = useState({
        showFinancials: true,
        showStats: true,
        showContact: true,
        highlightReel: "season_highlights_2024.mp4"
    });

    // Mock generated link
    const kitLink = `${window.location.origin}/kit/${username}`;

    const handleCopy = () => {
        navigator.clipboard.writeText(kitLink);
        toast({
            title: "Link Copied",
            description: "Media Kit URL copied to clipboard.",
        });
    };

    return (
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 p-6">
            {/* Left: Configuration Panel */}
            <div className="lg:col-span-1 space-y-8">
                <div>
                    <h3 className="text-2xl font-black mb-2">Configure Kit</h3>
                    <p className="text-muted-foreground text-sm">Customize what scouts see when they visit your link.</p>
                </div>

                <div className="space-y-4">
                    <div className="bg-card border rounded-xl p-4 flex items-center justify-between shadow-sm">
                        <div className="flex items-center gap-3">
                            <div className="p-2 bg-green-500/10 text-green-600 rounded-lg">
                                <DollarSign className="w-5 h-5" />
                            </div>
                            <div>
                                <div className="font-bold text-sm">Market Value & Contract</div>
                                <div className="text-xs text-muted-foreground">Show salary & estimated value</div>
                            </div>
                        </div>
                        <MockSwitch
                            checked={config.showFinancials}
                            onChange={(v) => setConfig({ ...config, showFinancials: v })}
                        />
                    </div>

                    <div className="bg-card border rounded-xl p-4 flex items-center justify-between shadow-sm">
                        <div className="flex items-center gap-3">
                            <div className="p-2 bg-blue-500/10 text-blue-600 rounded-lg">
                                <FileText className="w-5 h-5" />
                            </div>
                            <div>
                                <div className="font-bold text-sm">Key Statistics</div>
                                <div className="text-xs text-muted-foreground">Performance metrics</div>
                            </div>
                        </div>
                        <MockSwitch
                            checked={config.showStats}
                            onChange={(v) => setConfig({ ...config, showStats: v })}
                        />
                    </div>

                    <div className="bg-card border rounded-xl p-4 shadow-sm space-y-3">
                        <div className="flex items-center gap-3 mb-2">
                            <div className="p-2 bg-purple-500/10 text-purple-600 rounded-lg">
                                <Video className="w-5 h-5" />
                            </div>
                            <div>
                                <div className="font-bold text-sm">Primary Highlight Reel</div>
                                <div className="text-xs text-muted-foreground">Select main video</div>
                            </div>
                        </div>
                        <select
                            className="w-full bg-muted/50 border rounded-lg px-3 py-2 text-sm font-medium"
                            value={config.highlightReel}
                            onChange={(e) => setConfig({ ...config, highlightReel: e.target.value })}
                        >
                            <option value="season_highlights_2024.mp4">Season Highlights 2024 (Most Popular)</option>
                            <option value="skills_demo.mp4">Technical Skills Demo</option>
                            <option value="match_replay_v_texas.mp4">Full Match vs Texas</option>
                        </select>
                    </div>
                </div>

                <div className="pt-6 border-t space-y-4">
                    <div className="bg-yellow-500/10 border border-yellow-500/20 p-4 rounded-xl space-y-3">
                        <h4 className="font-bold text-yellow-600 text-sm flex items-center gap-2">
                            <Lock className="w-4 h-4" />
                            Scout Access Credentials
                        </h4>
                        <p className="text-xs text-muted-foreground">This link is protected. Share these credentials with scouts:</p>
                        <div className="grid grid-cols-2 gap-2">
                            <div className="bg-background border rounded px-3 py-2">
                                <div className="text-[10px] uppercase font-bold text-muted-foreground">Email</div>
                                <div className="font-mono text-xs font-bold select-all">scout@athleteforge.com</div>
                            </div>
                            <div className="bg-background border rounded px-3 py-2">
                                <div className="text-[10px] uppercase font-bold text-muted-foreground">Password</div>
                                <div className="font-mono text-xs font-bold select-all">demo</div>
                            </div>
                        </div>
                    </div>

                    <div className="bg-muted p-4 rounded-xl border border-primary/20 bg-primary/5 space-y-4">
                        <h4 className="font-bold flex items-center gap-2">
                            <Share2 className="w-4 h-4 text-primary" />
                            Your Live Link
                        </h4>

                        <div className="flex gap-2">
                            <input
                                readOnly
                                value={kitLink}
                                className="flex-1 bg-background border px-3 py-2 rounded-lg text-xs font-mono text-muted-foreground"
                            />
                            <button
                                onClick={handleCopy}
                                className="bg-primary text-primary-foreground p-2 rounded-lg hover:bg-primary/90 transition-colors"
                                title="Copy"
                            >
                                <Copy className="w-4 h-4" />
                            </button>
                        </div>

                        <Link
                            href={`/kit/${username}`}
                            target="_blank"
                            className="block w-full text-center text-xs font-bold text-primary hover:underline flex items-center justify-center gap-1"
                        >
                            <Eye className="w-3 h-3" /> Preview as Scout
                        </Link>
                    </div>
                </div>
            </div>

            {/* Right: Mock Preview of the Kit Page */}
            <div className="lg:col-span-2 bg-muted/30 rounded-3xl border p-8 flex flex-col items-center justify-center relative overflow-hidden group">
                <div className="absolute inset-0 bg-[url('https://images.unsplash.com/photo-1541534741688-6078c6bfb5c5?q=80&w=2069&auto=format&fit=crop')] bg-cover bg-center opacity-5 group-hover:opacity-10 transition-opacity" />

                {/* Simulated iPad/Tablet Frame */}
                <div className="relative w-full max-w-[500px] aspect-[3/4] bg-background rounded-[2rem] shadow-2xl border-8 border-gray-800 flex flex-col overflow-hidden transform group-hover:scale-[1.02] transition-transform duration-500">
                    <div className="h-40 bg-gradient-to-br from-primary via-primary/80 to-purple-600 relative shrink-0">
                        <div className="absolute -bottom-10 left-6 w-24 h-24 rounded-full border-4 border-background bg-muted shadow-lg overflow-hidden">
                            <img src="/sarah-avatar.png" className="w-full h-full object-cover" />
                        </div>
                    </div>

                    <div className="pt-12 px-6 flex-1 space-y-4 bg-background">
                        <div>
                            <h3 className="font-black text-xl">Sarah Jenkins</h3>
                            <p className="text-sm text-muted-foreground">Volleyball • Outside Hitter</p>
                        </div>

                        {/* Configurable Sections Preview */}
                        <div className="space-y-3">
                            {/* Video */}
                            <div className="aspect-video bg-black rounded-lg flex items-center justify-center relative overflow-hidden">
                                <div className="absolute inset-0 bg-secondary/20" />
                                <div className="w-10 h-10 rounded-full bg-white/20 backdrop-blur flex items-center justify-center ring-1 ring-white/50">
                                    <div className="w-0 h-0 border-t-[6px] border-t-transparent border-l-[10px] border-l-white border-b-[6px] border-b-transparent ml-1" />
                                </div>
                            </div>

                            {config.showStats && (
                                <div className="grid grid-cols-3 gap-2">
                                    {[1, 2, 3].map(i => (
                                        <div key={i} className="bg-muted/50 p-2 rounded text-center">
                                            <div className="w-8 h-2 bg-primary/20 rounded mx-auto mb-1" />
                                            <div className="w-4 h-2 bg-muted-foreground/20 rounded mx-auto" />
                                        </div>
                                    ))}
                                </div>
                            )}

                            {config.showFinancials && (
                                <div className="bg-green-500/5 border border-green-500/10 p-3 rounded-lg flex items-center gap-3">
                                    <div className="w-8 h-8 rounded-full bg-green-500/10" />
                                    <div className="space-y-1">
                                        <div className="w-20 h-2 bg-green-900/10 rounded" />
                                        <div className="w-12 h-2 bg-green-900/10 rounded" />
                                    </div>
                                </div>
                            )}
                        </div>
                    </div>

                    {/* Bottom CTA */}
                    <div className="p-4 border-t bg-muted/10">
                        <div className="w-full h-10 bg-black rounded-lg" />
                    </div>
                </div>

                <div className="absolute bottom-4 text-xs font-mono text-muted-foreground bg-background/50 backdrop-blur px-3 py-1 rounded-full border">
                    Live Preview
                </div>
            </div>
        </div>
    );
}

function MockSwitch({ checked, onChange }: { checked: boolean, onChange: (v: boolean) => void }) {
    return (
        <button
            onClick={() => onChange(!checked)}
            className={cn(
                "w-11 h-6 rounded-full transition-colors relative",
                checked ? "bg-primary" : "bg-muted"
            )}
        >
            <div className={cn(
                "w-4 h-4 rounded-full bg-white shadow-sm absolute top-1 transition-transform",
                checked ? "left-[calc(100%-1.25rem)]" : "left-1"
            )} />
        </button>
    );
}
