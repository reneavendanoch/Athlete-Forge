"use client";

import { useState, useEffect } from "react";
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { Dialog, DialogContent, DialogDescription, DialogFooter, DialogHeader, DialogTitle } from "@/components/ui/dialog";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Plus, CreditCard, ExternalLink, Zap, Shield, Trash2, Smartphone, Monitor, Dumbbell } from "lucide-react";
import { useToast } from "@/components/ui/use-toast";
import { getExpenses, addExpense, deleteExpense, Expense } from "@/app/actions/finance";

export function ExpensesManager() {
    const { toast } = useToast();
    const [expenses, setExpenses] = useState<Expense[]>([]);
    const [isLoading, setIsLoading] = useState(true);
    const [isAddOpen, setIsAddOpen] = useState(false);

    const [newEx, setNewEx] = useState<Partial<Expense>>({
        currency: 'USD',
        frequency: 'monthly',
        category: 'software'
    });

    // Fetch Data
    useEffect(() => {
        loadData();
    }, []);

    const loadData = async () => {
        try {
            const data = await getExpenses();
            setExpenses(data);
        } catch (e) {
            console.error(e);
        } finally {
            setIsLoading(false);
        }
    };

    // KPI Calculations
    const monthlyBurn = expenses.reduce((acc, sub) => {
        let cost = Number(sub.amount);
        if (sub.frequency === 'yearly') cost = cost / 12;
        if (sub.frequency === 'one_time') return acc; // Don't count one-time in burn rate
        return acc + cost;
    }, 0);

    const categories = Array.from(new Set(expenses.map(s => s.category)));

    const handleAdd = async () => {
        if (!newEx.name || !newEx.amount) return;

        try {
            // Optimistic Update
            const tempId = Math.random().toString(36);
            const tempExpense = { ...newEx, id: tempId } as Expense;
            setExpenses([...expenses, tempExpense]);
            setIsAddOpen(false);

            await addExpense(newEx as any);

            toast({
                title: "Expense Added",
                description: `${newEx.name} added to vault.`,
            });
            loadData(); // Refresh for real ID
            setNewEx({ currency: 'USD', frequency: 'monthly', category: 'software' });

        } catch (e) {
            toast({ title: "Error", description: "Failed to add expense", variant: "destructive" });
        }
    };

    const handleDelete = async (id: string) => {
        setExpenses(expenses.filter(s => s.id !== id));
        try {
            await deleteExpense(id);
            toast({
                title: "Expense Removed",
                description: "The expense has been deleted.",
            });
        } catch (e) {
            console.error(e);
        }
    };

    const getIcon = (cat: string) => {
        switch (cat) {
            case 'training': return <Dumbbell className="w-4 h-4" />;
            case 'software': return <Monitor className="w-4 h-4" />;
            case 'marketing': return <Smartphone className="w-4 h-4" />;
            default: return <CreditCard className="w-4 h-4" />;
        }
    };

    return (
        <div className="space-y-6 animate-in fade-in duration-500">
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
                    </CardContent>
                    <CardFooter className="gap-3 relative z-10">
                        <Button variant="outline" className="text-black bg-white hover:bg-indigo-50 border-none">
                            manage-plan
                        </Button>
                    </CardFooter>
                </Card>

                {/* 2. Monthly Burn Rate KPI */}
                <Card>
                    <CardHeader className="pb-2">
                        <CardTitle className="text-sm font-medium text-muted-foreground uppercase tracking-wider">Monthly Burn Rate</CardTitle>
                    </CardHeader>
                    <CardContent>
                        <div className="text-4xl font-black tracking-tighter text-red-500">
                            ${monthlyBurn.toFixed(0)}
                        </div>
                        <p className="text-xs text-muted-foreground mt-1">
                            Recurring expenses
                        </p>

                        <div className="mt-4 space-y-2">
                            {categories.map(cat => (
                                <div key={cat} className="flex items-center justify-between text-xs">
                                    <span className="capitalize text-muted-foreground">{cat}</span>
                                    <span className="font-medium">
                                        ${expenses.filter(s => s.category === cat).reduce((a, b) => a + Number(b.amount), 0)}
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
                        <CardTitle>Expense Vault</CardTitle>
                        <CardDescription>Manage your external tools and software costs.</CardDescription>
                    </div>
                    <Button onClick={() => setIsAddOpen(true)} size="sm" className="gap-2">
                        <Plus className="w-4 h-4" /> Add Expense
                    </Button>
                </CardHeader>
                <CardContent>
                    <Table>
                        <TableHeader>
                            <TableRow>
                                <TableHead>Item</TableHead>
                                <TableHead>Category</TableHead>
                                <TableHead>Cost</TableHead>
                                <TableHead>Type</TableHead>
                                <TableHead className="text-right">Actions</TableHead>
                            </TableRow>
                        </TableHeader>
                        <TableBody>
                            {expenses.map((sub) => (
                                <TableRow key={sub.id}>
                                    <TableCell className="font-medium">
                                        <div className="flex items-center gap-3">
                                            <div className="w-8 h-8 rounded-full bg-slate-100 flex items-center justify-center text-slate-500">
                                                {getIcon(sub.category)}
                                            </div>
                                            {sub.name}
                                        </div>
                                    </TableCell>
                                    <TableCell>
                                        <Badge variant="secondary" className="capitalize">{sub.category}</Badge>
                                    </TableCell>
                                    <TableCell>
                                        ${sub.amount} <span className="text-muted-foreground text-xs">{sub.frequency === 'monthly' ? '/mo' : ''}</span>
                                    </TableCell>
                                    <TableCell className="text-sm text-muted-foreground capitalize">
                                        {sub.frequency.replace('_', ' ')}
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

            {/* Add Dialog */}
            <Dialog open={isAddOpen} onOpenChange={setIsAddOpen}>
                <DialogContent>
                    <DialogHeader>
                        <DialogTitle>Add Expense</DialogTitle>
                    </DialogHeader>
                    <div className="grid gap-4 py-4">
                        <div className="grid gap-2">
                            <Label>Name</Label>
                            <Input
                                placeholder="e.g. Flight to Summit, Gym Fee"
                                value={newEx.name || ''}
                                onChange={e => setNewEx({ ...newEx, name: e.target.value })}
                            />
                        </div>
                        <div className="grid grid-cols-2 gap-4">
                            <div className="grid gap-2">
                                <Label>Cost</Label>
                                <Input
                                    type="number"
                                    placeholder="0.00"
                                    value={newEx.amount || ''}
                                    onChange={e => setNewEx({ ...newEx, amount: Number(e.target.value) })}
                                />
                            </div>
                            <div className="grid gap-2">
                                <Label>Category</Label>
                                <Select
                                    value={newEx.category}
                                    onValueChange={(val: any) => setNewEx({ ...newEx, category: val })}
                                >
                                    <SelectTrigger>
                                        <SelectValue />
                                    </SelectTrigger>
                                    <SelectContent>
                                        <SelectItem value="software">Software</SelectItem>
                                        <SelectItem value="training">Training</SelectItem>
                                        <SelectItem value="marketing">Marketing</SelectItem>
                                        <SelectItem value="travel">Travel</SelectItem>
                                        <SelectItem value="equipment">Equipment</SelectItem>
                                        <SelectItem value="other">Other</SelectItem>
                                    </SelectContent>
                                </Select>
                            </div>
                        </div>
                        <div className="grid gap-2">
                            <Label>Frequency</Label>
                            <Select
                                value={newEx.frequency}
                                onValueChange={(val: any) => setNewEx({ ...newEx, frequency: val })}
                            >
                                <SelectTrigger>
                                    <SelectValue />
                                </SelectTrigger>
                                <SelectContent>
                                    <SelectItem value="monthly">Monthly</SelectItem>
                                    <SelectItem value="yearly">Yearly</SelectItem>
                                    <SelectItem value="one_time">One Time</SelectItem>
                                </SelectContent>
                            </Select>
                        </div>
                    </div>
                    <DialogFooter>
                        <Button variant="ghost" onClick={() => setIsAddOpen(false)}>Cancel</Button>
                        <Button onClick={handleAdd}>Save Expense</Button>
                    </DialogFooter>
                </DialogContent>
            </Dialog>
        </div>
    );
}
