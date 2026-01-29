"use client";

import { useState } from "react";
import { X, Tag, Percent, Link as LinkIcon, Building2, Calendar } from "lucide-react";
import { cn } from "@/lib/utils";
import { Affiliate } from "@/features/athlete/data/shop-data";

interface AddAffiliateModalProps {
    isOpen: boolean;
    onClose: () => void;
    onSave: (affiliate: Affiliate) => void;
}

type BrandColor = 'bg-slate-900' | 'bg-blue-600' | 'bg-red-600' | 'bg-purple-600' | 'bg-red-500' | 'bg-green-600' | 'bg-orange-500' | 'bg-pink-500';

const BRAND_COLORS: { value: BrandColor, label: string }[] = [
    { value: 'bg-slate-900', label: 'Black' },
    { value: 'bg-blue-600', label: 'Blue' },
    { value: 'bg-red-600', label: 'Red' },
    { value: 'bg-purple-600', label: 'Purple' },
    { value: 'bg-green-600', label: 'Green' },
    { value: 'bg-orange-500', label: 'Orange' },
    { value: 'bg-pink-500', label: 'Pink' },
];

export function AddAffiliateModal({ isOpen, onClose, onSave }: AddAffiliateModalProps) {
    const [isLoading, setIsLoading] = useState(false);
    const [formData, setFormData] = useState<Partial<Affiliate>>({
        brand: "",
        code: "",
        discount: "",
        url: "#",
        logo: "bg-slate-900",
        isActive: true,
        expirationDate: ""
    });

    if (!isOpen) return null;

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        setIsLoading(true);

        // Simulate network delay
        await new Promise(resolve => setTimeout(resolve, 600));

        const newAffiliate: Affiliate = {
            id: Date.now().toString(),
            brand: formData.brand || "New Brand",
            code: formData.code?.toUpperCase() || "CODE",
            discount: formData.discount || "0% OFF",
            logo: formData.logo || "bg-slate-900",
            url: formData.url || "#",
            isActive: true,
            expirationDate: formData.expirationDate
        };

        onSave(newAffiliate);
        setIsLoading(false);
        onClose();

        // Reset form
        setFormData({
            brand: "",
            code: "",
            discount: "",
            url: "#",
            logo: "bg-slate-900",
            isActive: true,
            expirationDate: ""
        });
    };

    return (
        <div className="fixed inset-0 z-[200] flex items-center justify-center p-4 bg-black/50 backdrop-blur-sm animate-in fade-in">
            <div className="bg-card border text-card-foreground p-6 rounded-3xl shadow-2xl w-full max-w-md animate-in zoom-in-95">
                <div className="flex justify-between items-center mb-6">
                    <h3 className="font-black text-xl flex items-center gap-2">
                        <Tag className="w-6 h-6 text-primary" />
                        Add Affiliate Code
                    </h3>
                    <button onClick={onClose} className="p-2 hover:bg-muted rounded-full transition-colors">
                        <X className="w-5 h-5 text-muted-foreground" />
                    </button>
                </div>

                <form onSubmit={handleSubmit} className="space-y-4">
                    {/* Brand Name */}
                    <div>
                        <label className="text-xs font-bold uppercase text-muted-foreground mb-1 block">Brand Name</label>
                        <div className="relative">
                            <Building2 className="absolute left-3 top-2.5 w-4 h-4 text-muted-foreground" />
                            <input
                                required
                                value={formData.brand}
                                onChange={e => setFormData({ ...formData, brand: e.target.value })}
                                className="w-full bg-muted/30 border rounded-xl py-2.5 pl-9 pr-4 focus:ring-2 ring-primary outline-none font-medium"
                                placeholder="e.g. Nike"
                            />
                        </div>
                    </div>

                    <div className="grid grid-cols-2 gap-4">
                        {/* Discount Code */}
                        <div>
                            <label className="text-xs font-bold uppercase text-muted-foreground mb-1 block">Code</label>
                            <div className="relative">
                                <Tag className="absolute left-3 top-2.5 w-4 h-4 text-muted-foreground" />
                                <input
                                    required
                                    value={formData.code}
                                    onChange={e => setFormData({ ...formData, code: e.target.value.toUpperCase() })}
                                    className="w-full bg-muted/30 border rounded-xl py-2.5 pl-9 pr-4 focus:ring-2 ring-primary outline-none font-mono font-bold uppercase"
                                    placeholder="SAVE20"
                                />
                            </div>
                        </div>

                        {/* Discount Value */}
                        <div>
                            <label className="text-xs font-bold uppercase text-muted-foreground mb-1 block">Discount</label>
                            <div className="relative">
                                <Percent className="absolute left-3 top-2.5 w-4 h-4 text-muted-foreground" />
                                <input
                                    required
                                    value={formData.discount}
                                    onChange={e => setFormData({ ...formData, discount: e.target.value })}
                                    className="w-full bg-muted/30 border rounded-xl py-2.5 pl-9 pr-4 focus:ring-2 ring-primary outline-none font-medium"
                                    placeholder="20% OFF"
                                />
                            </div>
                        </div>
                    </div>

                    {/* Expiration Date */}
                    <div>
                        <label className="text-xs font-bold uppercase text-muted-foreground mb-1 block">Expiration Date (Optional)</label>
                        <div className="relative">
                            <Calendar className="absolute left-3 top-2.5 w-4 h-4 text-muted-foreground" />
                            <input
                                type="date"
                                value={formData.expirationDate}
                                onChange={e => setFormData({ ...formData, expirationDate: e.target.value })}
                                className="w-full bg-muted/30 border rounded-xl py-2.5 pl-9 pr-4 focus:ring-2 ring-primary outline-none font-medium"
                            />
                        </div>
                    </div>

                    {/* Brand Color Picker */}
                    <div>
                        <label className="text-xs font-bold uppercase text-muted-foreground mb-2 block">Brand Color</label>
                        <div className="flex flex-wrap gap-2">
                            {BRAND_COLORS.map((color) => (
                                <button
                                    type="button"
                                    key={color.value}
                                    onClick={() => setFormData({ ...formData, logo: color.value })}
                                    className={cn(
                                        "w-8 h-8 rounded-full transition-all border-2",
                                        color.value,
                                        formData.logo === color.value ? "border-primary scale-110 shadow-md ring-2 ring-primary/20" : "border-transparent opacity-70 hover:opacity-100"
                                    )}
                                    title={color.label}
                                />
                            ))}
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
                            {isLoading ? "Saving..." : "Create Code"}
                        </button>
                    </div>
                </form>
            </div>
        </div>
    );
}
