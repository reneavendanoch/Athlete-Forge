"use client";

import { useState, useEffect } from "react";
import { Plus, Trash2, ExternalLink, RefreshCw, Globe, Youtube, DollarSign } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Dialog, DialogContent, DialogFooter, DialogHeader, DialogTitle } from "@/components/ui/dialog";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { useToast } from "@/components/ui/use-toast";
import { getExternalRevenue, addExternalRevenue, deleteExternalRevenue, ExternalRevenue } from "@/app/actions/external-revenue";
import { cn } from "@/lib/utils";

// Custom icons for platforms (using generic lucide proxies for now where specific ones lack)
const PLATFORM_ICONS: Record<string, any> = {
    patreon: ({ className }: { className?: string }) => (
        <svg viewBox="0 0 24 24" fill="currentColor" className={className}><path d="M15.386 5.618c-4.83 0-4.83 4.795-4.83 4.795v9.816h-4.2V.4s4.043 0 6.645 0c5.18 0 7.842 2.628 7.842 5.218 0 2.59-2.662 5.218-7.843 5.218h-2.386v-5.22z" /><path d="M0 24h24V0H0v24z" fill="none" /></svg>
    ),
    youtube: Youtube,
    twitch: ({ className }: { className?: string }) => (
        <svg viewBox="0 0 24 24" fill="currentColor" className={className}><path d="M11.571 4.714h1.715v5.143H11.57zm4.715 0H18v5.143h-1.714zM6 0L1.714 4.286v15.428h5.143V24l4.286-4.286h3.428L22.286 12V0zm14.571 11.143l-3.428 3.429h-3.429l-3 3v-3H6.857V1.714h13.714Z" /></svg>
    ),
    substack: Globe,
    onlyfans: Globe,
    kick: Globe,
    custom: Globe
};

const PLATFORM_COLORS: Record<string, string> = {
    patreon: "bg-[#FF424D]",
    youtube: "bg-[#FF0000]",
    twitch: "bg-[#9146FF]",
    substack: "bg-[#FF6719]",
    onlyfans: "bg-[#00AFF0]",
    kick: "bg-[#53FC18] text-black",
    custom: "bg-slate-700"
};

export function ExternalRevenueManager() {
    const { toast } = useToast();
    const [sources, setSources] = useState<ExternalRevenue[]>([]);
    const [loading, setLoading] = useState(true);
    const [isAddOpen, setIsAddOpen] = useState(false);
    const [newSource, setNewSource] = useState<Partial<ExternalRevenue>>({ platform: 'patreon' });

    useEffect(() => {
        loadSources();
    }, []);

    const loadSources = async () => {
        const data = await getExternalRevenue();
        setSources(data);
        setLoading(false);
    };

    const handleAdd = async () => {
        if (!newSource.monthly_revenue) return;
        try {
            await addExternalRevenue({
                ...newSource,
                platform_name: newSource.platform_name || newSource.platform, // Default name if empty
                subscriber_count: newSource.subscriber_count || 0
            });
            toast({ title: "Platform Connected", description: "Revenue stream added successfully." });
            setIsAddOpen(false);
            setNewSource({ platform: 'patreon' });
            loadSources();
        } catch (e) {
            toast({ title: "Error", description: "Failed to connect platform", variant: "destructive" });
        }
    };

    const handleDelete = async (id: string) => {
        if (!confirm("Disconnect this platform?")) return;
        try {
            await deleteExternalRevenue(id);
            toast({ title: "Disconnected", description: "Platform removed." });
            loadSources();
        } catch (e) {
            toast({ title: "Error", variant: "destructive" });
        }
    };

    const totalExternalRevenue = sources.reduce((sum, s) => sum + (s.monthly_revenue || 0), 0);

    const Icon = ({ type, className }: { type: string, className?: string }) => {
        const Comp = PLATFORM_ICONS[type] || Globe;
        return <Comp className={className} />;
    };

    return (
        <div className="bg-card border rounded-2xl p-6 relative overflow-hidden">
            <div className="flex justify-between items-start mb-6">
                <div>
                    <h3 className="font-bold text-lg flex items-center gap-2">
                        <Globe className="w-5 h-5 text-blue-500" />
                        External Platforms
                    </h3>
                    <p className="text-xs text-muted-foreground">Manage revenue from other ecosystems.</p>
                </div>
                <div className="text-right">
                    <div className="text-2xl font-black">${totalExternalRevenue.toLocaleString()}</div>
                    <div className="text-xs text-muted-foreground uppercase font-bold tracking-wider">Total MRR</div>
                </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 mb-6">
                {sources.map(source => (
                    <div key={source.id} className="group relative border rounded-xl p-4 bg-background/50 hover:bg-muted/30 transition-colors">
                        <div className="flex justify-between items-start mb-3">
                            <div className={cn("p-2 rounded-lg text-white", PLATFORM_COLORS[source.platform] || "bg-slate-700")}>
                                <Icon type={source.platform} className="w-5 h-5" />
                            </div>
                            <Button variant="ghost" size="icon" className="h-6 w-6 opacity-0 group-hover:opacity-100 transition-opacity" onClick={() => handleDelete(source.id)}>
                                <Trash2 className="w-3 h-3 text-red-500" />
                            </Button>
                        </div>
                        <div className="font-bold">{source.platform_name}</div>
                        <div className="flex justify-between items-end mt-2">
                            <div>
                                <div className="text-xs text-muted-foreground">{source.subscriber_count} subs</div>
                                <div className="text-[10px] text-green-600 flex items-center gap-1">
                                    <RefreshCw className="w-3 h-3" /> Synced just now
                                </div>
                            </div>
                            <div className="font-black text-lg">${source.monthly_revenue}</div>
                        </div>
                    </div>
                ))}

                <button
                    onClick={() => setIsAddOpen(true)}
                    className="border-2 border-dashed border-muted rounded-xl p-4 flex flex-col items-center justify-center gap-2 text-muted-foreground hover:text-primary hover:border-primary/50 transition-colors min-h-[140px]"
                >
                    <Plus className="w-6 h-6" />
                    <span className="text-sm font-bold">Connect Platform</span>
                </button>
            </div>

            <Dialog open={isAddOpen} onOpenChange={setIsAddOpen}>
                <DialogContent>
                    <DialogHeader>
                        <DialogTitle>Connect Revenue Source</DialogTitle>
                    </DialogHeader>
                    <div className="py-2 space-y-4">
                        <div className="grid gap-2">
                            <Label>Platform</Label>
                            <Select
                                value={newSource.platform}
                                onValueChange={(val) => setNewSource({ ...newSource, platform: val, platform_name: val.charAt(0).toUpperCase() + val.slice(1) })}
                            >
                                <SelectTrigger>
                                    <SelectValue />
                                </SelectTrigger>
                                <SelectContent>
                                    <SelectItem value="patreon">Patreon</SelectItem>
                                    <SelectItem value="youtube">YouTube Memberships</SelectItem>
                                    <SelectItem value="twitch">Twitch</SelectItem>
                                    <SelectItem value="substack">Substack</SelectItem>
                                    <SelectItem value="onlyfans">OnlyFans</SelectItem>
                                    <SelectItem value="kick">Kick</SelectItem>
                                    <SelectItem value="custom">Other / Custom</SelectItem>
                                </SelectContent>
                            </Select>
                        </div>

                        <div className="grid gap-2">
                            <Label>Platform Name</Label>
                            <Input
                                value={newSource.platform_name || ''}
                                onChange={e => setNewSource({ ...newSource, platform_name: e.target.value })}
                                placeholder="e.g. My VIP Patreon"
                            />
                        </div>

                        <div className="grid gap-2">
                            <Label>Monthly Revenue ($)</Label>
                            <Input
                                type="number"
                                value={newSource.monthly_revenue || ''}
                                onChange={e => setNewSource({ ...newSource, monthly_revenue: parseFloat(e.target.value) })}
                                placeholder="0.00"
                            />
                        </div>

                        <div className="grid gap-2">
                            <Label>Subscriber Count (Approximation)</Label>
                            <Input
                                type="number"
                                value={newSource.subscriber_count || ''}
                                onChange={e => setNewSource({ ...newSource, subscriber_count: parseInt(e.target.value) })}
                                placeholder="e.g. 150"
                            />
                        </div>
                    </div>
                    <DialogFooter>
                        <Button variant="ghost" onClick={() => setIsAddOpen(false)}>Cancel</Button>
                        <Button onClick={handleAdd}>Connect Source</Button>
                    </DialogFooter>
                </DialogContent>
            </Dialog>
        </div>
    );
}
