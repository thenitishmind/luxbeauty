"use client";

import { motion } from "framer-motion";
import Image from "next/image";
import Link from "next/link";
import { brands, products } from "@/data/products";
import { FiArrowRight, FiExternalLink } from "react-icons/fi";

export default function BrandsPage() {
    return (
        <div className="min-h-screen">
            {/* Hero */}
            <div className="relative py-16 luxury-gradient-bg">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center relative z-10">
                    <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}>
                        <h1 className="font-display text-4xl md:text-5xl font-bold text-white mb-3">
                            Our <span className="gold-text">Premium</span> Brands
                        </h1>
                        <p className="text-gray-300 text-lg max-w-2xl mx-auto">
                            Explore our curated collection of world-renowned beauty brands
                        </p>
                    </motion.div>
                </div>
                <div className="absolute bottom-0 left-0 w-96 h-96 bg-luxury-gold/10 rounded-full blur-3xl" />
            </div>

            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
                <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
                    {brands.map((brand, i) => {
                        const brandProducts = products.filter((p) => p.brand === brand.name);
                        const productCount = brandProducts.length;
                        const avgRating = brandProducts.reduce((sum, p) => sum + p.rating, 0) / productCount;

                        return (
                            <motion.div
                                key={brand.id}
                                initial={{ opacity: 0, y: 30 }}
                                whileInView={{ opacity: 1, y: 0 }}
                                viewport={{ once: true }}
                                transition={{ delay: i * 0.1 }}
                            >
                                <div
                                    className="block glass-card rounded-2xl p-6 bg-white dark:bg-luxury-midnight/60 border border-gray-100 dark:border-white/10 hover:border-primary-300 dark:hover:border-primary-500/30 transition-all duration-300 group hover:-translate-y-2 hover:shadow-xl"
                                >
                                    <Link href={`/products?brand=${encodeURIComponent(brand.name)}`}>
                                        <div className="flex items-center gap-4 mb-4">
                                            <div
                                                className="w-14 h-14 rounded-2xl overflow-hidden border-2 transition-colors"
                                                style={{ borderColor: brand.color }}
                                            >
                                                <Image
                                                    src={brand.logo}
                                                    alt={brand.name}
                                                    width={56}
                                                    height={56}
                                                    className="object-cover w-full h-full"
                                                />
                                            </div>
                                            <div>
                                                <h3 className="font-display text-lg font-bold group-hover:text-primary-500 transition-colors">
                                                    {brand.name}
                                                </h3>
                                                <p className="text-xs text-gray-400">{brand.tagline}</p>
                                            </div>
                                        </div>

                                        <p className="text-sm text-gray-500 dark:text-gray-400 mb-4 line-clamp-2">
                                            {brand.description}
                                        </p>

                                        <div className="flex items-center justify-between text-xs text-gray-400">
                                            <span>{productCount} Products</span>
                                            <span>⭐ {avgRating.toFixed(1)} avg</span>
                                        </div>

                                        <div className="mt-4 flex items-center gap-1 text-sm font-medium text-primary-500 opacity-0 group-hover:opacity-100 transition-opacity">
                                            Shop Now <FiArrowRight className="w-4 h-4" />
                                        </div>
                                    </Link>

                                    {/* Visit Original Website */}
                                    <a
                                        href={brand.website}
                                        target="_blank"
                                        rel="noopener noreferrer"
                                        className="mt-3 flex items-center justify-center gap-2 w-full py-2.5 rounded-xl border border-luxury-gold/40 text-luxury-gold hover:bg-luxury-gold hover:text-luxury-charcoal text-xs font-semibold transition-all duration-300"
                                        onClick={(e) => e.stopPropagation()}
                                    >
                                        <FiExternalLink className="w-3.5 h-3.5" />
                                        Visit {brand.name} Website
                                    </a>
                                </div>
                            </motion.div>
                        );
                    })}
                </div>
            </div>
        </div>
    );
}
