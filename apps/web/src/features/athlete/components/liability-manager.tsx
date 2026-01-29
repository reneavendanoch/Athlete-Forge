"use client";

import { useState, useEffect } from "react";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { Dialog, DialogContent, DialogFooter, DialogHeader, DialogTitle } from "@/components/ui/dialog";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Plus, Trash2, CreditCard, Home, Car, AlertCircle } from "lucide-react";
import { useToast } from "@/components/ui/use-toast";
import { getLiabilities, addLiability, deleteLiability, Liability } from "@/app/actions/wealth";

export function LiabilityManager() {
    const { toast } = useToast();
    const [liabilities, setLiabilities] = useState<Liability[]>([]);
    const [isAddOpen, setIsAddOpen] = useState(false);

    const [newDebt, setNewDebt] = useState<Partial<Liability>>({
        currency: 'USD',
        type: 'credit_card'
    });

    useEffect(() => {
        loadData();
    }, []);

    const loadData = async () => {
        const data = await getLiabilities();
        setLiabilities(data);
    };

    const handleAdd = async () => {
        if (!newDebt.name || !newDebt.amount) return;
        try {
            await addLiability(newDebt as any);
            toast({ title: "Liability Added", description: `Tracked ${newDebt.name}.` });
            setIsAddOpen(false);
            setNewDebt({ currency: 'USD', type: 'credit_card' });
            loadData();
        } catch (e) {
            toast({ title: "Error", description: "Failed to add liability", variant: "destructive" });
        }
    };

    const handleDelete = async (id: string) => {
        if (confirm('Are you sure you paid off or removed this debt?')) {
            await deleteLiability(id);
            setLiabilities(liabilities.filter(l => l.id !== id));
        }
    };

    const getIcon = (type: string) => {
        switch (type) {
            case 'mortgage': return <Home className="w-4 h-4 text-slate-500" />;
            case 'car_loan': return <Car className="w-4 h-4 text-blue-500" />;
            case 'credit_card': return <CreditCard className="w-4 h-4 text-orange-500" />;
            default: return <AlertCircle className="w-4 h-4 text-red-500" />;
        }
    };

    return (
        <div className="space-y-6">
            <div className="flex justify-between items-center">
                <div>
                    <h3 className="text-xl font-bold tracking-tight">Liabilities & Debt</h3>
                    <p className="text-sm text-muted-foreground">Track outstanding balances and interest to manage leverage.</p>
                </div>
                <Button onClick={() => setIsAddOpen(true)} className="gap-2" variant="outline">
                    <Plus className="w-4 h-4" /> Add Liability
                </Button>
            </div>

            <Card className="border-red-100">
                <CardContent className="p-0">
                    <Table>
                        <TableHeader>
                            <TableRow>
                                <TableHead>Type</TableHead>
                                <TableHead>Name</TableHead>
                                <TableHead>Outstanding Balance</TableHead>
                                <TableHead>Interest Rate</TableHead>
                                <TableHead>Monthly Payment</TableHead>
                                <TableHead className="text-right">Actions</TableHead>
                            </TableRow>
                        </TableHeader>
                        <TableBody>
                            {liabilities.map((item) => (
                                <TableRow key={item.id}>
                                    <TableCell>
                                        <div className="flex items-center gap-2">
                                            <div className="w-8 h-8 rounded-full bg-slate-100 flex items-center justify-center">
                                                {getIcon(item.type)}
                                            </div>
                                            <span className="capitalize text-sm font-medium">{item.type.replace('_', ' ')}</span>
                                        </div>
                                    </TableCell>
                                    <TableCell className="font-medium">{item.name}</TableCell>
                                    <TableCell className="font-bold text-red-600">
                                        ${Number(item.amount).toLocaleString()}
                                    </TableCell>
                                    <TableCell>
                                        {item.interest_rate ? <Badge variant="secondary" className="text-red-600">{item.interest_rate}% APR</Badge> : '-'}
                                    </TableCell>
                                    <TableCell>
                                        ${item.monthly_payment ? item.monthly_payment.toLocaleString() : '0'}/mo
                                    </TableCell>
                                    <TableCell className="text-right">
                                        <Button
                                            variant="ghost"
                                            size="icon"
                                            className="text-muted-foreground hover:text-red-500"
                                            onClick={() => handleDelete(item.id)}
                                        >
                                            <Trash2 className="w-4 h-4" />
                                        </Button>
                                    </TableCell>
                                </TableRow>
                            ))}
                            {liabilities.length === 0 && (
                                <TableRow>
                                    <TableCell colSpan={6} className="h-24 text-center text-muted-foreground">
                                        Debt free. Excellent.
                                    </TableCell>
                                </TableRow>
                            )}
                        </TableBody>
                    </Table>
                </CardContent>
            </Card>

            <Dialog open={isAddOpen} onOpenChange={setIsAddOpen}>
                <DialogContent>
                    <DialogHeader>
                        <DialogTitle>Track Liability</DialogTitle>
                    </DialogHeader>
                    <div className="grid gap-4 py-4">
                        <div className="grid gap-2">
                            <Label>Name</Label>
                            <Input
                                placeholder="e.g. Mortgage, Visa Card"
                                value={newDebt.name || ''}
                                onChange={e => setNewDebt({ ...newDebt, name: e.target.value })}
                            />
                        </div>
                        <div className="grid grid-cols-2 gap-4">
                            <div className="grid gap-2">
                                <Label>Type</Label>
                                <Select
                                    value={newDebt.type}
                                    onValueChange={(val: any) => setNewDebt({ ...newDebt, type: val })}
                                >
                                    <SelectTrigger><SelectValue /></SelectTrigger>
                                    <SelectContent>
                                        <SelectItem value="mortgage">Mortgage</SelectItem>
                                        <SelectItem value="car_loan">Car Loan</SelectItem>
                                        <SelectItem value="credit_card">Credit Card</SelectItem>
                                        <SelectItem value="personal_loan">Personal Loan</SelectItem>
                                        <SelectItem value="business_loan">Business Loan</SelectItem>
                                        <SelectItem value="other">Other</SelectItem>
                                    </SelectContent>
                                </Select>
                            </div>
                            <div className="grid gap-2">
                                <Label>Balance Owed ($)</Label>
                                <Input
                                    type="number"
                                    placeholder="0.00"
                                    value={newDebt.amount || ''}
                                    onChange={e => setNewDebt({ ...newDebt, amount: Number(e.target.value) })}
                                />
                            </div>
                        </div>
                        <div className="grid grid-cols-2 gap-4">
                            <div className="grid gap-2">
                                <Label>APR %</Label>
                                <Input
                                    type="number"
                                    placeholder="0"
                                    value={newDebt.interest_rate || ''}
                                    onChange={e => setNewDebt({ ...newDebt, interest_rate: Number(e.target.value) })}
                                />
                            </div>
                            <div className="grid gap-2">
                                <Label>Monthly Payment</Label>
                                <Input
                                    type="number"
                                    placeholder="0"
                                    value={newDebt.monthly_payment || ''}
                                    onChange={e => setNewDebt({ ...newDebt, monthly_payment: Number(e.target.value) })}
                                />
                            </div>
                        </div>
                    </div>
                    <DialogFooter>
                        <Button variant="ghost" onClick={() => setIsAddOpen(false)}>Cancel</Button>
                        <Button onClick={handleAdd}>Save Liability</Button>
                    </DialogFooter>
                </DialogContent>
            </Dialog>
        </div>
    );
}
