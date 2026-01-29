"use client";

import { useState, useEffect } from "react";
import { Megaphone, CheckCircle, XCircle, Filter, Eye, MoreHorizontal, AlertCircle } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Badge } from "@/components/ui/badge";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { Dialog, DialogContent, DialogDescription, DialogFooter, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog";
import { MOCK_ADS, AdCampaign } from "@/features/marketplace/data/mock-ads";
import { MarketplaceAdUnit } from "@/features/marketplace/components/marketplace-ad-unit";
import { cn } from "@/lib/utils";

// Mock Status for moderation workflow
type AdStatus = "pending" | "approved" | "rejected";

interface AdWithStatus extends AdCampaign {
    status: AdStatus;
    submittedAt: string;
    impressions: number;
    clicks: number;
    ctr: number;
    conversions: number; // "Go to Shop"
    engagementScore: number; // "Interest"
    budget: number;
}

// Enhance mock data with moderation fields
const generateMockData = (): AdWithStatus[] => {
    return MOCK_ADS.map((ad, i) => {
        const impressions = Math.floor(Math.random() * 50000) + 1000;
        const clicks = Math.floor(impressions * (Math.random() * 0.05 + 0.01)); // 1-6% CTR
        const conversions = Math.floor(clicks * (Math.random() * 0.2 + 0.05)); // 5-25% Conversion

        return {
            ...ad,
            status: i === 0 ? "approved" : i === 3 ? "rejected" : "pending",
            submittedAt: new Date().toLocaleDateString(), // Use stable date or current date on client
            impressions,
            clicks,
            ctr: parseFloat(((clicks / impressions) * 100).toFixed(2)),
            conversions,
            engagementScore: Math.floor(Math.random() * 100), // 0-100 score
            budget: Math.floor(Math.random() * 5000) + 500,
        };
    });
};

export default function AdModerationPage() {
    const [ads, setAds] = useState<AdWithStatus[]>([]);
    const [selectedAd, setSelectedAd] = useState<AdWithStatus | null>(null);
    const [filter, setFilter] = useState<AdStatus | "all">("all");
    const [search, setSearch] = useState("");

    useEffect(() => {
        setAds(generateMockData());
    }, []);

    const filteredAds = ads.filter(ad => {
        const matchesFilter = filter === "all" || ad.status === filter;
        const matchesSearch = ad.brandName.toLowerCase().includes(search.toLowerCase()) ||
            ad.title.toLowerCase().includes(search.toLowerCase());
        return matchesFilter && matchesSearch;
    });

    const handleApprove = (id: string) => {
        setAds(ads.map(ad => ad.id === id ? { ...ad, status: "approved" as AdStatus } : ad));
        setSelectedAd(null);
    };

    const handleReject = (id: string) => {
        setAds(ads.map(ad => ad.id === id ? { ...ad, status: "rejected" as AdStatus } : ad));
        setSelectedAd(null);
    };

    const getStatusBadge = (status: AdStatus) => {
        switch (status) {
            case "approved":
                return <Badge className="bg-green-500/10 text-green-500 border-green-500/20">Active</Badge>;
            case "rejected":
                return <Badge className="bg-destructive/10 text-destructive border-destructive/20">Rejected</Badge>;
            case "pending":
                return <Badge className="bg-yellow-500/10 text-yellow-500 border-yellow-500/20">Needs Review</Badge>;
        }
    };

    return (
        <div className="p-8 space-y-8 animate-in fade-in duration-700 pb-20">
            <header className="flex flex-col md:flex-row md:items-center justify-between gap-4">
                <div>
                    <h1 className="text-3xl font-black text-foreground tracking-tight flex items-center gap-3">
                        <Megaphone className="w-8 h-8 text-primary" />
                        Ad Moderation
                    </h1>
                    <p className="text-muted-foreground">Review, approve, and manage marketplace ad campaigns.</p>
                </div>
                <div className="flex items-center gap-3">
                    <div className="flex items-center gap-2 bg-card border border-border rounded-lg p-1">
                        <Button
                            variant="ghost"
                            size="sm"
                            className={cn(filter === "all" && "bg-muted text-foreground")}
                            onClick={() => setFilter("all")}
                        >
                            All
                        </Button>
                        <Button
                            variant="ghost"
                            size="sm"
                            className={cn(filter === "pending" && "bg-yellow-500/10 text-yellow-600")}
                            onClick={() => setFilter("pending")}
                        >
                            Pending
                        </Button>
                        <Button
                            variant="ghost"
                            size="sm"
                            className={cn(filter === "approved" && "bg-green-500/10 text-green-600")}
                            onClick={() => setFilter("approved")}
                        >
                            Active
                        </Button>
                        <Button
                            variant="ghost"
                            size="sm"
                            className={cn(filter === "rejected" && "bg-destructive/10 text-destructive")}
                            onClick={() => setFilter("rejected")}
                        >
                            Rejected
                        </Button>
                    </div>
                </div>
            </header>

            {/* Stats Overview */}
            <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
                <div className="bg-card border border-border p-4 rounded-xl flex items-center justify-between">
                    <div>
                        <div className="text-xs font-bold text-muted-foreground uppercase">Pending Review</div>
                        <div className="text-2xl font-black text-foreground">{ads.filter(a => a.status === 'pending').length}</div>
                    </div>
                    <AlertCircle className="w-8 h-8 text-yellow-500 opacity-20" />
                </div>
                <div className="bg-card border border-border p-4 rounded-xl flex items-center justify-between">
                    <div>
                        <div className="text-xs font-bold text-muted-foreground uppercase">Active Campaigns</div>
                        <div className="text-2xl font-black text-foreground">{ads.filter(a => a.status === 'approved').length}</div>
                    </div>
                    <CheckCircle className="w-8 h-8 text-green-500 opacity-20" />
                </div>
                <div className="bg-card border border-border p-4 rounded-xl flex items-center justify-between">
                    <div>
                        <div className="text-xs font-bold text-muted-foreground uppercase">Rejected</div>
                        <div className="text-2xl font-black text-foreground">{ads.filter(a => a.status === 'rejected').length}</div>
                    </div>
                    <XCircle className="w-8 h-8 text-destructive opacity-20" />
                </div>
                <div className="bg-card border border-border p-4 rounded-xl flex items-center justify-between">
                    <div>
                        <div className="text-xs font-bold text-muted-foreground uppercase">Total Revenue</div>
                        <div className="text-2xl font-black text-foreground">$12.4k</div>
                    </div>
                    <div className="w-8 h-8 rounded-full bg-primary/20 flex items-center justify-center text-primary font-bold text-xs">$</div>
                </div>
            </div>

            {/* Main Content Area */}
            <div className="bg-card border border-border rounded-2xl overflow-hidden shadow-sm">
                <div className="p-4 border-b border-border flex items-center gap-4">
                    <div className="relative flex-1 max-w-sm">
                        <Filter className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
                        <Input
                            placeholder="Search campaigns..."
                            className="pl-9 bg-muted/50 border-transparent focus:bg-background focus:border-primary"
                            value={search}
                            onChange={(e) => setSearch(e.target.value)}
                        />
                    </div>
                </div>

                <Table>
                    <TableHeader>
                        <TableRow className="hover:bg-transparent border-border">
                            <TableHead className="w-[300px]">Campaign</TableHead>
                            <TableHead>Brand</TableHead>
                            <TableHead>Type</TableHead>
                            <TableHead>Budget</TableHead>
                            <TableHead>Submitted</TableHead>
                            <TableHead>Status</TableHead>
                            <TableHead className="text-right">Actions</TableHead>
                        </TableRow>
                    </TableHeader>
                    <TableBody>
                        {filteredAds.map((ad) => (
                            <TableRow key={ad.id} className="border-border hover:bg-muted/50 transition-colors">
                                <TableCell className="font-medium">
                                    <div className="flex items-center gap-3">
                                        <div className="w-10 h-10 rounded-lg bg-muted flex-shrink-0 overflow-hidden">
                                            <img src={ad.image} alt={ad.title} className="w-full h-full object-cover" />
                                        </div>
                                        <div>
                                            <div className="text-foreground font-bold line-clamp-1">{ad.title}</div>
                                            <div className="text-xs text-muted-foreground line-clamp-1">{ad.description}</div>
                                        </div>
                                    </div>
                                </TableCell>
                                <TableCell>
                                    <div className="flex items-center gap-2">
                                        <img src={ad.brandLogo} alt={ad.brandName} className="w-5 h-5 rounded-full object-cover" />
                                        <span className="text-sm font-medium">{ad.brandName}</span>
                                    </div>
                                </TableCell>
                                <TableCell>
                                    <Badge variant="outline" className="capitalize bg-muted/50 text-muted-foreground border-border">{ad.type.replace('_', ' ')}</Badge>
                                </TableCell>
                                <TableCell>
                                    <div className="font-mono text-sm">${ad.budget.toLocaleString()}</div>
                                </TableCell>
                                <TableCell className="text-muted-foreground text-sm">
                                    {ad.submittedAt}
                                </TableCell>
                                <TableCell>
                                    {getStatusBadge(ad.status)}
                                </TableCell>
                                <TableCell className="text-right">
                                    <div className="flex justify-end gap-2">
                                        <Dialog>
                                            <DialogTrigger asChild>
                                                <Button variant="outline" size="sm" className="h-8 border-border hover:bg-primary/10 hover:text-primary hover:border-primary/50" onClick={() => setSelectedAd(ad)}>
                                                    <Eye className="w-3.5 h-3.5 mr-1" /> Review
                                                </Button>
                                            </DialogTrigger>
                                            <DialogContent className="max-w-3xl bg-card border-border p-0 overflow-hidden">
                                                <div className="grid grid-cols-1 md:grid-cols-2 h-[600px]">
                                                    {/* Preview Side */}
                                                    <div className="bg-muted/30 p-8 flex items-center justify-center border-r border-border overflow-y-auto">
                                                        <div className="w-full max-w-sm space-y-4">
                                                            <div className="text-xs font-bold text-muted-foreground uppercase text-center mb-4 tracking-widest">Live Preview</div>
                                                            <div className="pointer-events-none select-none">
                                                                <MarketplaceAdUnit ad={ad} />
                                                            </div>
                                                        </div>
                                                    </div>

                                                    {/* Details Side */}
                                                    <div className="p-6 flex flex-col h-full bg-card overflow-hidden">
                                                        <DialogHeader>
                                                            <DialogTitle className="text-2xl font-black flex items-center gap-2">
                                                                Review Campaign
                                                                {getStatusBadge(ad.status)}
                                                            </DialogTitle>
                                                            <DialogDescription>
                                                                Submitted on {ad.submittedAt} by <span className="text-foreground font-medium">{ad.brandName}</span>
                                                            </DialogDescription>
                                                        </DialogHeader>

                                                        <div className="flex-1 py-6 space-y-6 overflow-y-auto pr-2">

                                                            {/* Performance Analytics Section */}
                                                            <div className="space-y-4">
                                                                <h4 className="text-xs font-bold text-muted-foreground uppercase tracking-wider flex items-center gap-2">
                                                                    <div className="w-2 h-2 rounded-full bg-primary animate-pulse" />
                                                                    Live Performance Data
                                                                </h4>
                                                                <div className="grid grid-cols-2 gap-4">
                                                                    <div className="bg-muted/30 p-3 rounded-lg border border-border">
                                                                        <div className="text-xs text-muted-foreground">Ad Views (Impressions)</div>
                                                                        <div className="text-xl font-black text-foreground">{(ad.impressions || 0).toLocaleString()}</div>
                                                                    </div>
                                                                    <div className="bg-muted/30 p-3 rounded-lg border border-border">
                                                                        <div className="text-xs text-muted-foreground">Clicks (Tap-Through)</div>
                                                                        <div className="text-xl font-black text-foreground">{(ad.clicks || 0).toLocaleString()}</div>
                                                                    </div>
                                                                    <div className="bg-muted/30 p-3 rounded-lg border border-border">
                                                                        <div className="text-xs text-muted-foreground">Interest Score</div>
                                                                        <div className="text-xl font-black text-foreground flex items-center gap-2">
                                                                            {ad.engagementScore || 0}/100
                                                                            <div className="h-1.5 w-16 bg-muted rounded-full overflow-hidden">
                                                                                <div className="h-full bg-indigo-500 rounded-full" style={{ width: `${ad.engagementScore || 0}%` }} />
                                                                            </div>
                                                                        </div>
                                                                    </div>
                                                                    <div className="bg-muted/30 p-3 rounded-lg border border-border">
                                                                        <div className="text-xs text-muted-foreground">Go to Shop</div>
                                                                        <div className="text-xl font-black text-foreground">{(ad.conversions || 0).toLocaleString()}</div>
                                                                    </div>
                                                                </div>
                                                                <div className="flex items-center gap-4 text-xs font-medium text-muted-foreground bg-muted/20 p-2 rounded border border-border">
                                                                    <div className="flex items-center gap-1">
                                                                        <span className="text-foreground font-bold">{ad.ctr || 0}%</span> CTR
                                                                    </div>
                                                                    <div className="w-px h-3 bg-border" />
                                                                    <div className="flex items-center gap-1">
                                                                        <span className="text-foreground font-bold">${(ad.budget / (ad.clicks || 1)).toFixed(2)}</span> CPC
                                                                    </div>
                                                                </div>
                                                            </div>

                                                            <div className="space-y-4">
                                                                <h4 className="text-sm font-bold border-b border-border pb-2">Campaign Details</h4>
                                                                <div className="grid grid-cols-2 gap-4 text-sm">
                                                                    <div>
                                                                        <div className="text-muted-foreground">Type</div>
                                                                        <div className="font-medium capitalize">{ad.type.replace('_', ' ')}</div>
                                                                    </div>
                                                                    <div>
                                                                        <div className="text-muted-foreground">Budget</div>
                                                                        <div className="font-medium">${ad.budget.toLocaleString()}</div>
                                                                    </div>
                                                                    <div>
                                                                        <div className="text-muted-foreground">Targeting</div>
                                                                        <div className="flex flex-wrap gap-1 mt-1">
                                                                            {ad.tags?.map(tag => (
                                                                                <Badge key={tag} variant="secondary" className="text-[10px] h-5">{tag}</Badge>
                                                                            ))}
                                                                        </div>
                                                                    </div>
                                                                    <div>
                                                                        <div className="text-muted-foreground">Destination</div>
                                                                        <div className="font-medium text-primary break-all">{ad.ctaLink}</div>
                                                                    </div>
                                                                </div>
                                                            </div>

                                                            <div className="space-y-2">
                                                                <h4 className="text-sm font-bold border-b border-border pb-2">Risk Analysis</h4>
                                                                <div className="bg-green-500/10 border border-green-500/20 rounded-lg p-3 text-sm flex gap-3 text-green-600">
                                                                    <CheckCircle className="w-5 h-5 shrink-0" />
                                                                    <div>
                                                                        <div className="font-bold">Content Safe</div>
                                                                        <div className="text-xs opacity-80">AI scan found no prohibited content or restricted keywords.</div>
                                                                    </div>
                                                                </div>
                                                            </div>
                                                        </div>

                                                        <DialogFooter className="gap-2 pt-4 border-t border-border mt-auto">
                                                            <Button variant="outline" className="flex-1 border-muted-foreground/20 text-muted-foreground hover:bg-muted" onClick={() => setSelectedAd(null)}>
                                                                Cancel
                                                            </Button>
                                                            <Button
                                                                variant="destructive"
                                                                className="flex-1"
                                                                onClick={() => handleReject(ad.id)}
                                                                disabled={ad.status === 'rejected'}
                                                            >
                                                                <XCircle className="w-4 h-4 mr-2" />
                                                                Reject
                                                            </Button>
                                                            <Button
                                                                className="flex-1 bg-green-600 hover:bg-green-700 text-white"
                                                                onClick={() => handleApprove(ad.id)}
                                                                disabled={ad.status === 'approved'}
                                                            >
                                                                <CheckCircle className="w-4 h-4 mr-2" />
                                                                Approve
                                                            </Button>
                                                        </DialogFooter>
                                                    </div>
                                                </div>
                                            </DialogContent>
                                        </Dialog>

                                        <Button variant="ghost" size="icon" className="h-8 w-8 text-muted-foreground hover:text-foreground">
                                            <MoreHorizontal className="w-4 h-4" />
                                        </Button>
                                    </div>
                                </TableCell>
                            </TableRow>
                        ))}
                    </TableBody>
                </Table>
            </div>
        </div>
    );
}
