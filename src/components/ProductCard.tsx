"use client";

import { motion } from "framer-motion";
import Image from "next/image";
import Link from "next/link";
import { FiHeart, FiShoppingBag, FiStar } from "react-icons/fi";
import { useStore } from "@/lib/store";
import type { Product } from "@/data/products";

interface ProductCardProps {
    product: Product;
    index?: number;
}

export default function ProductCard({ product, index = 0 }: ProductCardProps) {
    const { addToCart, addToWishlist, removeFromWishlist, isInWishlist } = useStore();
    const inWishlist = isInWishlist(product.id);

    const discount = Math.round(
        ((product.originalPrice - product.price) / product.originalPrice) * 100
    );

    return (
        <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: index * 0.1, duration: 0.5 }}
            className="product-card group bg-white dark:bg-luxury-midnight/80 border border-gray-100 dark:border-white/10"
        >
            {/* Image */}
            <div className="relative aspect-square overflow-hidden">
                <Image
                    src={product.image}
                    alt={product.name}
                    fill
                    className="object-cover transition-transform duration-700 group-hover:scale-110"
                    sizes="(max-width: 768px) 50vw, (max-width: 1200px) 33vw, 25vw"
                />

                {/* Overlay Actions */}
                <div className="absolute inset-0 bg-gradient-to-t from-black/40 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />

                {/* Badge */}
                {product.badge && (
                    <div className="absolute top-3 left-3 z-10">
                        <span className="px-3 py-1 text-[10px] font-bold uppercase tracking-wider text-white rounded-full bg-gradient-to-r from-primary-500 to-primary-600 shadow-lg">
                            {product.badge}
                        </span>
                    </div>
                )}

                {/* Discount */}
                {discount > 0 && (
                    <div className="absolute top-3 right-3 z-10">
                        <span className="px-2 py-1 text-[10px] font-bold text-luxury-charcoal rounded-full bg-luxury-gold">
                            -{discount}%
                        </span>
                    </div>
                )}

                {/* Hover Actions */}
                <div className="absolute bottom-3 left-3 right-3 flex gap-2 opacity-0 group-hover:opacity-100 translate-y-4 group-hover:translate-y-0 transition-all duration-300 z-10">
                    <button
                        onClick={(e) => {
                            e.preventDefault();
                            addToCart({
                                id: product.id,
                                name: product.name,
                                brand: product.brand,
                                price: product.price,
                                image: product.image,
                                shade: product.shade,
                            });
                        }}
                        className="flex-1 flex items-center justify-center gap-2 py-2.5 rounded-xl bg-white/90 dark:bg-luxury-midnight/90 backdrop-blur-sm text-sm font-semibold hover:bg-primary-500 hover:text-white transition-colors"
                    >
                        <FiShoppingBag className="w-4 h-4" />
                        Add to Bag
                    </button>
                    <button
                        onClick={(e) => {
                            e.preventDefault();
                            if (inWishlist) {
                                removeFromWishlist(product.id);
                            } else {
                                addToWishlist({
                                    id: product.id,
                                    name: product.name,
                                    brand: product.brand,
                                    price: product.price,
                                    image: product.image,
                                });
                            }
                        }}
                        className={`p-2.5 rounded-xl backdrop-blur-sm transition-colors ${inWishlist
                                ? "bg-red-500 text-white"
                                : "bg-white/90 dark:bg-luxury-midnight/90 hover:bg-red-50 dark:hover:bg-red-900/20 hover:text-red-500"
                            }`}
                    >
                        <FiHeart className="w-4 h-4" fill={inWishlist ? "currentColor" : "none"} />
                    </button>
                </div>
            </div>

            {/* Details */}
            <Link href={`/product/${product.id}`} className="block p-4">
                <div className="flex items-center gap-1 mb-1.5">
                    <div className="flex">
                        {Array.from({ length: 5 }).map((_, i) => (
                            <FiStar
                                key={i}
                                className={`w-3 h-3 ${i < Math.floor(product.rating) ? "star-filled fill-current" : "star-empty"
                                    }`}
                            />
                        ))}
                    </div>
                    <span className="text-[10px] text-gray-400">
                        ({product.reviewCount})
                    </span>
                </div>

                <p className="text-[11px] font-medium text-primary-500 uppercase tracking-wider mb-0.5">
                    {product.brand}
                </p>
                <h3 className="text-sm font-semibold line-clamp-2 mb-2 group-hover:text-primary-500 transition-colors">
                    {product.name}
                </h3>

                {product.shade && (
                    <div className="flex items-center gap-1.5 mb-2">
                        <div className="w-3 h-3 rounded-full border border-gray-200 dark:border-white/20"
                            style={{ backgroundColor: product.shade === "Ruby Red" ? "#dc2626" : product.shade === "Nude Pink" ? "#f9a8d4" : product.shade === "Berry Bliss" ? "#7c3aed" : product.shade === "Coral Crush" ? "#f97316" : product.shade === "Mauve Magic" ? "#a78bfa" : product.shade === "Plum Perfect" ? "#7e22ce" : product.shade === "Rose Petal" ? "#fb7185" : "#be123c" }} />
                        <span className="text-[10px] text-gray-400">{product.shade}</span>
                    </div>
                )}

                <div className="flex items-center gap-2">
                    <span className="text-lg font-bold">₹{product.price.toLocaleString()}</span>
                    {product.originalPrice > product.price && (
                        <span className="text-xs text-gray-400 line-through">
                            ₹{product.originalPrice.toLocaleString()}
                        </span>
                    )}
                </div>

                {!product.inStock && (
                    <span className="inline-block mt-2 text-[10px] px-2 py-0.5 rounded-full bg-red-50 dark:bg-red-900/20 text-red-500 font-medium">
                        Out of Stock
                    </span>
                )}
            </Link>
        </motion.div>
    );
}
