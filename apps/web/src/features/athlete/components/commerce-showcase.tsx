"use client";

import { ShoppingBag, Tag, ExternalLink, Copy, Check, Flame, Percent, DollarSign, Star, TrendingUp, Clock } from "lucide-react";
import { useState, useEffect } from "react";
import { cn } from "@/lib/utils";

import { AFFILIATES, PRODUCTS, Product } from "@/features/athlete/data/shop-data";

interface CommerceShowcaseProps {
    products?: Product[];
}

export function CommerceShowcase({ products: propProducts }: CommerceShowcaseProps) {
    const [filter, setFilter] = useState<'all' | 'best-seller' | 'sale' | 'top-ten'>('all');
    const [copiedCode, setCopiedCode] = useState<string | null>(null);

    // Internal state for products to handle hydration/localstorage
    const [internalProducts, setInternalProducts] = useState<Product[]>(propProducts || PRODUCTS);

    useEffect(() => {
        if (propProducts) {
            setInternalProducts(propProducts);
            return;
        }

        const saved = localStorage.getItem('athlete_shop_products');
        if (saved) {
            try {
                setInternalProducts(JSON.parse(saved));
            } catch (e) {
                console.error("Failed to parse shop products", e);
            }
        }
    }, [propProducts]);



    const handleCopy = (code: string) => {
        navigator.clipboard.writeText(code);
        setCopiedCode(code);
        setTimeout(() => setCopiedCode(null), 2000);
    };

    const getDaysLeft = (dateString?: string) => {
        if (!dateString) return null;
        const diff = new Date(dateString).getTime() - new Date().getTime();
        const days = Math.ceil(diff / (1000 * 3600 * 24));
        return days > 0 ? days : 0;
    };

    const filteredProducts = internalProducts.filter(p => {
        if (filter === 'all') return true;
        if (filter === 'sale') return !!p.salePrice;
        return p.tags.includes(filter);
    }).sort((a, b) => {
        // Simple sort logic based on filter
        if (filter === 'sale') return (a.price - (a.salePrice || a.price)) - (b.price - (b.salePrice || b.price)); // Sort by discount amount roughly
        if (filter === 'top-ten' || filter === 'best-seller') return b.rating - a.rating;
        return 0;
    });

    return (
        <div className="space-y-6">
            {/* Header */}
            <div className="flex items-center gap-2 mb-2">
                <ShoppingBag className="w-5 h-5 text-primary" />
                <h3 className="font-bold text-lg">Shop & Gear</h3>
            </div>

            {/* Affiliates Section */}
            <div className="overflow-x-auto pb-4 -mx-2 px-2 hide-scrollbar">
                <div className="flex gap-3 w-max">
                    {AFFILIATES.filter(a => a.isActive !== false).map((aff) => {
                        const daysLeft = getDaysLeft(aff.expirationDate);
                        return (
                            <div key={aff.id} className="relative group min-w-[160px] bg-card border rounded-xl overflow-hidden shadow-sm hover:shadow-md transition-all">
                                {daysLeft !== null && daysLeft <= 30 && (
                                    <div className={cn(
                                        "absolute top-0 right-0 z-10 px-2 py-0.5 text-[9px] font-black uppercase rounded-bl-lg shadow-sm flex items-center gap-1",
                                        daysLeft <= 7 ? "bg-red-500 text-white" : "bg-yellow-400 text-yellow-900"
                                    )}>
                                        <Clock className="w-2.5 h-2.5" />
                                        {daysLeft} days left
                                    </div>
                                )}
                                <div className={cn("h-16 w-full flex items-center justify-center text-white font-bold text-lg", aff.logo)}>
                                    {aff.brand}
                                </div>
                                <div className="p-3 bg-muted/30">
                                    <div className="text-xs font-bold text-primary mb-2 text-center bg-primary/10 py-1 rounded-md">{aff.discount}</div>
                                    <button
                                        onClick={() => handleCopy(aff.code)}
                                        className="w-full flex items-center justify-between bg-background border border-dashed border-primary/30 rounded-lg px-2 py-1.5 hover:bg-muted transition-colors group/btn"
                                    >
                                        <span className="font-mono text-xs font-bold truncate">{aff.code}</span>
                                        {copiedCode === aff.code ? (
                                            <Check className="w-3 h-3 text-green-500" />
                                        ) : (
                                            <Copy className="w-3 h-3 text-muted-foreground group-hover/btn:text-primary" />
                                        )}
                                    </button>
                                </div>
                            </div>
                        )
                    })}
                </div>
            </div>

            {/* Product Showcase */}
            <div className="bg-card border rounded-2xl p-4 md:p-6 shadow-sm">

                {/* Filters */}
                <div className="flex flex-wrap gap-2 mb-6">
                    <FilterButton active={filter === 'all'} onClick={() => setFilter('all')}>All Gear</FilterButton>
                    <FilterButton active={filter === 'best-seller'} onClick={() => setFilter('best-seller')} icon={Flame}>Best Sellers</FilterButton>
                    <FilterButton active={filter === 'sale'} onClick={() => setFilter('sale')} icon={Percent}>On Sale</FilterButton>
                    <FilterButton active={filter === 'top-ten'} onClick={() => setFilter('top-ten')} icon={Star}>Top Rated</FilterButton>
                </div>

                {/* Grid */}
                <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-5 gap-4">
                    {filteredProducts.map((product) => (
                        <div key={product.id} className="group bg-background rounded-xl border overflow-hidden hover:border-primary/50 transition-colors relative">
                            {/* Tags */}
                            <div className="absolute top-2 left-2 flex flex-col gap-1 z-10">
                                {product.salePrice && <span className="bg-red-500 text-white text-[10px] font-bold px-1.5 py-0.5 rounded">SALE</span>}
                                {product.tags.includes('best-seller') && <span className="bg-orange-500 text-white text-[10px] font-bold px-1.5 py-0.5 rounded flex items-center gap-0.5"><Flame className="w-3 h-3" /> HOT</span>}
                            </div>

                            {/* Image Placeholder */}
                            <div className="aspect-square w-full relative group-hover:opacity-90 transition-opacity bg-white">
                                <img src={product.image} alt={product.name} className="w-full h-full object-contain p-2" />
                            </div>

                            <div className="p-3">
                                <h4 className="font-bold text-sm leading-tight mb-1 line-clamp-2 min-h-[2.5rem]">{product.name}</h4>
                                <div className="flex items-center gap-1 mb-2">
                                    {Array.from({ length: 5 }).map((_, i) => (
                                        <Star
                                            key={i}
                                            className={cn("w-3 h-3", i < Math.floor(product.rating) ? "fill-yellow-400 text-yellow-400" : "text-muted")}
                                        />
                                    ))}
                                    <span className="text-[10px] text-muted-foreground ml-0.5">({product.rating})</span>
                                </div>
                                <div className="flex items-center justify-between">
                                    <div className="flex flex-col">
                                        {product.salePrice ? (
                                            <>
                                                <span className="text-xs text-muted-foreground line-through">${product.price}</span>
                                                <span className="font-bold text-red-600">${product.salePrice}</span>
                                            </>
                                        ) : (
                                            <span className="font-bold">${product.price}</span>
                                        )}
                                    </div>
                                    <a
                                        href={product.purchaseUrl ? (product.purchaseUrl.startsWith('http') ? product.purchaseUrl : `https://${product.purchaseUrl}`) : '#'}
                                        target="_blank"
                                        rel="noopener noreferrer"
                                        onClick={(e) => e.stopPropagation()}
                                        className="bg-primary/10 hover:bg-primary text-primary hover:text-primary-foreground p-1.5 rounded-lg transition-colors flex items-center justify-center"
                                    >
                                        <ExternalLink className="w-4 h-4" />
                                    </a>
                                </div>
                            </div>
                        </div>
                    ))}
                </div>
                {filteredProducts.length === 0 && (
                    <div className="text-center py-8 text-muted-foreground text-sm">No products found in this category.</div>
                )}
            </div>
        </div>
    );
}

function FilterButton({ children, active, onClick, icon: Icon }: { children: React.ReactNode, active: boolean, onClick: () => void, icon?: any }) {
    return (
        <button
            onClick={onClick}
            className={cn(
                "px-3 py-1.5 rounded-full text-xs font-bold border transition-all flex items-center gap-1.5",
                active ? "bg-primary text-primary-foreground border-primary" : "bg-background text-muted-foreground border-input hover:bg-muted"
            )}
        >
            {Icon && <Icon className="w-3 h-3" />}
            {children}
        </button>
    );
}
