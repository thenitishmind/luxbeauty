"use client";

import { motion } from "framer-motion";
import Image from "next/image";
import Link from "next/link";
import { useStore } from "@/lib/store";
import { FiHeart, FiShoppingBag, FiTrash2, FiArrowRight } from "react-icons/fi";

export default function WishlistPage() {
    const { wishlist, removeFromWishlist, addToCart } = useStore();

    return (
        <div className="min-h-screen">
            {/* Hero */}
            <div className="relative py-16 luxury-gradient-bg">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center relative z-10">
                    <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}>
                        <h1 className="font-display text-4xl md:text-5xl font-bold text-white mb-3">
                            My <span className="gold-text">Wishlist</span>
                        </h1>
                        <p className="text-gray-300">
                            {wishlist.length} {wishlist.length === 1 ? "item" : "items"} saved
                        </p>
                    </motion.div>
                </div>
            </div>

            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
                {wishlist.length === 0 ? (
                    <div className="text-center py-20">
                        <FiHeart className="w-20 h-20 text-gray-200 dark:text-gray-700 mx-auto mb-6" />
                        <h2 className="font-display text-2xl font-bold mb-3">Your wishlist is empty</h2>
                        <p className="text-gray-400 mb-6">Save products you love to your wishlist</p>
                        <Link href="/products" className="btn-primary inline-flex items-center gap-2">
                            Browse Products <FiArrowRight />
                        </Link>
                    </div>
                ) : (
                    <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4 md:gap-6">
                        {wishlist.map((item, i) => (
                            <motion.div
                                key={item.id}
                                initial={{ opacity: 0, y: 20 }}
                                animate={{ opacity: 1, y: 0 }}
                                transition={{ delay: i * 0.1 }}
                                className="product-card bg-white dark:bg-luxury-midnight/80 border border-gray-100 dark:border-white/10 rounded-2xl overflow-hidden group"
                            >
                                <Link href={`/product/${item.id}`} className="block">
                                    <div className="relative aspect-square overflow-hidden">
                                        <Image
                                            src={item.image}
                                            alt={item.name}
                                            fill
                                            className="object-cover transition-transform duration-500 group-hover:scale-110"
                                        />
                                    </div>
                                </Link>

                                <div className="p-4">
                                    <p className="text-[11px] font-medium text-primary-500 uppercase tracking-wider mb-0.5">
                                        {item.brand}
                                    </p>
                                    <h3 className="text-sm font-semibold line-clamp-2 mb-2">{item.name}</h3>
                                    <p className="text-lg font-bold mb-3">₹{item.price.toLocaleString()}</p>

                                    <div className="flex gap-2">
                                        <button
                                            onClick={() => {
                                                addToCart({
                                                    id: item.id,
                                                    name: item.name,
                                                    brand: item.brand,
                                                    price: item.price,
                                                    image: item.image,
                                                });
                                            }}
                                            className="flex-1 flex items-center justify-center gap-1.5 py-2 rounded-xl bg-primary-500 text-white text-xs font-semibold hover:bg-primary-600 transition-colors"
                                        >
                                            <FiShoppingBag className="w-3.5 h-3.5" />
                                            Add to Bag
                                        </button>
                                        <button
                                            onClick={() => removeFromWishlist(item.id)}
                                            className="px-3 py-2 rounded-xl border border-gray-200 dark:border-white/10 text-red-400 hover:bg-red-50 dark:hover:bg-red-900/20 transition-colors"
                                        >
                                            <FiTrash2 className="w-3.5 h-3.5" />
                                        </button>
                                    </div>
                                </div>
                            </motion.div>
                        ))}
                    </div>
                )}
            </div>
        </div>
    );
}
