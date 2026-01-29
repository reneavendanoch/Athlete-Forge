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
import { Plus, Trash2, TrendingUp, Home, DollarSign, Bitcoin, Briefcase } from "lucide-react";
import { useToast } from "@/components/ui/use-toast";
import { getAssets, addAsset, deleteAsset, Asset } from "@/app/actions/wealth";
import { useGlobalContext } from "@/context/global-context";

export function InvestmentManager() {
    const { toast } = useToast();
    const { convertAndFormat } = useGlobalContext();
    const [assets, setAssets] = useState<Asset[]>([]);
    const [isAddOpen, setIsAddOpen] = useState(false);

    // New Asset State
    const [newAsset, setNewAsset] = useState<Partial<Asset>>({
        currency: 'USD',
        type: 'equity',
        liquidity: 'medium'
    });

    useEffect(() => {
        loadData();
    }, []);

    const loadData = async () => {
        const data = await getAssets();
        setAssets(data);
    };

    const handleAdd = async () => {
        if (!newAsset.name || !newAsset.value) return;
        try {
            await addAsset(newAsset as any);
            toast({ title: "Asset Added", description: `${newAsset.name} added to portfolio.` });
            setIsAddOpen(false);
            setNewAsset({ currency: 'USD', type: 'equity', liquidity: 'medium' });
            loadData();
        } catch (e) {
            toast({ title: "Error", description: "Failed to add asset", variant: "destructive" });
        }
    };

    const handleDelete = async (id: string) => {
        if (confirm('Are you sure you want to remove this asset?')) {
            await deleteAsset(id);
            setAssets(assets.filter(a => a.id !== id));
        }
    };

    const getIcon = (type: string) => {
        switch (type) {
            case 'real_estate': return <Home className="w-4 h-4 text-blue-500" />;
            case 'crypto': return <Bitcoin className="w-4 h-4 text-orange-500" />;
            case 'cash': return <DollarSign className="w-4 h-4 text-green-500" />;
            case 'private_equity': return <Briefcase className="w-4 h-4 text-purple-500" />;
            default: return <TrendingUp className="w-4 h-4 text-indigo-500" />;
        }
    };

    return (
        <div className="space-y-6">
            <div className="flex justify-between items-center">
                <div>
                    <h3 className="text-xl font-bold tracking-tight">Investment Portfolio</h3>
                    <p className="text-sm text-muted-foreground">Manage your diverse assets and track growth.</p>
                </div>
                <Button onClick={() => setIsAddOpen(true)} className="gap-2">
                    <Plus className="w-4 h-4" /> Add Asset
                </Button>
            </div>

            <Card>
                <CardContent className="p-0">
                    <Table>
                        <TableHeader>
                            <TableRow>
                                <TableHead>Asset Class</TableHead>
                                <TableHead>Name</TableHead>
                                <TableHead>Value</TableHead>
                                <TableHead>Yield (APY)</TableHead>
                                <TableHead>Liquidity</TableHead>
                                <TableHead className="text-right">Actions</TableHead>
                            </TableRow>
                        </TableHeader>
                        <TableBody>
                            {assets.map((asset) => (
                                <TableRow key={asset.id}>
                                    <TableCell>
                                        <div className="flex items-center gap-2">
                                            <div className="w-8 h-8 rounded-full bg-slate-100 flex items-center justify-center">
                                                {getIcon(asset.type)}
                                            </div>
                                            <span className="capitalize text-sm font-medium">{asset.type.replace('_', ' ')}</span>
                                        </div>
                                    </TableCell>
                                    <TableCell className="font-medium">{asset.name}</TableCell>
                                    <TableCell className="font-bold text-green-600">
                                        {convertAndFormat(Number(asset.value))}
                                    </TableCell>
                                    <TableCell>
                                        {asset.apy ? <Badge variant="outline" className="text-green-600">+{asset.apy}%</Badge> : '-'}
                                    </TableCell>
                                    <TableCell>
                                        <Badge variant="secondary" className={
                                            asset.liquidity === 'high' ? 'bg-green-100 text-green-700' :
                                                asset.liquidity === 'low' ? 'bg-red-100 text-red-700' : ''
                                        }>
                                            {asset.liquidity || 'medium'}
                                        </Badge>
                                    </TableCell>
                                    <TableCell className="text-right">
                                        <Button
                                            variant="ghost"
                                            size="icon"
                                            className="text-muted-foreground hover:text-red-500"
                                            onClick={() => handleDelete(asset.id)}
                                        >
                                            <Trash2 className="w-4 h-4" />
                                        </Button>
                                    </TableCell>
                                </TableRow>
                            ))}
                            {assets.length === 0 && (
                                <TableRow>
                                    <TableCell colSpan={6} className="h-24 text-center text-muted-foreground">
                                        No assets found. Start building your portfolio.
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
                        <DialogTitle>Add New Asset</DialogTitle>
                    </DialogHeader>
                    <div className="grid gap-4 py-4">
                        <div className="grid gap-2">
                            <Label>Asset Name</Label>
                            <Input
                                placeholder="e.g. Tesla Stock, Beach House"
                                value={newAsset.name || ''}
                                onChange={e => setNewAsset({ ...newAsset, name: e.target.value })}
                            />
                        </div>
                        <div className="grid grid-cols-2 gap-4">
                            <div className="grid gap-2">
                                <Label>Type</Label>
                                <Select
                                    value={newAsset.type}
                                    onValueChange={(val: any) => setNewAsset({ ...newAsset, type: val })}
                                >
                                    <SelectTrigger><SelectValue /></SelectTrigger>
                                    <SelectContent>
                                        <SelectItem value="real_estate">Real Estate</SelectItem>
                                        <SelectItem value="equity">Stocks/Equity</SelectItem>
                                        <SelectItem value="crypto">Crypto</SelectItem>
                                        <SelectItem value="cash">Cash / Savings</SelectItem>
                                        <SelectItem value="vehicle">Vehicle</SelectItem>
                                        <SelectItem value="private_equity">Private Equity</SelectItem>
                                        <SelectItem value="other">Other</SelectItem>
                                    </SelectContent>
                                </Select>
                            </div>
                            <div className="grid gap-2">
                                <Label>Current Value (USD)</Label>
                                <Input
                                    type="number"
                                    placeholder="0.00"
                                    value={newAsset.value || ''}
                                    onChange={e => setNewAsset({ ...newAsset, value: Number(e.target.value) })}
                                />
                            </div>
                        </div>
                        <div className="grid grid-cols-2 gap-4">
                            <div className="grid gap-2">
                                <Label>APY % (Optional)</Label>
                                <Input
                                    type="number"
                                    placeholder="0"
                                    value={newAsset.apy || ''}
                                    onChange={e => setNewAsset({ ...newAsset, apy: Number(e.target.value) })}
                                />
                            </div>
                            <div className="grid gap-2">
                                <Label>Liquidity</Label>
                                <Select
                                    value={newAsset.liquidity}
                                    onValueChange={(val: any) => setNewAsset({ ...newAsset, liquidity: val })}
                                >
                                    <SelectTrigger><SelectValue /></SelectTrigger>
                                    <SelectContent>
                                        <SelectItem value="high">High (Days)</SelectItem>
                                        <SelectItem value="medium">Medium (Weeks)</SelectItem>
                                        <SelectItem value="low">Low (Months/Years)</SelectItem>
                                    </SelectContent>
                                </Select>
                            </div>
                        </div>
                    </div>
                    <DialogFooter>
                        <Button variant="ghost" onClick={() => setIsAddOpen(false)}>Cancel</Button>
                        <Button onClick={handleAdd}>Save Asset</Button>
                    </DialogFooter>
                </DialogContent>
            </Dialog>
        </div>
    );
}
