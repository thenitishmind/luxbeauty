"use client";

import { useState, useMemo, useEffect } from "react";
import { useSearchParams } from "next/navigation";
import { motion, AnimatePresence } from "framer-motion";
import ProductCard from "@/components/ProductCard";
import { products, brands } from "@/data/products";
import { FiFilter, FiX, FiChevronDown, FiGrid, FiList } from "react-icons/fi";

const categories = [
    { value: "", label: "All Categories" },
    { value: "perfume", label: "Perfumes" },
    { value: "lipstick", label: "Lipsticks" },
    { value: "cream", label: "Skincare" },
];

const priceRanges = [
    { value: "", label: "All Prices" },
    { value: "0-500", label: "Under ₹500" },
    { value: "500-1000", label: "₹500 - ₹1,000" },
    { value: "1000-1500", label: "₹1,000 - ₹1,500" },
    { value: "1500-99999", label: "Above ₹1,500" },
];

const ratingOptions = [
    { value: 0, label: "All Ratings" },
    { value: 4.5, label: "4.5+ Stars" },
    { value: 4, label: "4+ Stars" },
    { value: 3.5, label: "3.5+ Stars" },
];

const sortOptions = [
    { value: "featured", label: "Featured" },
    { value: "price-low", label: "Price: Low to High" },
    { value: "price-high", label: "Price: High to Low" },
    { value: "rating", label: "Highest Rated" },
    { value: "newest", label: "Newest" },
];

const ITEMS_PER_PAGE = 12;

export default function ProductsPage() {
    const searchParams = useSearchParams();
    const initialCategory = searchParams.get("category") || "";
    const initialBrand = searchParams.get("brand") || "";

    const [selectedCategory, setSelectedCategory] = useState(initialCategory);
    const [selectedBrand, setSelectedBrand] = useState(initialBrand);
    const [selectedPrice, setSelectedPrice] = useState("");
    const [selectedRating, setSelectedRating] = useState(0);
    const [sortBy, setSortBy] = useState("featured");
    const [showFilters, setShowFilters] = useState(false);
    const [visibleCount, setVisibleCount] = useState(ITEMS_PER_PAGE);

    useEffect(() => {
        setSelectedCategory(searchParams.get("category") || "");
        setSelectedBrand(searchParams.get("brand") || "");
    }, [searchParams]);

    const filteredProducts = useMemo(() => {
        let filtered = [...products];

        if (selectedCategory) {
            filtered = filtered.filter((p) => p.category === selectedCategory);
        }
        if (selectedBrand) {
            filtered = filtered.filter((p) => p.brand === selectedBrand);
        }
        if (selectedPrice) {
            const [min, max] = selectedPrice.split("-").map(Number);
            filtered = filtered.filter((p) => p.price >= min && p.price <= max);
        }
        if (selectedRating > 0) {
            filtered = filtered.filter((p) => p.rating >= selectedRating);
        }

        switch (sortBy) {
            case "price-low":
                filtered.sort((a, b) => a.price - b.price);
                break;
            case "price-high":
                filtered.sort((a, b) => b.price - a.price);
                break;
            case "rating":
                filtered.sort((a, b) => b.rating - a.rating);
                break;
            case "newest":
                filtered.reverse();
                break;
        }

        return filtered;
    }, [selectedCategory, selectedBrand, selectedPrice, selectedRating, sortBy]);

    const visibleProducts = filteredProducts.slice(0, visibleCount);
    const hasMore = visibleCount < filteredProducts.length;

    const clearFilters = () => {
        setSelectedCategory("");
        setSelectedBrand("");
        setSelectedPrice("");
        setSelectedRating(0);
        setSortBy("featured");
    };

    const activeFilterCount = [selectedCategory, selectedBrand, selectedPrice, selectedRating > 0].filter(Boolean).length;

    return (
        <div className="min-h-screen">
            {/* Hero Banner */}
            <div className="relative py-16 luxury-gradient-bg">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center relative z-10">
                    <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}>
                        <h1 className="font-display text-4xl md:text-5xl font-bold text-white mb-3">
                            {selectedBrand || (selectedCategory ? categories.find((c) => c.value === selectedCategory)?.label : "All Products")}
                        </h1>
                        <p className="text-gray-300 text-lg">
                            {filteredProducts.length} products found
                        </p>
                    </motion.div>
                </div>
                <div className="absolute top-0 right-0 w-96 h-96 bg-primary-500/10 rounded-full blur-3xl" />
            </div>

            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
                {/* Filter Bar */}
                <div className="flex flex-wrap items-center justify-between gap-4 mb-8">
                    <div className="flex items-center gap-3">
                        <button
                            onClick={() => setShowFilters(!showFilters)}
                            className="flex items-center gap-2 px-4 py-2.5 rounded-xl border border-gray-200 dark:border-white/10 hover:border-primary-400 transition-colors text-sm font-medium"
                        >
                            <FiFilter className="w-4 h-4" />
                            Filters
                            {activeFilterCount > 0 && (
                                <span className="w-5 h-5 rounded-full bg-primary-500 text-white text-[10px] flex items-center justify-center">
                                    {activeFilterCount}
                                </span>
                            )}
                        </button>

                        {activeFilterCount > 0 && (
                            <button
                                onClick={clearFilters}
                                className="text-sm text-primary-500 hover:text-primary-600 font-medium"
                            >
                                Clear all
                            </button>
                        )}
                    </div>

                    <div className="flex items-center gap-3">
                        <select
                            value={sortBy}
                            onChange={(e) => setSortBy(e.target.value)}
                            className="px-4 py-2.5 rounded-xl border border-gray-200 dark:border-white/10 bg-white dark:bg-luxury-midnight text-sm focus:outline-none focus:ring-2 focus:ring-primary-400 appearance-none pr-8"
                            style={{ backgroundImage: "none" }}
                        >
                            {sortOptions.map((opt) => (
                                <option key={opt.value} value={opt.value}>{opt.label}</option>
                            ))}
                        </select>
                    </div>
                </div>

                {/* Filter Panel */}
                <AnimatePresence>
                    {showFilters && (
                        <motion.div
                            initial={{ height: 0, opacity: 0 }}
                            animate={{ height: "auto", opacity: 1 }}
                            exit={{ height: 0, opacity: 0 }}
                            className="overflow-hidden mb-8"
                        >
                            <div className="grid grid-cols-2 md:grid-cols-4 gap-4 p-6 rounded-2xl bg-gray-50 dark:bg-luxury-midnight/50 border border-gray-100 dark:border-white/10">
                                {/* Category */}
                                <div>
                                    <label className="block text-xs font-semibold uppercase tracking-wider text-gray-500 mb-2">
                                        Category
                                    </label>
                                    <select
                                        value={selectedCategory}
                                        onChange={(e) => setSelectedCategory(e.target.value)}
                                        className="w-full px-3 py-2.5 rounded-xl border border-gray-200 dark:border-white/10 bg-white dark:bg-luxury-midnight text-sm focus:outline-none focus:ring-2 focus:ring-primary-400"
                                    >
                                        {categories.map((cat) => (
                                            <option key={cat.value} value={cat.value}>{cat.label}</option>
                                        ))}
                                    </select>
                                </div>

                                {/* Brand */}
                                <div>
                                    <label className="block text-xs font-semibold uppercase tracking-wider text-gray-500 mb-2">
                                        Brand
                                    </label>
                                    <select
                                        value={selectedBrand}
                                        onChange={(e) => setSelectedBrand(e.target.value)}
                                        className="w-full px-3 py-2.5 rounded-xl border border-gray-200 dark:border-white/10 bg-white dark:bg-luxury-midnight text-sm focus:outline-none focus:ring-2 focus:ring-primary-400"
                                    >
                                        <option value="">All Brands</option>
                                        {brands.map((b) => (
                                            <option key={b.id} value={b.name}>{b.name}</option>
                                        ))}
                                    </select>
                                </div>

                                {/* Price */}
                                <div>
                                    <label className="block text-xs font-semibold uppercase tracking-wider text-gray-500 mb-2">
                                        Price Range
                                    </label>
                                    <select
                                        value={selectedPrice}
                                        onChange={(e) => setSelectedPrice(e.target.value)}
                                        className="w-full px-3 py-2.5 rounded-xl border border-gray-200 dark:border-white/10 bg-white dark:bg-luxury-midnight text-sm focus:outline-none focus:ring-2 focus:ring-primary-400"
                                    >
                                        {priceRanges.map((pr) => (
                                            <option key={pr.value} value={pr.value}>{pr.label}</option>
                                        ))}
                                    </select>
                                </div>

                                {/* Rating */}
                                <div>
                                    <label className="block text-xs font-semibold uppercase tracking-wider text-gray-500 mb-2">
                                        Rating
                                    </label>
                                    <select
                                        value={selectedRating}
                                        onChange={(e) => setSelectedRating(Number(e.target.value))}
                                        className="w-full px-3 py-2.5 rounded-xl border border-gray-200 dark:border-white/10 bg-white dark:bg-luxury-midnight text-sm focus:outline-none focus:ring-2 focus:ring-primary-400"
                                    >
                                        {ratingOptions.map((ro) => (
                                            <option key={ro.value} value={ro.value}>{ro.label}</option>
                                        ))}
                                    </select>
                                </div>
                            </div>
                        </motion.div>
                    )}
                </AnimatePresence>

                {/* Active Filters */}
                {activeFilterCount > 0 && (
                    <div className="flex flex-wrap gap-2 mb-6">
                        {selectedCategory && (
                            <span className="flex items-center gap-1 px-3 py-1.5 rounded-full text-xs font-medium bg-primary-50 dark:bg-primary-900/20 text-primary-600 dark:text-primary-400">
                                {categories.find((c) => c.value === selectedCategory)?.label}
                                <button onClick={() => setSelectedCategory("")}><FiX className="w-3 h-3" /></button>
                            </span>
                        )}
                        {selectedBrand && (
                            <span className="flex items-center gap-1 px-3 py-1.5 rounded-full text-xs font-medium bg-primary-50 dark:bg-primary-900/20 text-primary-600 dark:text-primary-400">
                                {selectedBrand}
                                <button onClick={() => setSelectedBrand("")}><FiX className="w-3 h-3" /></button>
                            </span>
                        )}
                        {selectedPrice && (
                            <span className="flex items-center gap-1 px-3 py-1.5 rounded-full text-xs font-medium bg-primary-50 dark:bg-primary-900/20 text-primary-600 dark:text-primary-400">
                                {priceRanges.find((pr) => pr.value === selectedPrice)?.label}
                                <button onClick={() => setSelectedPrice("")}><FiX className="w-3 h-3" /></button>
                            </span>
                        )}
                        {selectedRating > 0 && (
                            <span className="flex items-center gap-1 px-3 py-1.5 rounded-full text-xs font-medium bg-primary-50 dark:bg-primary-900/20 text-primary-600 dark:text-primary-400">
                                {selectedRating}+ Stars
                                <button onClick={() => setSelectedRating(0)}><FiX className="w-3 h-3" /></button>
                            </span>
                        )}
                    </div>
                )}

                {/* Products Grid */}
                {visibleProducts.length === 0 ? (
                    <div className="text-center py-20">
                        <p className="text-6xl mb-4">🔍</p>
                        <h3 className="font-display text-xl font-semibold mb-2">No products found</h3>
                        <p className="text-gray-400 mb-4">Try adjusting your filters to find what you're looking for.</p>
                        <button onClick={clearFilters} className="btn-primary text-sm">Clear Filters</button>
                    </div>
                ) : (
                    <>
                        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4 md:gap-6">
                            {visibleProducts.map((product, i) => (
                                <ProductCard key={product.id} product={product} index={i} />
                            ))}
                        </div>

                        {/* Load More */}
                        {hasMore && (
                            <div className="text-center mt-12">
                                <button
                                    onClick={() => setVisibleCount((c) => c + ITEMS_PER_PAGE)}
                                    className="btn-primary inline-flex items-center gap-2"
                                >
                                    Load More Products
                                    <FiChevronDown />
                                </button>
                                <p className="text-xs text-gray-400 mt-2">
                                    Showing {visibleProducts.length} of {filteredProducts.length} products
                                </p>
                            </div>
                        )}
                    </>
                )}
            </div>
        </div>
    );
}
