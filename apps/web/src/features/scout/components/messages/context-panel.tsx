"use client";

import { cn } from "@/lib/utils";
import { Activity, DollarSign, TrendingUp, ShieldCheck, FileText, Trophy, MessageCircle, HeartPulse, RefreshCw, HandCoins } from "lucide-react";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";

import { Dialog, DialogContent, DialogDescription, DialogFooter, DialogHeader, DialogTitle } from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { useState, useEffect } from "react";
import { jsPDF } from "jspdf";
import { TradeManagementModal } from "@/features/scout/components/portfolio/trade-management-modal";
import type { PortfolioPosition } from "@/app/actions/scout-portfolio";

interface ContextPanelProps {
    targetId: string | null;
}

interface FeedEvent {
    id: number;
    type: 'match' | 'financial' | 'social' | 'medical' | 'contract';
    text: string;
    timestamp: Date;
    highlight?: boolean;
}

// Mock verification of representation access
const HAS_REPRESENTATION_ACCESS = true;

export function ContextPanel({ targetId }: ContextPanelProps) {
    const [previewOpen, setPreviewOpen] = useState(false);
    const [previewData, setPreviewData] = useState<{
        title: string;
        content: string;
        filename: string;
        meta: {
            expires: string;
            start: string;
            scope: string[];
        }
    } | null>(null);

    const [isTradeModalOpen, setIsTradeModalOpen] = useState(false);
    const [tradePosition, setTradePosition] = useState<PortfolioPosition | null>(null);

    // Initial mock history
    const [feed, setFeed] = useState<FeedEvent[]>([
        { id: 1, type: 'match', text: 'Won vs. K. Williams (6-4, 6-2)', timestamp: new Date(Date.now() - 1000 * 60 * 60 * 2) }, // 2 hours ago
        { id: 2, type: 'social', text: 'Posted on Instagram: "Ready for the finals! 🎾"', timestamp: new Date(Date.now() - 1000 * 60 * 60 * 5) },
        { id: 3, type: 'financial', text: 'Market Value increased by +1.2%', timestamp: new Date(Date.now() - 1000 * 60 * 60 * 24) },
        { id: 4, type: 'medical', text: 'Physio Check: All clear', timestamp: new Date(Date.now() - 1000 * 60 * 60 * 26) },
    ]);

    // Simulate Live Feed
    useEffect(() => {
        const checkInterval = setInterval(() => {
            // Randomly decide to add an event (20% chance every 3 seconds to make it feel "active" for demo)
            if (Math.random() > 0.7) {
                const eventTypes: FeedEvent['type'][] = ['social', 'financial', 'match', 'medical'];
                const type = eventTypes[Math.floor(Math.random() * eventTypes.length)];
                let text = "";

                switch (type) {
                    case 'match':
                        text = `Match Stat: Ace count updated to ${Math.floor(Math.random() * 20)}`;
                        break;
                    case 'financial':
                        text = `Micro-bet volume spiking on Polymarket`;
                        break;
                    case 'social':
                        text = `Fan engagement metric +${Math.floor(Math.random() * 5)}% in last hour`;
                        break;
                    case 'medical':
                        text = `Recovery Heart Rate: ${60 + Math.floor(Math.random() * 20)} bpm (wearable sync)`;
                        break;
                    case 'contract': // Less frequent
                        text = "Contract clause performance trigger met";
                        break;
                }

                const newEvent: FeedEvent = {
                    id: Date.now(),
                    type,
                    text,
                    timestamp: new Date(),
                    highlight: true
                };

                setFeed(prev => [newEvent, ...prev].slice(0, 50)); // Keep last 50
            }
        }, 5000);

        return () => clearInterval(checkInterval);
    }, []);

    // Mock data based on selection - in real app would fetch based on ID
    if (!targetId) return null;

    const mockData = {
        name: "Sarah Jenkins",
        role: "Tennis Pro • Elite Plan",
        image: "https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=100&h=100&fit=crop",
        metrics: {
            marketValue: "$16.5M",
            sentiment: "High",
            contractStatus: "Active (2y)"
        },
    };

    const handleAction = (type: 'contract' | 'offer' | 'verify') => {
        let content = "";
        let filename = "";
        let title = "";
        let meta = { expires: "-", start: "-", scope: [] as string[] };

        const today = new Date();
        const nextWeek = new Date(today); nextWeek.setDate(today.getDate() + 7);
        const nextYear = new Date(today); nextYear.setFullYear(today.getFullYear() + 2);

        switch (type) {
            case 'contract':
                title = "Contract Agreement Draft";
                content = `CONTRACT AGREEMENT\n\nDate: ${today.toLocaleDateString()}\nAthlete: ${mockData.name}\nClub / Entity: SCOUT PRO SERVICES\n\n1.TERMS\nThe athlete agrees to the terms set forth...\n\n[Full contract details would appear here]`;
                filename = `${mockData.name.replace(" ", "_")}_Contract_Draft.pdf`;
                meta = {
                    start: today.toLocaleDateString(),
                    expires: nextYear.toLocaleDateString(),
                    scope: ["Exclusive Representation", "Global Image Rights", "Performance Bonuses (Grade A)"]
                };
                break;
            case 'offer':
                title = "Official Offer Letter";
                content = `OFFICIAL OFFER LETTER\n\nTo: ${mockData.name}\n\nWe are pleased to offer you a position / partnership with the following terms:\n\n - Position: ${mockData.role}\n - Proposed Market Value: ${mockData.metrics.marketValue}\n\nPlease review and sign below.\n\n__________________________\nSignature`;
                filename = `Offer_Letter_${mockData.name.replace(" ", "_")}.pdf`;
                meta = {
                    start: "Upon Signature",
                    expires: nextWeek.toLocaleDateString(),
                    scope: ["Season 2026-2027", "Primary Roster Spot", "Comprehensive Medical Insurance"]
                };
                break;
            case 'verify':
                title = "Verification Report";
                content = `VERIFICATION REPORT\n\nSubject: ${mockData.name}\nStatus: VERIFIED\n\nBackground Check: CLEARED\nFinancial Audit: PASSED\nBiometric Data: AUTHENTICATED\n\nMetric Grade: A+`;
                filename = `Verification_Report_${mockData.name.replace(" ", "_")}.pdf`;
                meta = {
                    start: today.toLocaleDateString(),
                    expires: "Valid for 6 Months",
                    scope: ["Criminal Record Check", "Financial Solvency Audit", "Anti-Doping History Review"]
                };
                break;
        }

        setPreviewData({ title, content, filename, meta });
        setPreviewOpen(true);
    };

    const confirmDownload = () => {
        if (!previewData) return;

        const doc = new jsPDF();

        // Header
        doc.setFontSize(20);
        doc.setTextColor(40, 40, 40);
        doc.text(previewData.title.toUpperCase(), 20, 20);

        doc.setFontSize(10);
        doc.setTextColor(100, 100, 100);
        doc.text(`Generated by Scout Pro Terminal | ${new Date().toLocaleDateString()}`, 20, 30);

        // Metadata Box
        doc.setDrawColor(200, 200, 200);
        doc.setFillColor(245, 245, 245);
        doc.rect(20, 40, 170, 30, 'FD');

        doc.setFontSize(9);
        doc.setTextColor(80, 80, 80);
        doc.text("EFFECTIVE DATE", 25, 50);
        doc.text("EXPIRATION", 100, 50);

        doc.setFontSize(11);
        doc.setTextColor(0, 0, 0);
        doc.text(previewData.meta.start || "-", 25, 56);
        doc.text(previewData.meta.expires || "-", 100, 56);

        // Scope
        doc.setFontSize(9);
        doc.setTextColor(80, 80, 80);
        doc.text("SCOPE OF ACTION:", 25, 65);
        doc.text(previewData.meta.scope.join(", "), 55, 65);

        // Main Content
        doc.setFontSize(12);
        doc.setTextColor(0, 0, 0);
        const splitText = doc.splitTextToSize(previewData.content, 170);
        doc.text(splitText, 20, 90);

        // Footer
        doc.setFontSize(8);
        doc.setTextColor(150, 150, 150);
        doc.text("CONFIDENTIAL - FOR INTERNAL USE ONLY", 20, 280);

        doc.save(previewData.filename);
        setPreviewOpen(false);
    };

    const handleQuickTrade = () => {
        if (!HAS_REPRESENTATION_ACCESS) return;

        // Transform simplified mock data to full PortfolioPosition for the modal
        const position: PortfolioPosition = {
            id: targetId,
            athleteName: mockData.name,
            athleteImage: mockData.image,
            username: mockData.name.toLowerCase().replace(/\s+/g, ""),
            profileUrl: `/athlete/${targetId}`,
            subscriptionPlan: 'Elite',
            sport: "Tennis",
            salary: 1200000,
            otherIncome: 450000,
            tradedMarketValue: 165000000,
            positionValue: 185000,
            pnl: 28750,
            pnlPercent: 18.4,
            marketCap: 200000000,
            outcome: "Active"
        };

        setTradePosition(position);
        setIsTradeModalOpen(true);
    };

    const getIconForType = (type: FeedEvent['type']) => {
        switch (type) {
            case 'match': return <Trophy className="w-3 h-3 text-amber-400" />;
            case 'financial': return <TrendingUp className="w-3 h-3 text-emerald-400" />;
            case 'social': return <MessageCircle className="w-3 h-3 text-blue-400" />;
            case 'medical': return <HeartPulse className="w-3 h-3 text-rose-400" />;
            case 'contract': return <FileText className="w-3 h-3 text-slate-300" />;
            default: return <Activity className="w-3 h-3 text-slate-400" />;
        }
    };

    const formatTime = (date: Date) => {
        const now = new Date();
        const diffInSeconds = Math.floor((now.getTime() - date.getTime()) / 1000);

        if (diffInSeconds < 60) return 'Just now';
        if (diffInSeconds < 3600) return `${Math.floor(diffInSeconds / 60)}m ago`;
        if (diffInSeconds < 86400) return `${Math.floor(diffInSeconds / 3600)}h ago`;
        return `${Math.floor(diffInSeconds / 86400)}d ago`;
    };

    return (
        <div className="w-80 border-l border-slate-800 bg-slate-900/50 flex flex-col h-full overflow-hidden">

            {/* Profile Header */}
            <div className="p-6 flex flex-col items-center border-b border-slate-800 text-center relative overflow-hidden">
                <div className="absolute inset-0 bg-gradient-to-b from-cyan-500/5 to-transparent pointer-events-none" />
                <Avatar className="h-20 w-20 border-2 border-slate-700 shadow-xl mb-4">
                    <AvatarImage src={mockData.image} />
                    <AvatarFallback>{mockData.name.substring(0, 2)}</AvatarFallback>
                </Avatar>
                <h3 className="text-lg font-bold text-white">{mockData.name}</h3>
                <p className="text-xs text-emerald-400 font-mono uppercase tracking-wide mt-1">{mockData.role}</p>
            </div>

            {/* Quick Stats */}
            <div className="p-4 grid grid-cols-2 gap-3 border-b border-slate-800">
                <div className="bg-slate-950 p-3 rounded-lg border border-slate-800">
                    <div className="text-[10px] text-slate-500 uppercase font-bold mb-1 flex items-center gap-1">
                        <TrendingUp className="w-3 h-3" /> Value
                    </div>
                    <div className="text-white font-mono font-bold">{mockData.metrics.marketValue}</div>
                </div>
                <div className="bg-slate-950 p-3 rounded-lg border border-slate-800">
                    <div className="text-[10px] text-slate-500 uppercase font-bold mb-1 flex items-center gap-1">
                        <Activity className="w-3 h-3" /> Sentiment
                    </div>
                    <div className="text-emerald-400 font-bold">{mockData.metrics.sentiment}</div>
                </div>
            </div>

            {/* Actions */}
            <div className="p-4 border-b border-slate-800 space-y-2">
                <h4 className="text-xs font-bold text-slate-500 uppercase tracking-widest mb-3">Scout Actions</h4>

                {/* QUICK TRADE MODULE */}
                {HAS_REPRESENTATION_ACCESS && (
                    <button
                        onClick={handleQuickTrade}
                        className="w-full flex items-center gap-3 px-3 py-2 bg-indigo-600/10 hover:bg-indigo-600/20 text-indigo-400 text-xs font-bold rounded-lg transition-colors border border-indigo-500/20 hover:border-indigo-500/50 mb-2 group"
                    >
                        <div className="bg-indigo-500/20 p-1.5 rounded text-indigo-400 group-hover:bg-indigo-500 group-hover:text-white transition-colors">
                            <HandCoins className="w-4 h-4" />
                        </div>
                        Quick Trade / Invest
                        <span className="ml-auto text-[10px] bg-indigo-500/10 border border-indigo-500/20 px-1.5 py-0.5 rounded text-indigo-300">
                            LIVE
                        </span>
                    </button>
                )}

                <button
                    onClick={() => handleAction('contract')}
                    className="w-full flex items-center gap-3 px-3 py-2 bg-slate-800 hover:bg-slate-700 text-slate-200 text-xs font-bold rounded-lg transition-colors border border-transparent hover:border-slate-600"
                >
                    <div className="bg-blue-500/10 p-1.5 rounded text-blue-400">
                        <FileText className="w-4 h-4" />
                    </div>
                    View Contract PDF
                </button>

                <button
                    onClick={() => handleAction('offer')}
                    className="w-full flex items-center gap-3 px-3 py-2 bg-slate-800 hover:bg-slate-700 text-slate-200 text-xs font-bold rounded-lg transition-colors border border-transparent hover:border-slate-600"
                >
                    <div className="bg-emerald-500/10 p-1.5 rounded text-emerald-400">
                        <DollarSign className="w-4 h-4" />
                    </div>
                    Draft New Offer
                </button>

                <button
                    onClick={() => handleAction('verify')}
                    className="w-full flex items-center gap-3 px-3 py-2 bg-slate-800 hover:bg-slate-700 text-slate-200 text-xs font-bold rounded-lg transition-colors border border-transparent hover:border-slate-600"
                >
                    <div className="bg-purple-500/10 p-1.5 rounded text-purple-400">
                        <ShieldCheck className="w-4 h-4" />
                    </div>
                    Verify Credentials
                </button>
            </div>

            {/* Live Feed */}
            <div className="p-4 flex-1 overflow-y-auto">
                <div className="flex items-center justify-between mb-3">
                    <h4 className="text-xs font-bold text-slate-500 uppercase tracking-widest flex items-center gap-2">
                        <div className="w-1.5 h-1.5 rounded-full bg-emerald-500 animate-pulse" />
                        Live Feed
                    </h4>
                    <RefreshCw className="w-3 h-3 text-slate-600 animate-spin-slow opacity-50" />
                </div>

                <div className="space-y-4">
                    {feed.map(event => (
                        <div key={event.id} className={cn(
                            "relative pl-4 border-l transition-all duration-500 ease-in-out",
                            event.highlight ? "border-emerald-500/50 bg-emerald-500/5 -mx-4 px-8 py-2" : "border-slate-800"
                        )}>
                            <div className={cn(
                                "absolute -left-[5px] top-1.5 w-2.5 h-2.5 rounded-full border flex items-center justify-center bg-slate-900",
                                event.type === 'match' && "border-amber-500",
                                event.type === 'financial' && "border-emerald-500",
                                event.type === 'social' && "border-blue-500",
                                event.type === 'medical' && "border-rose-500",
                                !['match', 'financial', 'social', 'medical'].includes(event.type) && "border-slate-600"
                            )} />

                            <div className="flex items-center gap-2 mb-1">
                                {getIconForType(event.type)}
                                <span className={cn(
                                    "text-[10px] font-bold uppercase",
                                    event.type === 'match' && "text-amber-400",
                                    event.type === 'financial' && "text-emerald-400",
                                    event.type === 'social' && "text-blue-400",
                                    event.type === 'medical' && "text-rose-400",
                                )}>{event.type}</span>
                                <span className="text-[10px] text-slate-600 font-mono ml-auto">{formatTime(event.timestamp)}</span>
                            </div>

                            <p className="text-xs text-slate-300 leading-tight">{event.text}</p>
                        </div>
                    ))}
                </div>
            </div>

            {/* Trade Modal */}
            <TradeManagementModal
                isOpen={isTradeModalOpen}
                onClose={() => setIsTradeModalOpen(false)}
                position={tradePosition}
            />

            {/* Preview Dialog */}
            <Dialog open={previewOpen} onOpenChange={setPreviewOpen}>
                <DialogContent className="bg-slate-900 border-slate-800 text-white sm:max-w-md">
                    <DialogHeader>
                        <DialogTitle>{previewData?.title}</DialogTitle>
                        <DialogDescription className="text-slate-400">
                            Review action details and document content.
                        </DialogDescription>
                    </DialogHeader>

                    {previewData && (
                        <div className="space-y-4">
                            {/* Metadata Box */}
                            <div className="grid grid-cols-2 gap-3 bg-slate-950 p-3 rounded-lg border border-slate-800">
                                <div>
                                    <span className="text-[10px] text-slate-500 uppercase font-bold block mb-0.5">Effective Date</span>
                                    <span className="text-sm font-mono text-white">{previewData.meta.start || "-"}</span>
                                </div>
                                <div>
                                    <span className="text-[10px] text-slate-500 uppercase font-bold block mb-0.5">Expiration</span>
                                    <span className="text-sm font-mono text-white">{previewData.meta.expires || "-"}</span>
                                </div>
                                <div className="col-span-2 mt-1">
                                    <span className="text-[10px] text-slate-500 uppercase font-bold block mb-1">Scope of Action</span>
                                    <div className="flex flex-wrap gap-1.5">
                                        {previewData.meta.scope.map((item, idx) => (
                                            <span key={idx} className="text-[10px] bg-slate-800 text-cyan-400 px-1.5 py-0.5 rounded border border-slate-700">
                                                {item}
                                            </span>
                                        ))}
                                    </div>
                                </div>
                            </div>

                            {/* Text Preview */}
                            <div className="bg-slate-950 p-4 rounded-lg border border-slate-800 font-mono text-xs text-slate-300 whitespace-pre-wrap max-h-[200px] overflow-y-auto">
                                {previewData.content}
                            </div>
                        </div>
                    )}

                    <DialogFooter className="flex gap-2 sm:justify-end mt-2">
                        <Button variant="ghost" onClick={() => setPreviewOpen(false)} className="text-slate-400 hover:text-white hover:bg-slate-800">
                            Cancel
                        </Button>
                        <Button onClick={confirmDownload} className="bg-cyan-500 text-black hover:bg-cyan-400">
                            Download Document
                        </Button>
                    </DialogFooter>
                </DialogContent>
            </Dialog>
        </div>
    );
}
