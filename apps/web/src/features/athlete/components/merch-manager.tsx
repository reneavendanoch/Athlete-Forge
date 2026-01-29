"use client";

import { useState, useEffect } from "react";
import { Plus, Trash2, ShoppingBag, Link as LinkIcon, ExternalLink, TrendingUp, Tag } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Dialog, DialogContent, DialogFooter, DialogHeader, DialogTitle } from "@/components/ui/dialog";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { useToast } from "@/components/ui/use-toast";
import { getMerchProducts, upsertMerchProduct, deleteMerchProduct, MerchProduct } from "@/app/actions/merch";
import { cn } from "@/lib/utils";

export function MerchManager() {
    const { toast } = useToast();
    const [products, setProducts] = useState<MerchProduct[]>([]);
    const [isAddOpen, setIsAddOpen] = useState(false);
    const [newItem, setNewItem] = useState<Partial<MerchProduct>>({ type: 'physical_product' });

    useEffect(() => {
        loadProducts();
    }, []);

    const loadProducts = async () => {
        const data = await getMerchProducts();
        setProducts(data);
    };

    const handleSave = async () => {
        if (!newItem.name || !newItem.monthly_revenue) return;
        try {
            await upsertMerchProduct({
                ...newItem,
                store_name: newItem.store_name || (newItem.type === 'physical_product' ? 'My Store' : 'Partner'),
            });
            toast({ title: "Saved", description: "Product/Affiliate link added." });
            setIsAddOpen(false);
            setNewItem({ type: 'physical_product' });
            loadProducts();
        } catch (e) {
            toast({ title: "Error", variant: "destructive" });
        }
    };

    const handleDelete = async (id: string) => {
        if (!confirm("Remove this item?")) return;
        await deleteMerchProduct(id);
        loadProducts();
    };

    const totalMerchRevenue = products.reduce((sum, p) => sum + (p.monthly_revenue || 0), 0);

    return (
        <div className="bg-card border rounded-2xl p-6 relative overflow-hidden mt-6">
            <div className="flex justify-between items-start mb-6">
                <div>
                    <h3 className="font-bold text-lg flex items-center gap-2">
                        <ShoppingBag className="w-5 h-5 text-purple-500" />
                        Shop & Affiliates
                    </h3>
                    <p className="text-xs text-muted-foreground">Manage gear sales and partner commissions.</p>
                </div>
                <div className="text-right">
                    <div className="text-2xl font-black">${totalMerchRevenue.toLocaleString()}</div>
                    <div className="text-xs text-muted-foreground uppercase font-bold tracking-wider">Merch Revenue</div>
                </div>
            </div>

            <div className="space-y-3">
                {products.length === 0 && (
                    <div className="text-center p-6 border-2 border-dashed rounded-xl text-muted-foreground text-sm">
                        No products or affiliate links active.
                    </div>
                )}

                {products.map(item => (
                    <div key={item.id} className="flex items-center justify-between p-4 border rounded-xl bg-background/50 hover:bg-muted/30 transition-colors group">
                        <div className="flex items-center gap-4">
                            <div className={cn("w-10 h-10 rounded-lg flex items-center justify-center", item.type === 'physical_product' ? "bg-purple-100 text-purple-600" : "bg-blue-100 text-blue-600")}>
                                {item.type === 'physical_product' ? <ShoppingBag className="w-5 h-5" /> : <LinkIcon className="w-5 h-5" />}
                            </div>
                            <div>
                                <div className="font-bold text-sm">{item.name}</div>
                                <div className="flex items-center gap-2 text-xs text-muted-foreground">
                                    <span className="bg-muted px-1.5 py-0.5 rounded text-[10px] uppercase font-bold tracking-wide">{item.store_name}</span>
                                    {item.type === 'affiliate_link' && <span>{item.commission_rate}% Comm.</span>}
                                    {item.type === 'physical_product' && <span>{item.sales} Sales/mo</span>}
                                </div>
                            </div>
                        </div>
                        <div className="flex items-center gap-4">
                            <div className="text-right">
                                <div className="font-bold">${item.monthly_revenue}</div>
                                <div className="text-[10px] text-green-600 font-bold">MRR</div>
                            </div>
                            <Button variant="ghost" size="icon" className="h-8 w-8 opacity-0 group-hover:opacity-100 transition-opacity text-muted-foreground hover:text-red-500" onClick={() => handleDelete(item.id)}>
                                <Trash2 className="w-4 h-4" />
                            </Button>
                        </div>
                    </div>
                ))}

                <button
                    onClick={() => setIsAddOpen(true)}
                    className="w-full mt-2 border-2 border-dashed border-muted hover:border-primary/50 text-muted-foreground hover:text-primary font-bold py-3 rounded-xl transition-colors flex items-center justify-center gap-2 text-sm"
                >
                    <Plus className="w-4 h-4" />
                    Add Product or Affiliate Link
                </button>
            </div>

            <Dialog open={isAddOpen} onOpenChange={setIsAddOpen}>
                <DialogContent>
                    <DialogHeader>
                        <DialogTitle>Add Merchandise or Affiliate</DialogTitle>
                    </DialogHeader>
                    <div className="py-2 space-y-4">
                        <div className="grid gap-2">
                            <Label>Type</Label>
                            <Select
                                value={newItem.type}
                                onValueChange={(val: any) => setNewItem({ ...newItem, type: val })}
                            >
                                <SelectTrigger>
                                    <SelectValue />
                                </SelectTrigger>
                                <SelectContent>
                                    <SelectItem value="physical_product">Physical Product (Shop)</SelectItem>
                                    <SelectItem value="affiliate_link">Affiliate Link</SelectItem>
                                    <SelectItem value="digital_product">Digital Download</SelectItem>
                                </SelectContent>
                            </Select>
                        </div>

                        <div className="grid gap-2">
                            <Label>Item Name</Label>
                            <Input
                                value={newItem.name || ''}
                                onChange={e => setNewItem({ ...newItem, name: e.target.value })}
                                placeholder="e.g. Signature Hoodie or Whoop Strap"
                            />
                        </div>

                        <div className="grid gap-2">
                            <Label>Store / Brand Name</Label>
                            <Input
                                value={newItem.store_name || ''}
                                onChange={e => setNewItem({ ...newItem, store_name: e.target.value })}
                                placeholder="e.g. Shopify, Nike, Amazon"
                            />
                        </div>

                        <div className="grid grid-cols-2 gap-4">
                            <div className="grid gap-2">
                                <Label>Est. Monthly Revenue</Label>
                                <Input
                                    type="number"
                                    value={newItem.monthly_revenue || ''}
                                    onChange={e => setNewItem({ ...newItem, monthly_revenue: parseFloat(e.target.value) })}
                                    placeholder="0.00"
                                />
                            </div>
                            {newItem.type === 'affiliate_link' ? (
                                <div className="grid gap-2">
                                    <Label>Commission Rate (%)</Label>
                                    <Input
                                        type="number"
                                        value={newItem.commission_rate || ''}
                                        onChange={e => setNewItem({ ...newItem, commission_rate: parseFloat(e.target.value) })}
                                        placeholder="10"
                                    />
                                </div>
                            ) : (
                                <div className="grid gap-2">
                                    <Label>Monthly Sales (Units)</Label>
                                    <Input
                                        type="number"
                                        value={newItem.sales || ''}
                                        onChange={e => setNewItem({ ...newItem, sales: parseInt(e.target.value) })}
                                        placeholder="0"
                                    />
                                </div>
                            )}
                        </div>
                    </div>
                    <DialogFooter>
                        <Button variant="ghost" onClick={() => setIsAddOpen(false)}>Cancel</Button>
                        <Button onClick={handleSave}>Add Income Source</Button>
                    </DialogFooter>
                </DialogContent>
            </Dialog>
        </div>
    );
}
