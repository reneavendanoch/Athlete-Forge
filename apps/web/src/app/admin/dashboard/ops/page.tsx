"use client";

import { useState, useEffect } from "react";
import {
    Briefcase,
    CheckCircle,
    XCircle,
    Filter,
    Store,
    Calendar,
    BadgeCheck,
    AlertTriangle,
    ChevronRight,
    Search
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { ScrollArea } from "@/components/ui/scroll-area";
import {
    getOpsQueue,
    reviewOpsItem,
    OpsItem
} from "@/app/actions/admin-ops";
import { cn } from "@/lib/utils";

export default function OperationsPage() {
    const [activeTab, setActiveTab] = useState<'verification' | 'marketplace' | 'event'>('verification');
    const [queue, setQueue] = useState<OpsItem[]>([]);
    const [selectedId, setSelectedId] = useState<string | null>(null);
    const [isLoading, setIsLoading] = useState(true);
    const [isProcessing, setIsProcessing] = useState(false);

    const loadQueue = async () => {
        setIsLoading(true);
        const data = await getOpsQueue(activeTab);
        setQueue(data);
        if (data.length > 0 && !selectedId) {
            setSelectedId(data[0].id);
        }
        setIsLoading(false);
    };

    useEffect(() => {
        loadQueue();
        setSelectedId(null);
    }, [activeTab]);

    const selectedItem = queue.find(item => item.id === selectedId);

    const handleAction = async (action: 'approve' | 'reject') => {
        if (!selectedItem) return;
        setIsProcessing(true);

        await reviewOpsItem(selectedItem.id, action);

        // Optimistic UI Update
        setQueue(prev => prev.filter(i => i.id !== selectedItem.id));
        setSelectedId(null);
        setIsProcessing(false);
    };

    return (
        <div className="p-8 h-screen flex flex-col animate-in fade-in duration-700 pb-4 overflow-hidden">
            <header className="flex-none mb-6">
                <div className="flex items-center justify-between gap-4">
                    <div>
                        <h1 className="text-3xl font-black text-foreground tracking-tight flex items-center gap-3">
                            <Briefcase className="w-8 h-8 text-primary" />
                            Operations Center
                        </h1>
                        <p className="text-muted-foreground">Content moderation and verification queues.</p>
                    </div>
                </div>

                {/* Tabs */}
                <div className="flex gap-2 mt-6 border-b border-border pb-1">
                    <TabButton
                        active={activeTab === 'verification'}
                        icon={BadgeCheck}
                        label="Verifications"
                        onClick={() => setActiveTab('verification')}
                    />
                    <TabButton
                        active={activeTab === 'marketplace'}
                        icon={Store}
                        label="Marketplace"
                        onClick={() => setActiveTab('marketplace')}
                    />
                    <TabButton
                        active={activeTab === 'event'}
                        icon={Calendar}
                        label="Events"
                        onClick={() => setActiveTab('event')}
                    />
                </div>
            </header>

            {/* Master-Detail Layout */}
            <div className="flex-1 grid grid-cols-12 gap-6 min-h-0">

                {/* Left: Queue List */}
                <div className="col-span-4 bg-card border border-border rounded-xl flex flex-col overflow-hidden">
                    <div className="p-3 border-b border-border bg-muted/20 flex justify-between items-center">
                        <span className="text-xs font-bold text-muted-foreground uppercase tracking-widest pl-1">Pending Queue</span>
                        <Badge variant="outline" className="bg-background">{queue.length}</Badge>
                    </div>

                    <ScrollArea className="flex-1">
                        {isLoading ? (
                            <div className="p-8 text-center text-sm text-muted-foreground">Loading queue...</div>
                        ) : queue.length === 0 ? (
                            <div className="p-8 text-center flex flex-col items-center gap-3 opacity-50">
                                <CheckCircle className="w-10 h-10 text-green-500" />
                                <div>
                                    <div className="font-bold">All Caught Up!</div>
                                    <div className="text-xs">No pending items in this queue.</div>
                                </div>
                            </div>
                        ) : (
                            <div className="divide-y divide-border/50">
                                {queue.map((item) => (
                                    <button
                                        key={item.id}
                                        onClick={() => setSelectedId(item.id)}
                                        className={cn(
                                            "w-full text-left p-4 hover:bg-muted/50 transition-colors flex gap-3 relative",
                                            selectedId === item.id && "bg-primary/5 hover:bg-primary/10 after:absolute after:left-0 after:top-0 after:bottom-0 after:w-1 after:bg-primary"
                                        )}
                                    >
                                        <div className="flex-1 min-w-0">
                                            <div className="flex items-center justify-between mb-1">
                                                <span className="font-bold text-sm truncate pr-2">{item.title}</span>
                                                <span className="text-[10px] text-muted-foreground whitespace-nowrap">{item.submittedAt}</span>
                                            </div>
                                            <div className="text-xs text-muted-foreground truncate">{item.description}</div>

                                            {item.riskScore > 50 && (
                                                <div className="mt-2 inline-flex items-center gap-1 px-1.5 py-0.5 rounded bg-red-500/10 text-red-600 text-[10px] font-bold">
                                                    <AlertTriangle className="w-3 h-3" /> High Risk
                                                </div>
                                            )}
                                        </div>
                                    </button>
                                ))}
                            </div>
                        )}
                    </ScrollArea>
                </div>

                {/* Right: Review Panel */}
                <div className="col-span-8 bg-card border border-border rounded-xl flex flex-col overflow-hidden relative">
                    {selectedItem ? (
                        <>
                            {/* Content Preview */}
                            <ScrollArea className="flex-1">
                                <div className="p-8 space-y-8">
                                    <div className="flex items-start gap-6">
                                        {selectedItem.image && (
                                            <div className="w-32 h-32 bg-muted rounded-lg overflow-hidden shrink-0 border border-border">
                                                <img src={selectedItem.image} alt="Preview" className="w-full h-full object-cover" />
                                            </div>
                                        )}
                                        <div>
                                            <div className="inline-flex items-center gap-2 mb-2">
                                                <Badge className="capitalize">{selectedItem.type}</Badge>
                                                {selectedItem.riskScore > 50 && <Badge variant="destructive">Risk Score: {selectedItem.riskScore}</Badge>}
                                            </div>
                                            <h2 className="text-2xl font-black">{selectedItem.title}</h2>
                                            <p className="text-lg text-muted-foreground font-medium">{selectedItem.subtitle}</p>
                                        </div>
                                    </div>

                                    <div className="space-y-4 max-w-2xl bg-muted/20 p-6 rounded-xl border border-border/50">
                                        <h3 className="text-sm font-bold uppercase text-muted-foreground">Description</h3>
                                        <p className="text-sm leading-relaxed">{selectedItem.description}</p>

                                        {selectedItem.metadata && (
                                            <div className="pt-4 border-t border-border/50 grid grid-cols-2 gap-4">
                                                {Object.entries(selectedItem.metadata).map(([key, value]) => (
                                                    <div key={key}>
                                                        <div className="text-xs uppercase text-muted-foreground mb-0.5">{key}</div>
                                                        <div className="font-mono text-sm">{value}</div>
                                                    </div>
                                                ))}
                                            </div>
                                        )}
                                    </div>
                                </div>
                            </ScrollArea>

                            {/* Action Bar */}
                            <div className="p-4 bg-background border-t border-border flex justify-end gap-3 sticky bottom-0">
                                <Button
                                    variant="outline"
                                    size="lg"
                                    className="border-red-200 text-red-600 hover:bg-red-50 hover:text-red-700"
                                    onClick={() => handleAction('reject')}
                                    disabled={isProcessing}
                                >
                                    <XCircle className="w-5 h-5 mr-2" />
                                    Reject
                                </Button>
                                <Button
                                    size="lg"
                                    className="bg-green-600 hover:bg-green-700 text-white w-40"
                                    onClick={() => handleAction('approve')}
                                    disabled={isProcessing}
                                >
                                    {isProcessing ? "Processing..." : (
                                        <>
                                            <CheckCircle className="w-5 h-5 mr-2" />
                                            Approve
                                        </>
                                    )}
                                </Button>
                            </div>
                        </>
                    ) : (
                        <div className="flex-1 flex flex-col items-center justify-center text-muted-foreground opacity-50 p-12 text-center">
                            <Search className="w-16 h-16 mb-4 stroke-1" />
                            <h3 className="text-xl font-bold text-foreground">No Item Selected</h3>
                            <p>Select an item from the queue to review details.</p>
                        </div>
                    )}
                </div>
            </div>
        </div>
    );
}

function TabButton({ active, icon: Icon, label, onClick }: { active: boolean, icon: any, label: string, onClick: () => void }) {
    return (
        <button
            onClick={onClick}
            className={cn(
                "flex items-center gap-2 px-4 py-2 text-sm font-bold rounded-t-lg transition-colors border-b-2",
                active
                    ? "border-primary text-primary bg-primary/5"
                    : "border-transparent text-muted-foreground hover:text-foreground hover:bg-muted/30"
            )}
        >
            <Icon className="w-4 h-4" />
            {label}
        </button>
    );
}
