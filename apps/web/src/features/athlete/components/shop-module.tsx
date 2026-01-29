"use client";

import { useState, useEffect } from "react";
import {
    ShoppingBag,
    Plus,
    Tag,
    Link as LinkIcon,
    Eye,
    Settings,
    Package,
    Flame,
    Star,
    ExternalLink,
    Pencil,
    Trash2,
    PauseCircle,
    PlayCircle,
    Save,
    X,
    MoreHorizontal,
    Copy,
} from "lucide-react";
import { cn } from "@/lib/utils";
import { CommerceShowcase } from "@/features/athlete/components/commerce-showcase";
import { PRODUCTS, AFFILIATES, Product, Affiliate } from "@/features/athlete/data/shop-data";

import { AddProductModal } from "@/features/athlete/components/add-product-modal";
import { AddAffiliateModal } from "@/features/athlete/components/add-affiliate-modal";

export function ShopModule() {
    const [activeTab, setActiveTab] = useState<'manager' | 'preview'>('manager');
    const [products, setProducts] = useState<Product[]>(() => {
        if (typeof window !== 'undefined') {
            const saved = localStorage.getItem('athlete_shop_products');
            if (saved) return JSON.parse(saved);
        }
        return PRODUCTS;
    });

    const [affiliates, setAffiliates] = useState<Affiliate[]>(AFFILIATES);
    const [editingId, setEditingId] = useState<string | null>(null);
    const [editForm, setEditForm] = useState<{ price: string, salePrice: string, purchaseUrl: string }>({ price: "", salePrice: "", purchaseUrl: "" });
    const [isAddProductModalOpen, setIsAddProductModalOpen] = useState(false);
    const [isAddAffiliateModalOpen, setIsAddAffiliateModalOpen] = useState(false);

    // Persist to LocalStorage
    useEffect(() => {
        localStorage.setItem('athlete_shop_products', JSON.stringify(products));
    }, [products]);

    const handleToggleStatus = (id: string) => {
        setProducts(prev => prev.map(p =>
            p.id === id ? { ...p, isActive: !p.isActive } : p
        ));
    };

    const handleDelete = (id: string) => {
        if (confirm("Are you sure you want to remove this product from your shop?")) {
            setProducts(prev => prev.filter(p => p.id !== id));
        }
    };

    const startEditing = (product: Product) => {
        setEditingId(product.id);
        setEditForm({
            price: product.price.toString(),
            salePrice: product.salePrice ? product.salePrice.toString() : "",
            purchaseUrl: product.purchaseUrl || ""
        });
    };

    const saveEdit = (id: string) => {
        const price = parseFloat(editForm.price);
        const salePrice = editForm.salePrice ? parseFloat(editForm.salePrice) : undefined;
        const purchaseUrl = editForm.purchaseUrl;

        if (isNaN(price)) return; // Simple validation

        setProducts(prev => prev.map(p =>
            p.id === id ? { ...p, price, salePrice, purchaseUrl } : p
        ));
        setEditingId(null);
    };

    const cancelEdit = () => {
        setEditingId(null);
    };

    const handleAddProduct = (newProduct: Product) => {
        setProducts(prev => [newProduct, ...prev]);
        setIsAddProductModalOpen(false);
    };

    // Affiliate Handlers
    const handleAddAffiliate = (newAffiliate: Affiliate) => {
        setAffiliates(prev => [newAffiliate, ...prev]);
        setIsAddAffiliateModalOpen(false);
    };

    const handleToggleAffiliateStatus = (id: string) => {
        setAffiliates(prev => prev.map(a =>
            a.id === id ? { ...a, isActive: !a.isActive } : a
        ));
    };

    const handleDeleteAffiliate = (id: string) => {
        if (confirm("Stop promoting this brand code? This cannot be undone.")) {
            setAffiliates(prev => prev.filter(a => a.id !== id));
        }
    };

    return (
        <div className="space-y-6 animate-in fade-in slide-in-from-bottom-4 duration-700">

            {/* KPI Cards */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                <div className="bg-card border rounded-2xl p-6 shadow-sm">
                    <p className="text-sm font-bold text-muted-foreground uppercase">Total Revenue</p>
                    <h3 className="text-3xl font-black mt-2">$1,245.00</h3>
                    <p className="text-xs text-green-500 font-bold mt-1">+8% this month</p>
                </div>
                <div className="bg-card border rounded-2xl p-6 shadow-sm">
                    <p className="text-sm font-bold text-muted-foreground uppercase">Affiliate Clicks</p>
                    <h3 className="text-3xl font-black mt-2">856</h3>
                    <p className="text-xs text-green-500 font-bold mt-1">High conversion rate</p>
                </div>
                <div className="bg-card border rounded-2xl p-6 shadow-sm">
                    <p className="text-sm font-bold text-muted-foreground uppercase">Active Products</p>
                    <h3 className="text-3xl font-black mt-2">{products.filter(p => p.isActive).length}</h3>
                    <div className="mt-2 flex items-center gap-2">
                        <span className="text-xs bg-primary/10 text-primary px-2 py-0.5 rounded font-bold">Store Live</span>
                    </div>
                </div>
            </div>

            {/* Navigation Tabs */}
            <div className="flex gap-4 border-b">
                <button
                    onClick={() => setActiveTab('manager')}
                    className={cn(
                        "pb-3 px-4 text-sm font-bold border-b-2 transition-colors flex items-center gap-2",
                        activeTab === 'manager' ? "border-primary text-primary" : "border-transparent text-muted-foreground hover:text-foreground"
                    )}
                >
                    <Settings className="w-4 h-4" />
                    Store Manager
                </button>
                <button
                    onClick={() => setActiveTab('preview')}
                    className={cn(
                        "pb-3 px-4 text-sm font-bold border-b-2 transition-colors flex items-center gap-2",
                        activeTab === 'preview' ? "border-primary text-primary" : "border-transparent text-muted-foreground hover:text-foreground"
                    )}
                >
                    <Eye className="w-4 h-4" />
                    Public Preview
                </button>
            </div>

            {/* Content Area */}
            <div className="min-h-[500px]">

                {/* Manager Tab */}
                {activeTab === 'manager' && (
                    <div className="space-y-6 animate-in fade-in">

                        {/* Affiliate Codes Section - Collapsed/Simplified for this view Update */}
                        {/* Affiliate Codes Section */}
                        <div className="bg-card border rounded-2xl p-6">
                            <div className="flex justify-between items-center mb-6">
                                <div>
                                    <h3 className="font-bold text-lg flex items-center gap-2">
                                        <Tag className="w-5 h-5 text-primary" />
                                        Affiliate Codes
                                    </h3>
                                    <p className="text-sm text-muted-foreground">Manage your brand partnerships and discount codes.</p>
                                </div>
                                <button
                                    onClick={() => setIsAddAffiliateModalOpen(true)}
                                    className="bg-primary hover:bg-primary/90 text-primary-foreground text-xs font-bold px-3 py-2 rounded-lg transition-colors flex items-center gap-2"
                                >
                                    <Plus className="w-4 h-4" /> Add Code
                                </button>
                            </div>

                            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                                {affiliates.map((aff) => (
                                    <div key={aff.id} className={cn(
                                        "group relative bg-background border rounded-xl overflow-hidden shadow-sm hover:shadow-md transition-all",
                                        !aff.isActive && "opacity-60 grayscale"
                                    )}>
                                        {/* Brand Header */}
                                        <div className={cn("h-14 w-full flex items-center justify-between px-4 text-white font-bold", aff.logo)}>
                                            <span>{aff.brand}</span>
                                            <span className="text-[10px] bg-white/20 px-2 py-0.5 rounded-full backdrop-blur-sm">
                                                {!aff.isActive ? 'Inactive' : aff.discount}
                                            </span>
                                        </div>

                                        {/* Code & Actions */}
                                        <div className="p-4">
                                            <div className="flex items-center justify-between gap-3 mb-3">
                                                <div className="flex-1 bg-muted/50 border border-dashed border-primary/20 rounded-lg px-3 py-2 flex items-center justify-between group/code cursor-pointer hover:bg-muted transition-colors"
                                                    onClick={() => navigator.clipboard.writeText(aff.code)}
                                                    title="Click to copy"
                                                >
                                                    <span className={cn("font-mono font-bold text-sm tracking-wide", !aff.isActive && "line-through opacity-50")}>{aff.code}</span>
                                                    <Copy className="w-3 h-3 text-muted-foreground group-hover/code:text-primary" />
                                                </div>
                                            </div>

                                            {aff.expirationDate && (
                                                <div className="mb-3 text-[10px] text-muted-foreground font-medium flex items-center gap-1.5">
                                                    <div className={cn("w-1.5 h-1.5 rounded-full", new Date(aff.expirationDate) < new Date() ? "bg-red-500" : "bg-green-500")}></div>
                                                    Expires: {new Date(aff.expirationDate).toLocaleDateString()}
                                                </div>
                                            )}

                                            <div className="flex gap-2">
                                                <button
                                                    onClick={() => handleToggleAffiliateStatus(aff.id)}
                                                    className={cn(
                                                        "flex-1 flex items-center justify-center gap-1.5 py-1.5 rounded-lg text-xs font-bold transition-colors border",
                                                        aff.isActive
                                                            ? "bg-background text-yellow-600 hover:bg-yellow-50 text-muted-foreground border-yellow-200"
                                                            : "bg-green-500 text-white hover:bg-green-600 border-green-500"
                                                    )}
                                                >
                                                    {aff.isActive ? <PauseCircle className="w-3 h-3" /> : <PlayCircle className="w-3 h-3" />}
                                                    {aff.isActive ? "Pause" : "Activate"}
                                                </button>
                                                <button
                                                    onClick={() => handleDeleteAffiliate(aff.id)}
                                                    className="flex items-center justify-center bg-red-500/10 hover:bg-red-500 text-red-600 hover:text-white px-3 py-1.5 rounded-lg transition-colors"
                                                >
                                                    <Trash2 className="w-3 h-3" />
                                                </button>
                                            </div>
                                        </div>
                                    </div>
                                ))}
                            </div>
                        </div>

                        {/* Inventory / Product List Section */}
                        <div className="bg-card border rounded-2xl p-6">
                            <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4 mb-6">
                                <div>
                                    <h3 className="font-bold text-lg flex items-center gap-2">
                                        <Package className="w-5 h-5 text-primary" />
                                        Product Inventory
                                    </h3>
                                    <p className="text-sm text-muted-foreground">Manage price, availability, and campaigns.</p>
                                </div>
                                <button
                                    onClick={() => setIsAddProductModalOpen(true)}
                                    className="w-full md:w-auto bg-primary hover:bg-primary/90 text-primary-foreground text-sm font-bold px-4 py-2 rounded-xl flex items-center justify-center gap-2 transition-colors"
                                >
                                    <Plus className="w-4 h-4" /> Add New Product
                                </button>
                            </div>

                            <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 gap-4">
                                {products.map((product) => {
                                    const isEditing = editingId === product.id;
                                    return (
                                        <div key={product.id} className={cn(
                                            "flex flex-col border rounded-xl overflow-hidden transition-all group bg-card hover:shadow-md relative",
                                            !product.isActive && "opacity-60 grayscale",
                                            isEditing && "ring-2 ring-primary border-primary bg-primary/5 opacity-100 grayscale-0"
                                        )}>
                                            {/* Image Area */}
                                            <div className="aspect-square bg-white p-4 relative border-b">
                                                <img src={product.image} alt={product.name} className="w-full h-full object-contain" />

                                                {/* Badges overlay */}
                                                <div className="absolute top-2 left-2 flex flex-col gap-1">
                                                    {!product.isActive && (
                                                        <span className="text-[10px] bg-black/50 text-white px-2 py-0.5 rounded-md font-bold backdrop-blur-sm flex items-center gap-1">
                                                            <PauseCircle className="w-3 h-3" /> Paused
                                                        </span>
                                                    )}
                                                    {product.tags.includes('best-seller') && <span className="text-[10px] bg-orange-500 text-white px-2 py-0.5 rounded-md font-bold flex items-center gap-1 shadow-sm"><Flame className="w-3 h-3" /> Hot</span>}
                                                    {product.salePrice && <span className="text-[10px] bg-red-600 text-white px-2 py-0.5 rounded-md font-bold shadow-sm">SALE</span>}
                                                </div>

                                                {/* Inventory Badge */}
                                                <div className="absolute bottom-2 right-2">
                                                    <span className={cn(
                                                        "text-[10px] px-2 py-0.5 rounded-md font-bold shadow-sm backdrop-blur-sm border flex items-center gap-1",
                                                        product.stock === 0 ? "bg-red-100 text-red-600 border-red-200" :
                                                            product.stock < 20 ? "bg-yellow-100 text-yellow-700 border-yellow-200" :
                                                                "bg-white/90 text-foreground border-border"
                                                    )}>
                                                        <Package className="w-3 h-3" />
                                                        {product.stock} left
                                                    </span>
                                                </div>
                                            </div>

                                            {/* Content Area */}
                                            <div className="p-3 flex-1 flex flex-col">
                                                <div className="flex-1">
                                                    <h4 className="font-bold text-sm leading-tight mb-1 line-clamp-2 min-h-[2.5rem]" title={product.name}>{product.name}</h4>
                                                    <div className="flex items-center gap-2 text-xs text-muted-foreground mb-2">
                                                        <span>{product.category}</span>
                                                        <span>•</span>
                                                        <div className="flex items-center gap-0.5">
                                                            <Star className="w-3 h-3 fill-yellow-400 text-yellow-400" />
                                                            <span>{product.rating}</span>
                                                        </div>
                                                    </div>
                                                </div>

                                                {/* Price Section */}
                                                <div className="mb-3">
                                                    {isEditing ? (
                                                        <div className="flex flex-col gap-2 animate-in fade-in">
                                                            <div className="grid grid-cols-2 gap-2">
                                                                <div>
                                                                    <label className="text-[10px] font-bold text-muted-foreground">Price</label>
                                                                    <input
                                                                        type="number"
                                                                        value={editForm.price}
                                                                        onChange={(e) => setEditForm(prev => ({ ...prev, price: e.target.value }))}
                                                                        className="w-full px-2 py-1 text-xs font-bold border rounded bg-background"
                                                                        placeholder="0.00"
                                                                    />
                                                                </div>
                                                                <div>
                                                                    <label className="text-[10px] font-bold text-muted-foreground text-red-500">Sale</label>
                                                                    <input
                                                                        type="number"
                                                                        value={editForm.salePrice}
                                                                        onChange={(e) => setEditForm(prev => ({ ...prev, salePrice: e.target.value }))}
                                                                        className="w-full px-2 py-1 text-xs font-bold border rounded bg-background text-red-600"
                                                                        placeholder="Opt"
                                                                    />
                                                                </div>
                                                            </div>
                                                            <div>
                                                                <label className="text-[10px] font-bold text-muted-foreground">Direct Purchase URL</label>
                                                                <div className="relative">
                                                                    <LinkIcon className="absolute left-2 top-1.5 w-3 h-3 text-muted-foreground" />
                                                                    <input
                                                                        value={editForm.purchaseUrl}
                                                                        onChange={(e) => setEditForm(prev => ({ ...prev, purchaseUrl: e.target.value }))}
                                                                        className="w-full pl-7 px-2 py-1 text-xs font-medium border rounded bg-background"
                                                                        placeholder="https://..."
                                                                    />
                                                                </div>
                                                            </div>
                                                        </div>
                                                    ) : (
                                                        <div className="font-mono text-sm">
                                                            {product.salePrice ? (
                                                                <span className="flex items-center gap-2">
                                                                    <span className="line-through opacity-50 text-xs">${product.price}</span>
                                                                    <span className="font-bold text-red-600 text-lg">${product.salePrice}</span>
                                                                </span>
                                                            ) : (
                                                                <span className="font-bold text-lg">${product.price}</span>
                                                            )}
                                                        </div>
                                                    )}
                                                </div>

                                                {/* Actions Footer */}
                                                <div className="border-t pt-3 -mx-3 px-3 bg-muted/10 grid grid-cols-3 gap-2">
                                                    {isEditing ? (
                                                        <>
                                                            <button onClick={() => saveEdit(product.id)} className="col-span-2 bg-green-500 hover:bg-green-600 text-white py-1.5 rounded-lg text-xs font-bold flex items-center justify-center gap-1 transition-colors">
                                                                <Save className="w-3 h-3" /> Save
                                                            </button>
                                                            <button onClick={cancelEdit} className="bg-muted hover:bg-muted/80 text-foreground py-1.5 rounded-lg text-xs font-bold flex items-center justify-center transition-colors">
                                                                <X className="w-3 h-3" />
                                                            </button>
                                                        </>
                                                    ) : (
                                                        <>
                                                            <button
                                                                onClick={() => startEditing(product)}
                                                                title="Edit"
                                                                className="flex items-center justify-center py-1.5 rounded-lg bg-background hover:bg-primary hover:text-primary-foreground border text-muted-foreground transition-colors"
                                                            >
                                                                <Pencil className="w-3.5 h-3.5" />
                                                            </button>
                                                            <button
                                                                onClick={() => handleToggleStatus(product.id)}
                                                                title={product.isActive ? "Pause" : "Activate"}
                                                                className={cn(
                                                                    "flex items-center justify-center py-1.5 rounded-lg border transition-colors",
                                                                    product.isActive
                                                                        ? "bg-background text-yellow-600 hover:bg-yellow-500 hover:text-white border-yellow-200"
                                                                        : "bg-background text-green-600 hover:bg-green-500 hover:text-white border-green-200"
                                                                )}
                                                            >
                                                                {product.isActive ? <PauseCircle className="w-3.5 h-3.5" /> : <PlayCircle className="w-3.5 h-3.5" />}
                                                            </button>
                                                            <button
                                                                onClick={() => handleDelete(product.id)}
                                                                title="Delete"
                                                                className="flex items-center justify-center py-1.5 rounded-lg bg-background hover:bg-red-500 hover:text-white border text-muted-foreground hover:border-red-500 transition-colors"
                                                            >
                                                                <Trash2 className="w-3.5 h-3.5" />
                                                            </button>
                                                        </>
                                                    )}
                                                </div>
                                            </div>
                                        </div>
                                    )
                                })}
                            </div>
                        </div>
                    </div>
                )}

                {/* Preview Tab (Live Component) */}
                {activeTab === 'preview' && (
                    <div className="bg-card border rounded-2xl p-6 animate-in fade-in">
                        <div className="mb-6 flex justify-between items-center bg-yellow-500/10 text-yellow-700 p-3 rounded-xl">
                            <span className="text-xs font-bold flex items-center gap-2">
                                <Eye className="w-4 h-4" />
                                Viewing as: Fan/Visitor
                            </span>
                        </div>
                        <CommerceShowcase products={products} />
                    </div>
                )}
            </div>

            <AddProductModal
                isOpen={isAddProductModalOpen}
                onClose={() => setIsAddProductModalOpen(false)}
                onSave={handleAddProduct}
            />

            <AddAffiliateModal
                isOpen={isAddAffiliateModalOpen}
                onClose={() => setIsAddAffiliateModalOpen(false)}
                onSave={handleAddAffiliate}
            />
        </div >
    );
}
