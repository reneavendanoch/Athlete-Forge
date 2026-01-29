"use client";

import { useState } from "react";
import { X, Package, DollarSign, Tag, Image as ImageIcon, Box, Link as LinkIcon } from "lucide-react";
import { cn } from "@/lib/utils";
import { Product } from "@/features/athlete/data/shop-data";

interface AddProductModalProps {
    isOpen: boolean;
    onClose: () => void;
    onSave: (product: Product) => void;
}

export function AddProductModal({ isOpen, onClose, onSave }: AddProductModalProps) {
    const [isLoading, setIsLoading] = useState(false);
    const [formData, setFormData] = useState<Partial<Product>>({
        name: "",
        category: "Gear",
        price: 0,
        stock: 0,
        isActive: true,
        rating: 5.0,
        tags: [],
        tags: [],
        image: "https://via.placeholder.com/150", // Default placeholder
        purchaseUrl: ""
    });

    if (!isOpen) return null;

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        setIsLoading(true);

        // Simulate network delay
        await new Promise(resolve => setTimeout(resolve, 800));

        const newProduct: Product = {
            id: Date.now().toString(),
            name: formData.name || "New Product",
            category: formData.category || "Gear",
            price: Number(formData.price) || 0,
            salePrice: formData.salePrice ? Number(formData.salePrice) : undefined,
            image: formData.image || "https://via.placeholder.com/150",
            tags: formData.tags || [],
            rating: 5.0, // Default new product rating
            isActive: true,
            stock: Number(formData.stock) || 0,
            purchaseUrl: formData.purchaseUrl
        };

        onSave(newProduct);
        setIsLoading(false);
        onClose();
    };

    return (
        <div className="fixed inset-0 z-[200] flex items-center justify-center p-4 bg-black/50 backdrop-blur-sm animate-in fade-in">
            <div className="bg-card border text-card-foreground p-6 rounded-3xl shadow-2xl w-full max-w-lg animate-in zoom-in-95">
                <div className="flex justify-between items-center mb-6">
                    <h3 className="font-black text-xl flex items-center gap-2">
                        <Package className="w-6 h-6 text-primary" />
                        Add New Product
                    </h3>
                    <button onClick={onClose} className="p-2 hover:bg-muted rounded-full transition-colors">
                        <X className="w-5 h-5 text-muted-foreground" />
                    </button>
                </div>

                <form onSubmit={handleSubmit} className="space-y-5">
                    {/* Name */}
                    <div>
                        <label className="text-xs font-bold uppercase text-muted-foreground mb-1 block">Product Name</label>
                        <input
                            required
                            value={formData.name}
                            onChange={e => setFormData({ ...formData, name: e.target.value })}
                            className="w-full bg-muted/30 border rounded-xl py-2.5 px-4 focus:ring-2 ring-primary outline-none font-medium"
                            placeholder="e.g. Pro Signature Jersey"
                        />
                    </div>

                    <div className="grid grid-cols-2 gap-4">
                        {/* Category */}
                        <div>
                            <label className="text-xs font-bold uppercase text-muted-foreground mb-1 block">Category</label>
                            <select
                                value={formData.category}
                                onChange={e => setFormData({ ...formData, category: e.target.value })}
                                className="w-full bg-muted/30 border rounded-xl py-2.5 px-4 focus:ring-2 ring-primary outline-none font-medium"
                            >
                                <option value="Gear">Gear</option>
                                <option value="Apparel">Apparel</option>
                                <option value="Nutrition">Nutrition</option>
                                <option value="Training">Training</option>
                                <option value="Accessories">Accessories</option>
                            </select>
                        </div>

                        {/* Stock / Inventory */}
                        <div>
                            <label className="text-xs font-bold uppercase text-muted-foreground mb-1 block">Inventory Amount</label>
                            <div className="relative">
                                <Box className="absolute left-3 top-2.5 w-4 h-4 text-muted-foreground" />
                                <input
                                    type="number"
                                    min="0"
                                    required
                                    value={formData.stock}
                                    onChange={e => setFormData({ ...formData, stock: Number(e.target.value) })}
                                    className="w-full bg-muted/30 border rounded-xl py-2.5 pl-9 pr-4 focus:ring-2 ring-primary outline-none font-medium"
                                    placeholder="0"
                                />
                            </div>
                        </div>
                    </div>

                    <div className="grid grid-cols-2 gap-4">
                        {/* Price */}
                        <div>
                            <label className="text-xs font-bold uppercase text-muted-foreground mb-1 block">Price ($)</label>
                            <div className="relative">
                                <DollarSign className="absolute left-3 top-2.5 w-4 h-4 text-muted-foreground" />
                                <input
                                    type="number"
                                    min="0"
                                    step="0.01"
                                    required
                                    value={formData.price}
                                    onChange={e => setFormData({ ...formData, price: Number(e.target.value) })}
                                    className="w-full bg-muted/30 border rounded-xl py-2.5 pl-9 pr-4 focus:ring-2 ring-primary outline-none font-medium"
                                    placeholder="0.00"
                                />
                            </div>
                        </div>

                        {/* Sale Price */}
                        <div>
                            <label className="text-xs font-bold uppercase text-muted-foreground mb-1 block text-red-500">Sale Price (Optional)</label>
                            <div className="relative">
                                <DollarSign className="absolute left-3 top-2.5 w-4 h-4 text-red-500/50" />
                                <input
                                    type="number"
                                    min="0"
                                    step="0.01"
                                    value={formData.salePrice || ""}
                                    onChange={e => setFormData({ ...formData, salePrice: e.target.value ? Number(e.target.value) : undefined })}
                                    className="w-full bg-muted/30 border rounded-xl py-2.5 pl-9 pr-4 focus:ring-2 ring-red-500 outline-none font-medium text-red-600"
                                    placeholder="Opt"
                                />
                            </div>
                        </div>
                    </div>

                    {/* Purchase URL */}
                    <div>
                        <label className="text-xs font-bold uppercase text-muted-foreground mb-1 block">Purchase Link (URL)</label>
                        <div className="relative">
                            <LinkIcon className="absolute left-3 top-2.5 w-4 h-4 text-muted-foreground" />
                            <input
                                value={formData.purchaseUrl}
                                onChange={e => setFormData({ ...formData, purchaseUrl: e.target.value })}
                                className="w-full bg-muted/30 border rounded-xl py-2.5 pl-9 pr-4 focus:ring-2 ring-primary outline-none font-medium text-blue-600"
                                placeholder="https://store.brand.com/product..."
                            />
                        </div>
                    </div>

                    {/* Image URL (Mock) */}
                    <div>
                        <label className="text-xs font-bold uppercase text-muted-foreground mb-1 block">Image URL</label>
                        <div className="relative">
                            <ImageIcon className="absolute left-3 top-2.5 w-4 h-4 text-muted-foreground" />
                            <input
                                value={formData.image}
                                onChange={e => setFormData({ ...formData, image: e.target.value })}
                                className="w-full bg-muted/30 border rounded-xl py-2.5 pl-9 pr-4 focus:ring-2 ring-primary outline-none text-sm text-muted-foreground"
                                placeholder="https://..."
                            />
                        </div>
                    </div>

                    <div className="pt-2">
                        <button
                            type="submit"
                            disabled={isLoading}
                            className={cn(
                                "w-full bg-primary text-primary-foreground font-black py-4 rounded-xl shadow-lg hover:shadow-primary/25 hover:scale-[1.01] transition-all flex items-center justify-center gap-2",
                                isLoading && "opacity-70 cursor-not-allowed"
                            )}
                        >
                            {isLoading ? "creating..." : "Create Product Listing"}
                        </button>
                    </div>
                </form>
            </div>
        </div>
    );
}
