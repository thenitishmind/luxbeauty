"use client";

import { motion } from "framer-motion";
import Link from "next/link";
import Image from "next/image";
import BeforeAfterSlider from "@/components/BeforeAfterSlider";
import ProductCard from "@/components/ProductCard";
import { products, brands, getFeaturedProducts, getBestsellers } from "@/data/products";
import { FiArrowRight, FiStar, FiTruck, FiShield, FiRefreshCw, FiAward, FiExternalLink } from "react-icons/fi";

const fadeInUp = {
    initial: { opacity: 0, y: 30 },
    whileInView: { opacity: 1, y: 0 },
    viewport: { once: true },
    transition: { duration: 0.6 },
};

// Testimonials
const testimonials = [
    {
        name: "Priya Sharma",
        role: "Beauty Blogger",
        avatar: "https://i.pravatar.cc/80?img=1",
        text: "LUXÉ BEAUTY has completely transformed my beauty routine. The products are authentic and the delivery is always on time!",
        rating: 5,
    },
    {
        name: "Ananya Patel",
        role: "Makeup Artist",
        avatar: "https://i.pravatar.cc/80?img=5",
        text: "As a professional makeup artist, I trust LUXÉ BEAUTY for genuine products. Their collection from MAC and Huda Beauty is incredible.",
        rating: 5,
    },
    {
        name: "Meera Singh",
        role: "Fashion Influencer",
        avatar: "https://i.pravatar.cc/80?img=9",
        text: "The best online cosmetic store I've ever shopped at. Amazing discounts on premium brands with fast delivery!",
        rating: 5,
    },
];

// Gallery images - reliable Unsplash cosmetic images
const galleryImages = [
    "https://images.unsplash.com/photo-1596462502278-27bfdc403348?w=400&h=400&fit=crop",
    "https://images.unsplash.com/photo-1512496015851-a90fb38ba796?w=400&h=400&fit=crop",
    "https://images.unsplash.com/photo-1586495777744-4413f21062fa?w=400&h=400&fit=crop",
    "https://images.unsplash.com/photo-1571781926291-c477ebfd024b?w=400&h=400&fit=crop",
    "https://images.unsplash.com/photo-1631214540110-fc9b35fee4e7?w=400&h=400&fit=crop",
    "https://images.unsplash.com/photo-1583241800698-e8ab01830261?w=400&h=400&fit=crop",
    "https://images.unsplash.com/photo-1570194065650-d99fb4b38b17?w=400&h=400&fit=crop",
    "https://images.unsplash.com/photo-1611930022073-b7a4ba5fcccd?w=400&h=400&fit=crop",
];

export default function HomePage() {
    const featured = getFeaturedProducts();
    const bestsellers = getBestsellers();

    return (
        <div className="overflow-hidden">
            {/* ===== ANNOUNCEMENT BAR ===== */}
            <div className="bg-gradient-to-r from-primary-500 via-primary-400 to-luxury-gold text-white text-center py-2 text-xs sm:text-sm font-medium tracking-wide">
                💝 Free Tracked Delivery On Orders Over ₹999! 🎁
            </div>

            {/* ===== HERO SECTION ===== */}
            <section className="relative min-h-[90vh] flex items-center luxury-gradient-bg overflow-hidden">
                {/* Floating decorations */}
                <div className="absolute top-20 right-10 w-72 h-72 rounded-full bg-primary-500/10 blur-3xl animate-float" />
                <div className="absolute bottom-20 left-10 w-96 h-96 rounded-full bg-luxury-gold/10 blur-3xl animate-float" style={{ animationDelay: "3s" }} />

                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20 grid lg:grid-cols-2 gap-12 items-center relative z-10">
                    <motion.div
                        initial={{ opacity: 0, x: -50 }}
                        animate={{ opacity: 1, x: 0 }}
                        transition={{ duration: 0.8 }}
                    >
                        <span className="inline-block px-4 py-1.5 rounded-full text-xs font-semibold tracking-wider uppercase bg-primary-500/20 text-primary-300 mb-6">
                            ✨ New Collection 2024
                        </span>
                        <h1 className="font-display text-4xl sm:text-5xl lg:text-6xl font-bold text-white leading-tight mb-6">
                            Discover Your
                            <br />
                            <span className="gold-text">Perfect Beauty</span>
                            <br />
                            Essentials
                        </h1>
                        <p className="text-gray-300 text-lg mb-8 max-w-lg leading-relaxed">
                            Explore premium cosmetics from world-renowned brands. From luxurious perfumes to
                            stunning lipsticks and transformative skincare — elevate your beauty routine.
                        </p>
                        <div className="flex flex-wrap gap-4">
                            <Link href="/products" className="btn-gold flex items-center gap-2">
                                Shop Collection <FiArrowRight />
                            </Link>
                            <Link
                                href="/brands"
                                className="px-6 py-3 rounded-full border border-white/20 text-white font-semibold hover:bg-white/10 transition-all"
                            >
                                Explore Brands
                            </Link>
                        </div>

                        {/* Trust Badges */}
                        <div className="flex flex-wrap gap-6 mt-10 text-gray-400 text-sm">
                            <span className="flex items-center gap-2">
                                <FiShield className="w-4 h-4 text-luxury-gold" /> 100% Authentic
                            </span>
                            <span className="flex items-center gap-2">
                                <FiTruck className="w-4 h-4 text-luxury-gold" /> Free Shipping
                            </span>
                            <span className="flex items-center gap-2">
                                <FiRefreshCw className="w-4 h-4 text-luxury-gold" /> Easy Returns
                            </span>
                        </div>
                    </motion.div>

                    {/* Hero Image / Slider */}
                    <motion.div
                        initial={{ opacity: 0, x: 50 }}
                        animate={{ opacity: 1, x: 0 }}
                        transition={{ duration: 0.8, delay: 0.2 }}
                    >
                        <BeforeAfterSlider
                            beforeImage="https://images.unsplash.com/photo-1616394584738-fc6e612e71b9?w=600&h=700&fit=crop"
                            afterImage="https://images.unsplash.com/photo-1596462502278-27bfdc403348?w=600&h=700&fit=crop"
                            beforeLabel="Before"
                            afterLabel="After Glow Cream"
                            title="See the Transformation"
                            subtitle="Our Radiance Boost Cream delivers visible results in just 14 days"
                            height="500px"
                        />
                    </motion.div>
                </div>
            </section>

            {/* ===== BRANDS CAROUSEL ===== */}
            <section className="py-12 bg-gray-50 dark:bg-luxury-midnight/50 border-y border-gray-100 dark:border-white/5">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                    <motion.div {...fadeInUp} className="text-center mb-8">
                        <p className="text-sm font-medium text-gray-400 uppercase tracking-widest">Trusted by</p>
                        <h2 className="font-display text-lg font-semibold mt-1">Premium Brands</h2>
                    </motion.div>
                    <div className="flex flex-wrap justify-center gap-8 md:gap-12">
                        {brands.map((brand, i) => (
                            <motion.div
                                key={brand.id}
                                initial={{ opacity: 0, y: 20 }}
                                whileInView={{ opacity: 1, y: 0 }}
                                viewport={{ once: true }}
                                transition={{ delay: i * 0.1 }}
                            >
                                <Link
                                    href={`/products?brand=${encodeURIComponent(brand.name)}`}
                                    className="flex flex-col items-center gap-2 group"
                                >
                                    <div className="w-16 h-16 rounded-2xl overflow-hidden border-2 border-gray-200 dark:border-white/10 group-hover:border-primary-400 transition-colors shadow-lg">
                                        <Image src={brand.logo} alt={brand.name} width={64} height={64} className="object-cover w-full h-full" />
                                    </div>
                                    <span className="text-xs font-medium text-gray-500 dark:text-gray-400 group-hover:text-primary-500 transition-colors">
                                        {brand.name}
                                    </span>
                                </Link>
                            </motion.div>
                        ))}
                    </div>
                </div>
            </section>

            {/* ===== CATEGORIES ===== */}
            <section className="py-20">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                    <motion.div {...fadeInUp} className="text-center mb-12">
                        <span className="text-primary-500 text-sm font-semibold uppercase tracking-widest">Collections</span>
                        <h2 className="font-display text-3xl md:text-4xl font-bold mt-2">
                            Shop by Category
                        </h2>
                    </motion.div>

                    <div className="grid md:grid-cols-3 gap-6">
                        {[
                            {
                                name: "Perfumes",
                                category: "perfume",
                                image: "https://images.unsplash.com/photo-1541643600914-78b084683601?w=600&h=800&fit=crop",
                                desc: "Enchanting fragrances",
                                gradient: "from-purple-600/80 to-pink-600/80",
                            },
                            {
                                name: "Lipsticks",
                                category: "lipstick",
                                image: "https://images.unsplash.com/photo-1586495777744-4413f21062fa?w=600&h=800&fit=crop",
                                desc: "Bold & beautiful colors",
                                gradient: "from-red-600/80 to-rose-600/80",
                            },
                            {
                                name: "Skincare",
                                category: "cream",
                                image: "https://images.unsplash.com/photo-1570194065650-d99fb4b38b17?w=600&h=800&fit=crop",
                                desc: "Nourish & rejuvenate",
                                gradient: "from-emerald-600/80 to-teal-600/80",
                            },
                        ].map((cat, i) => (
                            <motion.div
                                key={cat.name}
                                initial={{ opacity: 0, y: 30 }}
                                whileInView={{ opacity: 1, y: 0 }}
                                viewport={{ once: true }}
                                transition={{ delay: i * 0.15 }}
                            >
                                <Link
                                    href={`/products?category=${cat.category}`}
                                    className="relative block aspect-[3/4] rounded-2xl overflow-hidden group"
                                >
                                    <Image
                                        src={cat.image}
                                        alt={cat.name}
                                        fill
                                        className="object-cover transition-transform duration-700 group-hover:scale-110"
                                    />
                                    <div className={`absolute inset-0 bg-gradient-to-t ${cat.gradient} via-transparent to-transparent opacity-70`} />
                                    <div className="absolute bottom-0 left-0 right-0 p-6">
                                        <h3 className="font-display text-2xl font-bold text-white mb-1">{cat.name}</h3>
                                        <p className="text-white/80 text-sm mb-3">{cat.desc}</p>
                                        <span className="inline-flex items-center gap-1 text-white text-sm font-medium group-hover:gap-2 transition-all">
                                            Explore <FiArrowRight />
                                        </span>
                                    </div>
                                </Link>
                            </motion.div>
                        ))}
                    </div>
                </div>
            </section>

            {/* ===== FEATURED PRODUCTS ===== */}
            <section className="py-20 bg-gray-50 dark:bg-luxury-midnight/30">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                    <motion.div {...fadeInUp} className="flex flex-col sm:flex-row items-start sm:items-center justify-between mb-12">
                        <div>
                            <span className="text-primary-500 text-sm font-semibold uppercase tracking-widest">Curated for You</span>
                            <h2 className="font-display text-3xl md:text-4xl font-bold mt-2">
                                Featured Products
                            </h2>
                        </div>
                        <Link
                            href="/products"
                            className="flex items-center gap-2 text-sm font-medium text-primary-500 hover:gap-3 transition-all mt-4 sm:mt-0"
                        >
                            View All <FiArrowRight />
                        </Link>
                    </motion.div>

                    <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4 md:gap-6">
                        {featured.map((product, i) => (
                            <ProductCard key={product.id} product={product} index={i} />
                        ))}
                    </div>
                </div>
            </section>

            {/* ===== BEFORE/AFTER SLIDERS ===== */}
            <section className="py-20">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                    <motion.div {...fadeInUp} className="text-center mb-12">
                        <span className="text-primary-500 text-sm font-semibold uppercase tracking-widest">Real Results</span>
                        <h2 className="font-display text-3xl md:text-4xl font-bold mt-2">
                            See the Transformation
                        </h2>
                        <p className="text-gray-500 dark:text-gray-400 mt-3 max-w-2xl mx-auto">
                            Drag the slider to see incredible before and after results from our bestselling products.
                        </p>
                    </motion.div>

                    <div className="grid md:grid-cols-2 gap-6">
                        <BeforeAfterSlider
                            beforeImage="https://images.unsplash.com/photo-1594824476967-48c8b964ac31?w=600&h=500&fit=crop"
                            afterImage="https://images.unsplash.com/photo-1512496015851-a90fb38ba796?w=600&h=500&fit=crop"
                            beforeLabel="Before Lipstick"
                            afterLabel="After Application"
                            title="Perfect Lip Color"
                            subtitle="Matte Revolution Lipstick — 8 hour wear"
                            ctaHref="/products?category=lipstick"
                            height="400px"
                        />
                        <BeforeAfterSlider
                            beforeImage="https://images.unsplash.com/photo-1515377905703-c4788e51af15?w=600&h=500&fit=crop"
                            afterImage="https://images.unsplash.com/photo-1596462502278-27bfdc403348?w=600&h=500&fit=crop"
                            beforeLabel="Before Treatment"
                            afterLabel="After 14 Days"
                            title="Under-Eye Cream Results"
                            subtitle="Youth Restore Night Cream — Visible dark circle reduction"
                            ctaHref="/products?category=cream"
                            height="400px"
                        />
                        <BeforeAfterSlider
                            beforeImage="https://images.unsplash.com/photo-1576091160550-2173dba999ef?w=600&h=500&fit=crop"
                            afterImage="https://images.unsplash.com/photo-1570194065650-d99fb4b38b17?w=600&h=500&fit=crop"
                            beforeLabel="Dark Spots"
                            afterLabel="Clear Skin"
                            title="Dark Spot Removal"
                            subtitle="Brightening Complex Cream — Clinically proven results"
                            ctaHref="/products?category=cream"
                            height="400px"
                        />
                        <BeforeAfterSlider
                            beforeImage="https://images.unsplash.com/photo-1560750588-73207b1ef5b8?w=600&h=500&fit=crop"
                            afterImage="https://images.unsplash.com/photo-1519699047748-de8e457a634e?w=600&h=500&fit=crop"
                            beforeLabel="Dull Skin"
                            afterLabel="Radiant Glow"
                            title="Complete Skincare Glow"
                            subtitle="Vitamin C Glow Cream — For luminous, healthy skin"
                            ctaHref="/products?category=cream"
                            height="400px"
                        />
                    </div>
                </div>
            </section>

            {/* ===== BESTSELLERS ===== */}
            <section className="py-20 bg-gray-50 dark:bg-luxury-midnight/30">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                    <motion.div {...fadeInUp} className="flex flex-col sm:flex-row items-start sm:items-center justify-between mb-12">
                        <div>
                            <span className="text-luxury-gold text-sm font-semibold uppercase tracking-widest flex items-center gap-2">
                                <FiAward /> Bestsellers
                            </span>
                            <h2 className="font-display text-3xl md:text-4xl font-bold mt-2">
                                Most Loved Products
                            </h2>
                        </div>
                        <Link
                            href="/products"
                            className="flex items-center gap-2 text-sm font-medium text-primary-500 hover:gap-3 transition-all mt-4 sm:mt-0"
                        >
                            View All <FiArrowRight />
                        </Link>
                    </motion.div>

                    <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4 md:gap-6">
                        {bestsellers.map((product, i) => (
                            <ProductCard key={product.id} product={product} index={i} />
                        ))}
                    </div>
                </div>
            </section>

            {/* ===== PROMO BANNER ===== */}
            <section className="relative py-24 overflow-hidden">
                <div className="absolute inset-0 bg-gradient-to-r from-primary-600 via-primary-500 to-luxury-gold" />
                <div className="absolute inset-0 bg-[url('https://images.unsplash.com/photo-1522335789203-aabd1fc54bc9?w=1200&h=400&fit=crop')] bg-cover bg-center mix-blend-overlay opacity-30" />
                <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
                    <motion.div
                        initial={{ opacity: 0, scale: 0.9 }}
                        whileInView={{ opacity: 1, scale: 1 }}
                        viewport={{ once: true }}
                    >
                        <span className="inline-block px-4 py-1.5 rounded-full text-xs font-semibold tracking-wider uppercase bg-white/20 text-white mb-6">
                            Limited Time Offer
                        </span>
                        <h2 className="font-display text-4xl md:text-5xl font-bold text-white mb-4">
                            Flat 40% Off on Premium Brands
                        </h2>
                        <p className="text-white/80 text-lg mb-8 max-w-2xl mx-auto">
                            Use code <span className="font-bold text-white">LUXE40</span> at checkout.
                            Valid on all MAC, Huda Beauty &amp; L&apos;Oréal products.
                        </p>
                        <Link href="/products" className="inline-block btn-gold text-base">
                            Shop the Sale
                        </Link>
                    </motion.div>
                </div>
            </section>

            {/* ===== SHOP ORIGINAL BRANDS ===== */}
            <section className="py-20">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                    <motion.div {...fadeInUp} className="text-center mb-12">
                        <span className="text-luxury-gold text-sm font-semibold uppercase tracking-widest">Official Stores</span>
                        <h2 className="font-display text-3xl md:text-4xl font-bold mt-2">
                            Visit Original Brand Websites
                        </h2>
                        <p className="text-gray-500 dark:text-gray-400 mt-3 max-w-2xl mx-auto">
                            Shop directly from official brand stores for the latest collections and exclusive offers
                        </p>
                    </motion.div>

                    <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                        {brands.map((brand, i) => (
                            <motion.a
                                key={brand.id}
                                href={brand.website}
                                target="_blank"
                                rel="noopener noreferrer"
                                initial={{ opacity: 0, y: 20 }}
                                whileInView={{ opacity: 1, y: 0 }}
                                viewport={{ once: true }}
                                transition={{ delay: i * 0.08 }}
                                className="flex flex-col items-center gap-3 p-6 rounded-2xl bg-white dark:bg-luxury-midnight/60 border border-gray-100 dark:border-white/10 hover:border-primary-300 dark:hover:border-primary-500/30 hover:-translate-y-2 transition-all duration-300 hover:shadow-xl group"
                            >
                                <div
                                    className="w-16 h-16 rounded-2xl overflow-hidden border-2 transition-colors shadow-lg"
                                    style={{ borderColor: brand.color }}
                                >
                                    <Image src={brand.logo} alt={brand.name} width={64} height={64} className="object-cover w-full h-full" />
                                </div>
                                <h4 className="font-semibold text-sm group-hover:text-primary-500 transition-colors">{brand.name}</h4>
                                <span className="flex items-center gap-1 text-[11px] text-luxury-gold font-medium">
                                    <FiExternalLink className="w-3 h-3" /> Visit Store
                                </span>
                            </motion.a>
                        ))}
                    </div>
                </div>
            </section>

            {/* ===== TESTIMONIALS ===== */}
            <section className="py-20 bg-gray-50 dark:bg-luxury-midnight/30">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                    <motion.div {...fadeInUp} className="text-center mb-12">
                        <span className="text-primary-500 text-sm font-semibold uppercase tracking-widest">Testimonials</span>
                        <h2 className="font-display text-3xl md:text-4xl font-bold mt-2">
                            What Our Customers Say
                        </h2>
                    </motion.div>

                    <div className="grid md:grid-cols-3 gap-6">
                        {testimonials.map((t, i) => (
                            <motion.div
                                key={i}
                                initial={{ opacity: 0, y: 30 }}
                                whileInView={{ opacity: 1, y: 0 }}
                                viewport={{ once: true }}
                                transition={{ delay: i * 0.15 }}
                                className="glass-card rounded-2xl p-6 border border-gray-100 dark:border-white/10 bg-white dark:bg-luxury-midnight/60"
                            >
                                <div className="flex mb-3">
                                    {Array.from({ length: t.rating }).map((_, j) => (
                                        <FiStar key={j} className="w-4 h-4 star-filled fill-current" />
                                    ))}
                                </div>
                                <p className="text-sm text-gray-600 dark:text-gray-300 mb-4 leading-relaxed italic">
                                    &ldquo;{t.text}&rdquo;
                                </p>
                                <div className="flex items-center gap-3">
                                    <Image
                                        src={t.avatar}
                                        alt={t.name}
                                        width={40}
                                        height={40}
                                        className="rounded-full"
                                    />
                                    <div>
                                        <p className="text-sm font-semibold">{t.name}</p>
                                        <p className="text-xs text-gray-400">{t.role}</p>
                                    </div>
                                </div>
                            </motion.div>
                        ))}
                    </div>
                </div>
            </section>

            {/* ===== SUBSCRIBE & SAVE (inspired by luxebeauty.store) ===== */}
            <section className="py-20 relative overflow-hidden">
                <div className="absolute inset-0 luxury-gradient-bg" />
                <div className="absolute top-10 right-10 w-80 h-80 rounded-full bg-primary-500/15 blur-3xl animate-float" />
                <div className="absolute bottom-10 left-10 w-64 h-64 rounded-full bg-luxury-gold/10 blur-3xl animate-float" style={{ animationDelay: "2s" }} />
                <div className="relative max-w-2xl mx-auto px-4 sm:px-6 lg:px-8 text-center z-10">
                    <motion.div
                        initial={{ opacity: 0, scale: 0.9 }}
                        whileInView={{ opacity: 1, scale: 1 }}
                        viewport={{ once: true }}
                    >
                        <h2 className="font-display text-3xl md:text-4xl font-bold text-white mb-3">
                            Subscribe & <span className="gold-text">Save</span>
                        </h2>
                        <p className="text-gray-300 text-sm mb-8 max-w-lg mx-auto">
                            Subscribe to get special offers, fabulous discounts & free giveaways!
                        </p>
                        <div className="flex gap-2 max-w-md mx-auto">
                            <input
                                type="email"
                                placeholder="Your email"
                                className="flex-1 px-5 py-3.5 rounded-full bg-white/10 border border-white/20 text-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-primary-400 text-sm backdrop-blur-sm"
                            />
                            <button className="btn-gold whitespace-nowrap text-sm px-6">
                                Subscribe
                            </button>
                        </div>
                        <p className="text-gray-400 text-xs mt-4">
                            Join 50,000+ beauty lovers. Unsubscribe anytime.
                        </p>
                    </motion.div>
                </div>
            </section>

            {/* ===== INSTAGRAM GALLERY ===== */}
            <section className="py-20 bg-gray-50 dark:bg-luxury-midnight/30">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                    <motion.div {...fadeInUp} className="text-center mb-12">
                        <span className="text-primary-500 text-sm font-semibold uppercase tracking-widest">@luxebeauty</span>
                        <h2 className="font-display text-3xl md:text-4xl font-bold mt-2">
                            Beauty Gallery
                        </h2>
                        <p className="text-gray-500 dark:text-gray-400 mt-3">
                            Get inspired by our curated beauty looks
                        </p>
                    </motion.div>

                    <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
                        {galleryImages.map((img, i) => (
                            <motion.div
                                key={i}
                                initial={{ opacity: 0, scale: 0.9 }}
                                whileInView={{ opacity: 1, scale: 1 }}
                                viewport={{ once: true }}
                                transition={{ delay: i * 0.08 }}
                                className="relative aspect-square rounded-xl overflow-hidden group cursor-pointer"
                            >
                                <Image
                                    src={img}
                                    alt={`Beauty look ${i + 1}`}
                                    fill
                                    className="object-cover transition-transform duration-500 group-hover:scale-110"
                                />
                                <div className="absolute inset-0 bg-black/0 group-hover:bg-black/40 transition-colors flex items-center justify-center">
                                    <span className="text-white opacity-0 group-hover:opacity-100 transition-opacity text-sm font-medium">
                                        View Look
                                    </span>
                                </div>
                            </motion.div>
                        ))}
                    </div>
                </div>
            </section>

            {/* ===== FEATURES ===== */}
            <section className="py-16 border-t border-gray-100 dark:border-white/5">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                    <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
                        {[
                            { icon: FiTruck, title: "Free Shipping", desc: "On orders above ₹999" },
                            { icon: FiShield, title: "100% Authentic", desc: "Genuine products only" },
                            { icon: FiRefreshCw, title: "Easy Returns", desc: "30-day return policy" },
                            { icon: FiAward, title: "Best Prices", desc: "Guaranteed lowest prices" },
                        ].map((feature, i) => (
                            <motion.div
                                key={i}
                                initial={{ opacity: 0, y: 20 }}
                                whileInView={{ opacity: 1, y: 0 }}
                                viewport={{ once: true }}
                                transition={{ delay: i * 0.1 }}
                                className="text-center"
                            >
                                <div className="w-12 h-12 rounded-xl bg-primary-50 dark:bg-primary-900/20 flex items-center justify-center mx-auto mb-3">
                                    <feature.icon className="w-5 h-5 text-primary-500" />
                                </div>
                                <h4 className="font-semibold text-sm mb-1">{feature.title}</h4>
                                <p className="text-xs text-gray-400">{feature.desc}</p>
                            </motion.div>
                        ))}
                    </div>
                </div>
            </section>
        </div>
    );
}
