"use client";

import { useState } from "react";
import { useParams } from "next/navigation";
import Image from "next/image";
import Link from "next/link";
import { motion } from "framer-motion";
import { useStore } from "@/lib/store";
import { getProductById, getProductsByBrand, getBrandByName } from "@/data/products";
import ProductCard from "@/components/ProductCard";
import {
    FiStar,
    FiHeart,
    FiShoppingBag,
    FiTruck,
    FiShield,
    FiRefreshCw,
    FiMinus,
    FiPlus,
    FiChevronRight,
    FiExternalLink,
} from "react-icons/fi";

export default function ProductDetailPage() {
    const params = useParams();
    const product = getProductById(params.id as string);
    const [selectedImage, setSelectedImage] = useState(0);
    const [quantity, setQuantity] = useState(1);
    const [activeTab, setActiveTab] = useState<"description" | "reviews">("description");

    const { addToCart, addToWishlist, removeFromWishlist, isInWishlist } = useStore();

    if (!product) {
        return (
            <div className="min-h-screen flex items-center justify-center">
                <div className="text-center">
                    <p className="text-6xl mb-4">😢</p>
                    <h2 className="font-display text-2xl font-bold mb-2">Product Not Found</h2>
                    <p className="text-gray-400 mb-6">The product you&apos;re looking for doesn&apos;t exist.</p>
                    <Link href="/products" className="btn-primary">Browse Products</Link>
                </div>
            </div>
        );
    }

    const inWishlist = isInWishlist(product.id);
    const brand = getBrandByName(product.brand);
    const relatedProducts = getProductsByBrand(product.brand)
        .filter((p) => p.id !== product.id)
        .slice(0, 4);
    const discount = Math.round(
        ((product.originalPrice - product.price) / product.originalPrice) * 100
    );

    return (
        <div className="min-h-screen">
            {/* Breadcrumb */}
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4">
                <nav className="flex items-center gap-2 text-xs text-gray-400">
                    <Link href="/" className="hover:text-primary-500 transition-colors">Home</Link>
                    <FiChevronRight className="w-3 h-3" />
                    <Link href="/products" className="hover:text-primary-500 transition-colors">Products</Link>
                    <FiChevronRight className="w-3 h-3" />
                    <Link href={`/products?category=${product.category}`} className="hover:text-primary-500 transition-colors capitalize">
                        {product.category === "cream" ? "Skincare" : product.category + "s"}
                    </Link>
                    <FiChevronRight className="w-3 h-3" />
                    <span className="text-gray-600 dark:text-gray-300 truncate max-w-[200px]">{product.name}</span>
                </nav>
            </div>

            {/* Product Section */}
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pb-20">
                <div className="grid lg:grid-cols-2 gap-10 lg:gap-16">
                    {/* Images */}
                    <motion.div
                        initial={{ opacity: 0, x: -30 }}
                        animate={{ opacity: 1, x: 0 }}
                        transition={{ duration: 0.5 }}
                    >
                        <div className="relative aspect-square rounded-2xl overflow-hidden bg-gray-100 dark:bg-luxury-midnight/50 mb-4">
                            <Image
                                src={product.images[selectedImage]}
                                alt={product.name}
                                fill
                                className="object-cover"
                                priority
                            />
                            {product.badge && (
                                <span className="absolute top-4 left-4 px-3 py-1.5 text-xs font-bold uppercase tracking-wider text-white rounded-full bg-gradient-to-r from-primary-500 to-primary-600 shadow-lg">
                                    {product.badge}
                                </span>
                            )}
                            {discount > 0 && (
                                <span className="absolute top-4 right-4 px-2.5 py-1 text-xs font-bold text-luxury-charcoal rounded-full bg-luxury-gold">
                                    -{discount}%
                                </span>
                            )}
                        </div>

                        {/* Thumbnail Gallery */}
                        <div className="flex gap-3 overflow-x-auto pb-2">
                            {product.images.map((img, i) => (
                                <button
                                    key={i}
                                    onClick={() => setSelectedImage(i)}
                                    className={`relative w-20 h-20 rounded-xl overflow-hidden flex-shrink-0 border-2 transition-colors ${selectedImage === i
                                        ? "border-primary-500"
                                        : "border-gray-200 dark:border-white/10 hover:border-primary-300"
                                        }`}
                                >
                                    <Image src={img} alt="" fill className="object-cover" />
                                </button>
                            ))}
                        </div>
                    </motion.div>

                    {/* Details */}
                    <motion.div
                        initial={{ opacity: 0, x: 30 }}
                        animate={{ opacity: 1, x: 0 }}
                        transition={{ duration: 0.5, delay: 0.1 }}
                        className="flex flex-col"
                    >
                        <Link
                            href={`/products?brand=${encodeURIComponent(product.brand)}`}
                            className="text-sm font-semibold text-primary-500 uppercase tracking-wider hover:text-primary-600 transition-colors mb-1"
                        >
                            {product.brand}
                        </Link>

                        <h1 className="font-display text-2xl md:text-3xl font-bold mb-3">
                            {product.name}
                        </h1>

                        {/* Rating */}
                        <div className="flex items-center gap-3 mb-4">
                            <div className="flex">
                                {Array.from({ length: 5 }).map((_, i) => (
                                    <FiStar
                                        key={i}
                                        className={`w-4 h-4 ${i < Math.floor(product.rating)
                                            ? "star-filled fill-current"
                                            : "star-empty"
                                            }`}
                                    />
                                ))}
                            </div>
                            <span className="text-sm font-medium">{product.rating.toFixed(1)}</span>
                            <span className="text-sm text-gray-400">
                                ({product.reviewCount} reviews)
                            </span>
                        </div>

                        {/* Price */}
                        <div className="flex items-center gap-3 mb-6">
                            <span className="text-3xl font-bold">₹{product.price.toLocaleString()}</span>
                            {product.originalPrice > product.price && (
                                <>
                                    <span className="text-lg text-gray-400 line-through">
                                        ₹{product.originalPrice.toLocaleString()}
                                    </span>
                                    <span className="px-2 py-0.5 text-xs font-bold text-green-700 bg-green-100 dark:bg-green-900/30 dark:text-green-400 rounded-full">
                                        Save ₹{(product.originalPrice - product.price).toLocaleString()}
                                    </span>
                                </>
                            )}
                        </div>

                        {/* Shade */}
                        {product.shade && (
                            <div className="mb-6">
                                <p className="text-sm font-medium mb-2">
                                    Shade: <span className="text-primary-500">{product.shade}</span>
                                </p>
                            </div>
                        )}

                        {/* Size */}
                        {product.size && (
                            <div className="mb-6">
                                <p className="text-sm font-medium mb-2">
                                    Size: <span className="text-gray-500 dark:text-gray-400">{product.size}</span>
                                </p>
                            </div>
                        )}

                        {/* Quantity */}
                        <div className="flex items-center gap-4 mb-6">
                            <span className="text-sm font-medium">Quantity:</span>
                            <div className="flex items-center gap-2 bg-gray-100 dark:bg-white/10 rounded-xl px-1">
                                <button
                                    onClick={() => setQuantity(Math.max(1, quantity - 1))}
                                    className="p-2 hover:text-primary-500"
                                >
                                    <FiMinus className="w-4 h-4" />
                                </button>
                                <span className="w-10 text-center font-medium">{quantity}</span>
                                <button
                                    onClick={() => setQuantity(quantity + 1)}
                                    className="p-2 hover:text-primary-500"
                                >
                                    <FiPlus className="w-4 h-4" />
                                </button>
                            </div>
                        </div>

                        {/* Actions */}
                        <div className="flex gap-3 mb-4">
                            <button
                                onClick={() => {
                                    for (let i = 0; i < quantity; i++) {
                                        addToCart({
                                            id: product.id,
                                            name: product.name,
                                            brand: product.brand,
                                            price: product.price,
                                            image: product.image,
                                            shade: product.shade,
                                        });
                                    }
                                }}
                                disabled={!product.inStock}
                                className="flex-1 flex items-center justify-center gap-2 btn-primary py-4 disabled:opacity-50 disabled:cursor-not-allowed"
                            >
                                <FiShoppingBag className="w-5 h-5" />
                                {product.inStock ? "Add to Bag" : "Out of Stock"}
                            </button>
                            <button
                                onClick={() => {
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
                                className={`px-5 rounded-full border-2 transition-all ${inWishlist
                                    ? "border-red-500 bg-red-50 dark:bg-red-900/20 text-red-500"
                                    : "border-gray-200 dark:border-white/10 hover:border-red-300 hover:text-red-500"
                                    }`}
                            >
                                <FiHeart className="w-5 h-5" fill={inWishlist ? "currentColor" : "none"} />
                            </button>
                        </div>

                        {/* Buy from Original Website Button */}
                        {(product.buyLink || brand?.website) && (
                            <a
                                href={product.buyLink || brand?.website}
                                target="_blank"
                                rel="noopener noreferrer"
                                className="flex items-center justify-center gap-2 w-full py-3.5 rounded-full border-2 border-luxury-gold text-luxury-gold hover:bg-luxury-gold hover:text-luxury-charcoal font-semibold text-sm transition-all duration-300 mb-8"
                            >
                                <FiExternalLink className="w-4 h-4" />
                                Buy from {product.brand} Official Website
                            </a>
                        )}

                        {/* Trust Badges */}
                        <div className="grid grid-cols-3 gap-4 p-4 rounded-xl bg-gray-50 dark:bg-white/5 border border-gray-100 dark:border-white/5 mb-8">
                            {[
                                { icon: FiTruck, text: "Free Delivery" },
                                { icon: FiShield, text: "Genuine Product" },
                                { icon: FiRefreshCw, text: "Easy Returns" },
                            ].map((badge, i) => (
                                <div key={i} className="flex flex-col items-center gap-1.5 text-center">
                                    <badge.icon className="w-5 h-5 text-primary-500" />
                                    <span className="text-[10px] font-medium text-gray-500 dark:text-gray-400">
                                        {badge.text}
                                    </span>
                                </div>
                            ))}
                        </div>

                        {/* Tabs */}
                        <div className="border-b border-gray-200 dark:border-white/10 mb-6">
                            <div className="flex gap-6">
                                {(["description", "reviews"] as const).map((tab) => (
                                    <button
                                        key={tab}
                                        onClick={() => setActiveTab(tab)}
                                        className={`pb-3 text-sm font-medium capitalize border-b-2 transition-colors ${activeTab === tab
                                            ? "border-primary-500 text-primary-500"
                                            : "border-transparent text-gray-400 hover:text-gray-600 dark:hover:text-gray-300"
                                            }`}
                                    >
                                        {tab}
                                        {tab === "reviews" && ` (${product.reviews.length})`}
                                    </button>
                                ))}
                            </div>
                        </div>

                        {activeTab === "description" ? (
                            <div>
                                <p className="text-sm text-gray-600 dark:text-gray-300 leading-relaxed mb-4">
                                    {product.description}
                                </p>
                                <ul className="space-y-2">
                                    {product.features.map((feature, i) => (
                                        <li key={i} className="flex items-start gap-2 text-sm text-gray-500 dark:text-gray-400">
                                            <span className="text-primary-500 mt-0.5">✦</span>
                                            {feature}
                                        </li>
                                    ))}
                                </ul>
                            </div>
                        ) : (
                            <div className="space-y-4 max-h-80 overflow-y-auto pr-2">
                                {product.reviews.map((review) => (
                                    <div
                                        key={review.id}
                                        className="p-4 rounded-xl bg-gray-50 dark:bg-white/5 border border-gray-100 dark:border-white/5"
                                    >
                                        <div className="flex items-center justify-between mb-2">
                                            <div className="flex items-center gap-2">
                                                <Image
                                                    src={review.avatar}
                                                    alt={review.user}
                                                    width={32}
                                                    height={32}
                                                    className="rounded-full"
                                                />
                                                <div>
                                                    <p className="text-sm font-medium">{review.user}</p>
                                                    <p className="text-[10px] text-gray-400">{review.date}</p>
                                                </div>
                                            </div>
                                            <div className="flex">
                                                {Array.from({ length: 5 }).map((_, i) => (
                                                    <FiStar
                                                        key={i}
                                                        className={`w-3 h-3 ${i < review.rating ? "star-filled fill-current" : "star-empty"
                                                            }`}
                                                    />
                                                ))}
                                            </div>
                                        </div>
                                        <p className="text-sm text-gray-600 dark:text-gray-300">{review.comment}</p>
                                    </div>
                                ))}
                            </div>
                        )}
                    </motion.div>
                </div>

                {/* Related Products */}
                {relatedProducts.length > 0 && (
                    <div className="mt-20">
                        <h2 className="font-display text-2xl font-bold mb-8">
                            More from <span className="text-primary-500">{product.brand}</span>
                        </h2>
                        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 md:gap-6">
                            {relatedProducts.map((p, i) => (
                                <ProductCard key={p.id} product={p} index={i} />
                            ))}
                        </div>
                    </div>
                )}
            </div>
        </div>
    );
}
