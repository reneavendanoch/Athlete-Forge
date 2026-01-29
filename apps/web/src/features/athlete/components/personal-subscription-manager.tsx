"use client";

import { useState } from "react";
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { Dialog, DialogContent, DialogDescription, DialogFooter, DialogHeader, DialogTitle } from "@/components/ui/dialog";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Plus, CreditCard, ExternalLink, Zap, Shield, Trash2, Smartphone, Monitor } from "lucide-react";
import { useToast } from "@/components/ui/use-toast";

interface Subscription {
    id: string;
    name: string;
    cost: number;
    currency: string;
    frequency: 'monthly' | 'yearly';
    category: 'fitness' | 'entertainment' | 'productivity' | 'utility';
    nextBilling: string;
}

const INITIAL_SUBSCRIPTIONS: Subscription[] = [
    { id: '1', name: 'Whoop Membership', cost: 30, currency: 'USD', frequency: 'monthly', category: 'fitness', nextBilling: '2025-01-15' },
    { id: '2', name: 'Spotify Premium', cost: 12, currency: 'USD', frequency: 'monthly', category: 'entertainment', nextBilling: '2025-01-03' },
    { id: '3', name: 'Adobe Creative Cloud', cost: 55, currency: 'USD', frequency: 'monthly', category: 'productivity', nextBilling: '2025-01-20' },
];

export function PersonalSubscriptionManager() {
    const { toast } = useToast();
    const [subscriptions, setSubscriptions] = useState<Subscription[]>(INITIAL_SUBSCRIPTIONS);
    const [isAddOpen, setIsAddOpen] = useState(false);
    const [newSub, setNewSub] = useState<Partial<Subscription>>({
        currency: 'USD',
        frequency: 'monthly',
        category: 'utility'
    });

    // KPI Calculations
    const totalMonthlySpend = subscriptions.reduce((acc, sub) => {
        let cost = sub.cost;
        if (sub.frequency === 'yearly') cost = cost / 12;
        return acc + cost;
    }, 0);

    const categories = Array.from(new Set(subscriptions.map(s => s.category)));

    const handleAdd = () => {
        if (!newSub.name || !newSub.cost) return;

        const sub: Subscription = {
            id: Math.random().toString(36).substr(2, 9),
            name: newSub.name,
            cost: Number(newSub.cost),
            currency: newSub.currency || 'USD',
            frequency: newSub.frequency || 'monthly',
            category: newSub.category || 'utility',
            nextBilling: new Date().toISOString().split('T')[0] // Default to today
        };

        setSubscriptions([...subscriptions, sub]);
        setIsAddOpen(false);
        setNewSub({ currency: 'USD', frequency: 'monthly', category: 'utility' });

        toast({
            title: "Subscription Added",
            description: `${sub.name} has been added to your vault.`,
        });
    };

    const handleDelete = (id: string) => {
        setSubscriptions(subscriptions.filter(s => s.id !== id));
        toast({
            title: "Subscription Removed",
            description: "The subscription has been removed from tracking.",
        });
    };

    return (
        <div className="space-y-6">
            {/* Top Section: Plan & KPIs */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">

                {/* 1. AthleteForge Plan Card */}
                <Card className="md:col-span-2 bg-gradient-to-br from-indigo-950 to-slate-900 border-indigo-500/30 text-white relative overflow-hidden">
                    <div className="absolute top-0 right-0 p-3 opacity-10">
                        <Zap className="w-48 h-48" />
                    </div>
                    <CardHeader>
                        <div className="flex justify-between items-start">
                            <div>
                                <CardTitle className="text-2xl font-black">AthleteForge Pro</CardTitle>
                                <CardDescription className="text-indigo-200">Your operating system for elite performance.</CardDescription>
                            </div>
                            <Badge className="bg-indigo-500 hover:bg-indigo-400 text-white border-none">ACTIVE</Badge>
                        </div>
                    </CardHeader>
                    <CardContent className="space-y-4 relative z-10">
                        <div className="flex items-baseline gap-1">
                            <span className="text-4xl font-black">$29</span>
                            <span className="text-indigo-200">/month</span>
                        </div>
                        <div className="grid grid-cols-2 gap-2 text-sm text-indigo-100">
                            <div className="flex items-center gap-2">
                                <Shield className="w-4 h-4" /> <span>Advanced Analytics</span>
                            </div>
                            <div className="flex items-center gap-2">
                                <Monitor className="w-4 h-4" /> <span>Unlimited Media</span>
                            </div>
                            <div className="flex items-center gap-2">
                                <ExternalLink className="w-4 h-4" /> <span>Custom Domain</span>
                            </div>
                            <div className="flex items-center gap-2">
                                <Zap className="w-4 h-4" /> <span>Priority Support</span>
                            </div>
                        </div>
                    </CardContent>
                    <CardFooter className="gap-3 relative z-10">
                        <Button variant="outline" className="text-black bg-white hover:bg-indigo-50 border-none">
                            manage-plan
                        </Button>
                        <Button variant="ghost" className="text-indigo-200 hover:text-white hover:bg-white/10">
                            View Invoices
                        </Button>
                    </CardFooter>
                </Card>

                {/* 2. Monthly Burn Rate KPI */}
                <Card>
                    <CardHeader className="pb-2">
                        <CardTitle className="text-sm font-medium text-muted-foreground uppercase tracking-wider">Total Monthly Spend</CardTitle>
                    </CardHeader>
                    <CardContent>
                        <div className="text-4xl font-black tracking-tighter">
                            ${totalMonthlySpend.toFixed(0)}
                        </div>
                        <p className="text-xs text-muted-foreground mt-1">
                            Across {subscriptions.length} active subscriptions
                        </p>

                        <div className="mt-4 space-y-2">
                            {categories.map(cat => (
                                <div key={cat} className="flex items-center justify-between text-xs">
                                    <span className="capitalize text-muted-foreground">{cat}</span>
                                    <span className="font-medium">
                                        ${subscriptions.filter(s => s.category === cat).reduce((a, b) => a + b.cost, 0)}
                                    </span>
                                </div>
                            ))}
                        </div>
                    </CardContent>
                </Card>
            </div>

            {/* Bottom Section: SaaS Vault */}
            <Card>
                <CardHeader className="flex flex-row items-center justify-between">
                    <div>
                        <CardTitle>SaaS Vault</CardTitle>
                        <CardDescription>Manage your external tools and software costs.</CardDescription>
                    </div>
                    <Button onClick={() => setIsAddOpen(true)} size="sm" className="gap-2">
                        <Plus className="w-4 h-4" /> Add Subscription
                    </Button>
                </CardHeader>
                <CardContent>
                    <Table>
                        <TableHeader>
                            <TableRow>
                                <TableHead>Service</TableHead>
                                <TableHead>Category</TableHead>
                                <TableHead>Cost</TableHead>
                                <TableHead>Billing Cycle</TableHead>
                                <TableHead className="text-right">Actions</TableHead>
                            </TableRow>
                        </TableHeader>
                        <TableBody>
                            {subscriptions.map((sub) => (
                                <TableRow key={sub.id}>
                                    <TableCell className="font-medium">
                                        <div className="flex items-center gap-3">
                                            <div className="w-8 h-8 rounded-full bg-slate-100 flex items-center justify-center text-slate-500">
                                                {sub.category === 'fitness' ? <ActivityIcon /> :
                                                    sub.category === 'entertainment' ? <Smartphone className="w-4 h-4" /> :
                                                        <CreditCard className="w-4 h-4" />}
                                            </div>
                                            {sub.name}
                                        </div>
                                    </TableCell>
                                    <TableCell>
                                        <Badge variant="secondary" className="capitalize">{sub.category}</Badge>
                                    </TableCell>
                                    <TableCell>
                                        ${sub.cost} <span className="text-muted-foreground text-xs">/ {sub.frequency === 'monthly' ? 'mo' : 'yr'}</span>
                                    </TableCell>
                                    <TableCell className="text-sm text-muted-foreground">
                                        Next: {sub.nextBilling}
                                    </TableCell>
                                    <TableCell className="text-right">
                                        <Button
                                            variant="ghost"
                                            size="icon"
                                            className="text-muted-foreground hover:text-red-500"
                                            onClick={() => handleDelete(sub.id)}
                                        >
                                            <Trash2 className="w-4 h-4" />
                                        </Button>
                                    </TableCell>
                                </TableRow>
                            ))}
                        </TableBody>
                    </Table>
                </CardContent>
            </Card>

            {/* Add Subscription Dialog */}
            <Dialog open={isAddOpen} onOpenChange={setIsAddOpen}>
                <DialogContent>
                    <DialogHeader>
                        <DialogTitle>Track New Subscription</DialogTitle>
                        <DialogDescription>Add a recurring expense to your vault.</DialogDescription>
                    </DialogHeader>
                    <div className="grid gap-4 py-4">
                        <div className="grid gap-2">
                            <Label>Service Name</Label>
                            <Input
                                placeholder="e.g. Netflix, Strava Premium"
                                value={newSub.name || ''}
                                onChange={e => setNewSub({ ...newSub, name: e.target.value })}
                            />
                        </div>
                        <div className="grid grid-cols-2 gap-4">
                            <div className="grid gap-2">
                                <Label>Cost</Label>
                                <Input
                                    type="number"
                                    placeholder="0.00"
                                    value={newSub.cost || ''}
                                    onChange={e => setNewSub({ ...newSub, cost: Number(e.target.value) })}
                                />
                            </div>
                            <div className="grid gap-2">
                                <Label>Category</Label>
                                <Select
                                    value={newSub.category}
                                    onValueChange={(val: any) => setNewSub({ ...newSub, category: val })}
                                >
                                    <SelectTrigger>
                                        <SelectValue />
                                    </SelectTrigger>
                                    <SelectContent>
                                        <SelectItem value="fitness">Fitness</SelectItem>
                                        <SelectItem value="entertainment">Entertainment</SelectItem>
                                        <SelectItem value="productivity">Productivity</SelectItem>
                                        <SelectItem value="utility">Utility</SelectItem>
                                    </SelectContent>
                                </Select>
                            </div>
                        </div>
                    </div>
                    <DialogFooter>
                        <Button variant="ghost" onClick={() => setIsAddOpen(false)}>Cancel</Button>
                        <Button onClick={handleAdd}>Add Subscription</Button>
                    </DialogFooter>
                </DialogContent>
            </Dialog>
        </div>
    );
}

function ActivityIcon() {
    return (
        <svg
            xmlns="http://www.w3.org/2000/svg"
            width="16"
            height="16"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
        >
            <path d="M22 12h-4l-3 9L9 3l-3 9H2" />
        </svg>
    )
}
