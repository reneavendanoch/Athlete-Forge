"use client";

import { motion } from "framer-motion";
import { StoreProduct } from "@/lib/fan/nexus-engine";
import { ShoppingCart, Lock, Clock, ExternalLink } from "lucide-react";

interface StoreGridProps {
    products: StoreProduct[];
}

export function StoreGrid({ products }: StoreGridProps) {
    return (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
            {products.map((product, i) => (
                <ProductCard key={product.id} product={product} index={i} />
            ))}
        </div>
    );
}

function ProductCard({ product, index }: { product: StoreProduct, index: number }) {
    const isLocked = false; // Logic for tier checking could go here

    return (
        <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: index * 0.05 }}
            className="group relative bg-[#0a0a0a] border border-white/5 rounded-2xl overflow-hidden hover:border-white/20 transition-all hover:-translate-y-1"
        >
            {/* Image container */}
            <div className="aspect-[4/5] relative overflow-hidden bg-white/5">
                <img
                    src={product.image}
                    alt={product.title}
                    className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
                />

                {/* Overlay actions */}
                <div className="absolute inset-x-0 bottom-0 p-4 bg-gradient-to-t from-black/80 to-transparent translate-y-full group-hover:translate-y-0 transition-transform duration-300 flex items-center justify-between">
                    <a
                        href={product.purchaseUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="w-full bg-white text-black font-bold py-2 rounded-lg flex items-center justify-center gap-2 hover:bg-gray-200 transition-colors cursor-pointer"
                        onClick={(e) => e.stopPropagation()}
                    >
                        <span>Buy Now</span>
                        <ExternalLink className="w-4 h-4" />
                    </a>
                </div>

                {/* Badges */}
                <div className="absolute top-3 left-3 flex flex-col gap-2">
                    {product.tier && (
                        <span className="bg-yellow-500/90 text-black text-[10px] font-bold px-2 py-1 rounded backdrop-blur-md uppercase flex items-center gap-1">
                            <Lock className="w-3 h-3" />
                            {product.tier} Only
                        </span>
                    )}
                    {product.limitedStock && (
                        <span className="bg-red-500/90 text-white text-[10px] font-bold px-2 py-1 rounded backdrop-blur-md uppercase">
                            Low Stock: {product.limitedStock} left
                        </span>
                    )}
                </div>
            </div>

            {/* Info */}
            <div className="p-4">
                <h3 className="font-bold text-white text-sm line-clamp-1 mb-1 group-hover:text-blue-400 transition-colors">{product.title}</h3>

                <div className="flex items-center justify-between">
                    <div className="flex flex-col">
                        <span className="text-xs text-white/40 capitalize">{product.category}</span>
                    </div>

                    <div className="flex items-center gap-2 text-right">
                        {product.discountPrice ? (
                            <>
                                <span className="text-xs text-white/30 line-through">${product.price}</span>
                                <span className="text-sm font-bold text-green-400">${product.discountPrice}</span>
                            </>
                        ) : (
                            <span className="text-sm font-bold text-white">${product.price}</span>
                        )}
                    </div>
                </div>
            </div>
        </motion.div>
    );
}
