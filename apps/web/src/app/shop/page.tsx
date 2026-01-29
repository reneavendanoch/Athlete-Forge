"use client";

import { MainNav } from "@/components/layout/main-nav";
import { SiteFooter } from "@/components/layout/footer";
import { PRODUCTS } from "@/features/shop/data/products";
import { Star, Filter, ArrowRight, ExternalLink } from "lucide-react";
import { cn } from "@/lib/utils";
import { Button } from "@/components/ui/button";

export default function ShopPage() {
    // Cart logic removed for affiliate mode

    return (
        <div className="min-h-screen bg-background">
            <MainNav />

            {/* Hero Section */}
            <div className="relative h-[40vh] min-h-[400px] flex items-center justify-center overflow-hidden border-b">
                <div className="absolute inset-0 bg-black/60 z-10" />
                <div className="absolute inset-0 bg-[url('https://images.unsplash.com/photo-1556906781-9a412961d289?auto=format&fit=crop&q=80')] bg-cover bg-center bg-no-repeat" />

                <div className="relative z-20 container mx-auto px-4 text-center text-white">
                    <span className="inline-block px-3 py-1 rounded-full bg-white/10 backdrop-blur-md text-xs font-bold uppercase tracking-widest mb-4 border border-white/20">
                        Official Merch
                    </span>
                    <h1 className="text-5xl md:text-7xl font-black tracking-tighter mb-6">
                        WEAR THE <span className="text-transparent bg-clip-text bg-gradient-to-r from-yellow-400 to-orange-500">GRIND</span>
                    </h1>
                    <p className="text-lg md:text-xl text-white/80 max-w-2xl mx-auto mb-8">
                        Premium apparel and gear designed for elite performance. Wear what the pros wear.
                    </p>
                    <div className="flex items-center justify-center gap-4">
                        <Button size="lg" className="bg-white text-black hover:bg-white/90 font-bold rounded-full">
                            Shop Latest Drop
                        </Button>
                    </div>
                </div>
            </div>

            <div className="container mx-auto px-4 py-12">
                {/* Filters & Header */}
                <div className="flex flex-col md:flex-row items-center justify-between gap-6 mb-12">
                    <div className="flex items-center gap-2 overflow-x-auto pb-2 w-full md:w-auto">
                        {['All', 'Apparel', 'Kits', 'Equipment', 'Accessories'].map((cat, i) => (
                            <button
                                key={cat}
                                className={cn(
                                    "px-4 py-2 rounded-full text-sm font-bold whitespace-nowrap transition-all",
                                    i === 0 ? "bg-foreground text-background" : "bg-muted hover:bg-muted/80"
                                )}
                            >
                                {cat}
                            </button>
                        ))}
                    </div>

                    <div className="flex items-center gap-4 ml-auto">
                        <button className="flex items-center gap-2 text-sm font-bold text-muted-foreground hover:text-foreground">
                            <Filter className="w-4 h-4" /> Filter
                        </button>
                        <div className="h-6 w-px bg-border" />
                        <div className="relative">
                            {/* Cart removed for affiliate mode */}
                        </div>
                    </div>
                </div>

                {/* Product Grid */}
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-x-8 gap-y-12">
                    {PRODUCTS.map((product) => (
                        <div key={product.id} className="group cursor-pointer">
                            <div className="aspect-square relative overflow-hidden rounded-2xl bg-muted mb-4">
                                <img
                                    src={product.image}
                                    alt={product.name}
                                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                                />
                                {product.badge && (
                                    <div className="absolute top-3 left-3 px-2 py-1 bg-black/80 backdrop-blur-sm text-white text-[10px] font-bold uppercase tracking-wider rounded">
                                        {product.badge}
                                    </div>
                                )}
                                <div className="absolute bottom-0 inset-x-0 p-4 bg-gradient-to-t from-black/60 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-end justify-center">
                                    <a
                                        href={product.purchaseUrl}
                                        target="_blank"
                                        rel="noopener noreferrer"
                                        onClick={(e) => e.stopPropagation()}
                                        className="w-full bg-white text-black font-bold py-3 rounded-xl hover:bg-white/90 transition-colors transform translate-y-4 group-hover:translate-y-0 duration-300 flex items-center justify-center gap-2"
                                    >
                                        Shop Now <ExternalLink className="w-4 h-4" />
                                    </a>
                                </div>
                            </div>
                            <div className="space-y-1">
                                <div className="flex justify-between items-start">
                                    <h3 className="font-bold text-lg leading-tight group-hover:text-primary transition-colors">{product.name}</h3>
                                    <div className="flex items-center gap-1 text-xs font-medium bg-yellow-400/10 text-yellow-600 px-1.5 py-0.5 rounded">
                                        <Star className="w-3 h-3 fill-current" />
                                        {product.rating}
                                    </div>
                                </div>
                                <p className="text-sm text-muted-foreground">{product.category}</p>
                                <div className="font-mono font-bold">${product.price}</div>
                            </div>
                        </div>
                    ))}
                </div>

                {/* Newsletter / Promo */}
                <div className="mt-20 rounded-3xl bg-foreground text-background p-8 md:p-12 relative overflow-hidden text-center">
                    <div className="relative z-10 max-w-2xl mx-auto space-y-6">
                        <h2 className="text-3xl md:text-5xl font-black tracking-tight">
                            Unlock <span className="text-yellow-400">20% OFF</span> Your First Order
                        </h2>
                        <p className="text-lg text-background/80">
                            Join the Athlete Forge Insider list for exclusive drops, early access, and member-only discounts.
                        </p>
                        <div className="flex flex-col sm:flex-row gap-2 max-w-md mx-auto">
                            <input
                                type="email"
                                placeholder="Enter your email"
                                className="flex-1 px-4 py-3 rounded-xl bg-background text-foreground font-medium placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-yellow-400"
                            />
                            <button className="px-6 py-3 bg-yellow-400 hover:bg-yellow-300 text-black font-bold rounded-xl transition-colors">
                                Subscribe
                            </button>
                        </div>
                    </div>
                    {/* Abstract background elements */}
                    <div className="absolute top-0 right-0 w-64 h-64 bg-white/5 rounded-full blur-3xl -translate-y-1/2 translate-x-1/2" />
                    <div className="absolute bottom-0 left-0 w-64 h-64 bg-yellow-400/10 rounded-full blur-3xl translate-y-1/2 -translate-x-1/2" />
                </div>
            </div>

            <SiteFooter />
        </div>
    );
}
