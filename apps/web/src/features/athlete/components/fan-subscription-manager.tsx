"use client";

import { Crown, Lock, Check, Edit3, DollarSign, Users, ShieldCheck, PlayCircle, ShoppingBag, Loader2, ArrowUpRight, Plus, Trash2, Save } from "lucide-react";
import { useState, useEffect } from "react";
import { useSearchParams } from "next/navigation";
import Link from "next/link";
import { cn } from "@/lib/utils";
import { FinanceWallet } from "@/features/athlete/components/finance-wallet";
import { ExternalRevenueManager } from "@/features/athlete/components/external-revenue-manager";
import { MerchManager } from "@/features/athlete/components/merch-manager";
import { ContractsModule } from "@/features/athlete/components/contracts-module";
import { getTiers, upsertTier, deleteTier, Tier } from "@/app/actions/revenue";
import { useToast } from "@/components/ui/use-toast";
import { Dialog, DialogContent, DialogFooter, DialogHeader, DialogTitle } from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { useGlobalContext } from "@/context/global-context";

interface FanSubscriptionManagerProps {
    initialMode?: 'athlete' | 'fan';
    hideControls?: boolean;
    athleteId: string;
}

export function FanSubscriptionManager({ initialMode = 'fan', hideControls = false, athleteId }: FanSubscriptionManagerProps) {
    const { toast } = useToast();
    const { convertAndFormat } = useGlobalContext(); // Added convertAndFormat
    const [isAthleteView, setIsAthleteView] = useState(initialMode === 'athlete');
    const [tiers, setTiers] = useState<Tier[]>([]);
    const [loading, setLoading] = useState(true);

    // Auth / Sub State
    const [showAuthModal, setShowAuthModal] = useState(false);
    const [paymentStatus, setPaymentStatus] = useState<'idle' | 'processing' | 'success'>('idle');
    const searchParams = useSearchParams();

    // Edit State
    const [isEditOpen, setIsEditOpen] = useState(false);
    const [editingTier, setEditingTier] = useState<Partial<Tier>>({});

    useEffect(() => {
        loadTiers();
    }, []);

    const loadTiers = async () => {
        const data = await getTiers();
        setTiers(data);
        setLoading(false);
    };

    const handleSaveTier = async () => {
        if (!editingTier.name || !editingTier.price) return;
        try {
            await upsertTier(editingTier);
            toast({ title: "Tier Saved", description: "Subscription tier updated successfully." });
            setIsEditOpen(false);
            setEditingTier({});
            loadTiers();
        } catch (e) {
            toast({ title: "Error", description: "Failed to save tier", variant: "destructive" });
        }
    };

    const handleDeleteTier = async (id: string) => {
        if (!confirm('Delete this tier?')) return;
        try {
            await deleteTier(id);
            toast({ title: "Tier Deleted" });
            loadTiers();
        } catch (e) {
            toast({ title: "Error", description: "Failed to delete tier", variant: "destructive" });
        }
    };

    const openNewTier = () => {
        setEditingTier({
            name: '',
            price: 5.00,
            perks: ['Benefit 1', 'Benefit 2'],
            color: 'bg-slate-900',
            active: true
        });
        setIsEditOpen(true);
    };

    const openEditTier = (tier: Tier) => {
        setEditingTier(tier);
        setIsEditOpen(true);
    };

    // In render:
    // Replace ${Number(tier.price).toFixed(2)} with {convertAndFormat(Number(tier.price))}
    // Replace Net: ${(Number(tier.price) * 0.85).toFixed(2)} with Net: {convertAndFormat(Number(tier.price) * 0.85)}
    // Replace ${tier.price} with {convertAndFormat(tier.price)}

    return (
        <div className="space-y-6">
            {/* Demo Toggle Control */}
            {!hideControls && (
                <div className="flex justify-end">
                    <div className="flex bg-muted/50 p-1 rounded-lg text-xs font-bold">
                        <button
                            onClick={() => setIsAthleteView(false)}
                            className={cn("px-3 py-1 rounded-md transition-colors", !isAthleteView ? "bg-background shadow-sm text-primary" : "text-muted-foreground")}
                        >
                            Fan View
                        </button>
                        <button
                            onClick={() => setIsAthleteView(true)}
                            className={cn("px-3 py-1 rounded-md transition-colors", isAthleteView ? "bg-background shadow-sm text-primary" : "text-muted-foreground")}
                        >
                            Athlete View
                        </button>
                    </div>
                </div>
            )}

            {isAthleteView ? (
                // ATHLETE VIEW: Management Dashboard
                <div className="space-y-6">
                    {/* Finance Wallet (Overview, Transactions, Withdraw) */}
                    <div className="rounded-2xl overflow-hidden border">
                        <FinanceWallet />
                    </div>

                    {/* Professional Contracts & Deal Flow */}
                    <div className="rounded-2xl overflow-hidden border bg-background">
                        <div className="p-6 border-b bg-muted/20">
                            <h3 className="font-bold text-lg flex items-center gap-2">
                                <DollarSign className="w-5 h-5 text-primary" />
                                Professional Contracts
                            </h3>
                            <p className="text-xs text-muted-foreground">Manage your team salaries and endorsement deals.</p>
                        </div>
                        <div className="p-2">
                            <ContractsModule />
                        </div>
                    </div>

                    {/* Tiers Section */}
                    <div className="bg-card border rounded-2xl p-6 relative overflow-hidden">
                        <div className="flex items-center gap-3 mb-6">
                            <div className="p-2 bg-green-500/10 rounded-lg text-green-600">
                                <DollarSign className="w-5 h-5" />
                            </div>
                            <div>
                                <h3 className="font-bold text-lg">Subscription Tiers</h3>
                                <p className="text-xs text-muted-foreground">Manage your fan pricing. Platform Fee: 15%</p>
                            </div>
                        </div>

                        <div className="space-y-4">
                            {tiers.map((tier) => (
                                <div key={tier.id} className="border rounded-xl p-4 bg-background/50 group hover:border-primary/50 transition-colors">
                                    <div className="flex justify-between items-start mb-4">
                                        <div className="flex items-center gap-2">
                                            <div className={cn("w-3 h-3 rounded-full", tier.color?.split(' ')[0] || 'bg-slate-500')} />
                                            <span className="font-bold text-sm">{tier.name}</span>
                                        </div>
                                        <div className="flex items-center gap-2">
                                            <Button variant="ghost" size="icon" className="h-6 w-6" onClick={() => openEditTier(tier)}>
                                                <Edit3 className="w-3 h-3" />
                                            </Button>
                                            <Button variant="ghost" size="icon" className="h-6 w-6 text-red-500 hover:text-red-600" onClick={() => handleDeleteTier(tier.id)}>
                                                <Trash2 className="w-3 h-3" />
                                            </Button>
                                        </div>
                                    </div>
                                    <div className="flex justify-between items-center">
                                        <div className="text-2xl font-black">{convertAndFormat(Number(tier.price))}</div>
                                        <div className="text-xs text-green-600 font-bold px-2 py-1 bg-green-100 rounded">
                                            Net: {convertAndFormat(Number(tier.price) * 0.85)}
                                        </div>
                                    </div>
                                </div>
                            ))}
                        </div>

                        <button
                            onClick={openNewTier}
                            className="w-full mt-4 border-2 border-dashed border-muted hover:border-primary/50 text-muted-foreground hover:text-primary font-bold py-3 rounded-xl transition-colors flex items-center justify-center gap-2 text-sm"
                        >
                            <Plus className="w-4 h-4" />
                            Add New Tier
                        </button>
                    </div>

                    {/* External Platform Integrations */}
                    <div className="animate-in fade-in slide-in-from-bottom-2">
                        <ExternalRevenueManager />
                    </div>

                    {/* Shop & Affiliate Module */}
                    <div className="animate-in fade-in slide-in-from-bottom-3">
                        <MerchManager />
                    </div>
                </div>
            ) : (
                // FAN VIEW: Subscribe Cards
                <div className="space-y-4">
                    <div className="flex items-center gap-2 mb-2 px-1">
                        <Crown className="w-5 h-5 text-yellow-500" />
                        <h3 className="font-bold text-lg">Support My Journey</h3>
                    </div>

                    <div className="grid gap-4">
                        {tiers.length === 0 && <div className="text-center p-8 text-muted-foreground">No tiers available yet.</div>}

                        {tiers.map((tier) => (
                            <div key={tier.id} className={cn("rounded-2xl p-5 text-white relative overflow-hidden group hover:scale-[1.02] transition-transform cursor-pointer shadow-lg", tier.color || 'bg-slate-900')}>
                                <div className="absolute inset-0 bg-black/10 group-hover:bg-transparent transition-colors" />
                                <div className="absolute -right-4 -top-4 w-24 h-24 bg-white/10 rounded-full blur-2xl" />

                                <div className="relative z-10 flex justify-between items-start">
                                    <div>
                                        <h4 className="font-bold text-lg mb-1">{tier.name}</h4>
                                        <div className="flex items-baseline gap-1">
                                            <span className="text-2xl font-black">{convertAndFormat(Number(tier.price))}</span>
                                            <span className="text-sm opacity-80">/mo</span>
                                        </div>
                                    </div>
                                    {tier.id === '2' && <Crown className="w-6 h-6 opacity-50" />}
                                </div>

                                <div className="relative z-10 my-4 h-px bg-white/20" />

                                <ul className="relative z-10 space-y-2 mb-6">
                                    {tier.perks && tier.perks.map((perk, i) => (
                                        <li key={i} className="flex items-center gap-2 text-sm font-medium opacity-90">
                                            <Check className="w-4 h-4 text-green-400 shrink-0" />
                                            {perk}
                                        </li>
                                    ))}
                                </ul>

                                <Button className="w-full bg-white text-black hover:bg-white/90 font-bold rounded-xl">
                                    Join Now
                                </Button>
                            </div>
                        ))}
                    </div>
                </div>
            )}

            {/* Edit/Add Tier Modal */}
            <Dialog open={isEditOpen} onOpenChange={setIsEditOpen}>
                <DialogContent>
                    <DialogHeader>
                        <DialogTitle>{editingTier.id ? 'Edit Tier' : 'Create New Tier'}</DialogTitle>
                    </DialogHeader>
                    <div className="py-4 space-y-4">
                        <div className="grid gap-2">
                            <Label>Tier Name</Label>
                            <Input
                                placeholder="e.g. Supporter"
                                value={editingTier.name || ''}
                                onChange={e => setEditingTier({ ...editingTier, name: e.target.value })}
                            />
                        </div>
                        <div className="grid gap-2">
                            <Label>Monthly Price (USD)</Label>
                            <Input
                                type="number"
                                placeholder="4.99"
                                value={editingTier.price || ''}
                                onChange={e => setEditingTier({ ...editingTier, price: parseFloat(e.target.value) })}
                            />
                            <p className="text-xs text-muted-foreground">Prices are stored in USD and converted for international fans.</p>
                        </div>
                    </div>
                    <DialogFooter>
                        <Button variant="ghost" onClick={() => setIsEditOpen(false)}>Cancel</Button>
                        <Button onClick={handleSaveTier}>Save Tier</Button>
                    </DialogFooter>
                </DialogContent>
            </Dialog>
        </div>
    );
}
