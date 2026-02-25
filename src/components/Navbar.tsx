"use client";

import { useState, useRef, useEffect } from "react";
import Link from "next/link";
import { motion, AnimatePresence } from "framer-motion";
import { useStore } from "@/lib/store";
import { useAuth } from "@/lib/useAuth";
import {
    FiShoppingBag,
    FiHeart,
    FiSearch,
    FiMenu,
    FiX,
    FiUser,
    FiSun,
    FiMoon,
    FiLogOut,
    FiPackage,
    FiChevronDown,
} from "react-icons/fi";

const navLinks = [
    { href: "/", label: "Home" },
    { href: "/products", label: "Shop" },
    { href: "/brands", label: "Brands" },
    { href: "/products?category=perfume", label: "Perfumes" },
    { href: "/products?category=lipstick", label: "Lipsticks" },
    { href: "/products?category=cream", label: "Skincare" },
];

export default function Navbar() {
    const [isMobileMenuOpen, setMobileMenuOpen] = useState(false);
    const [isSearchOpen, setSearchOpen] = useState(false);
    const [isUserMenuOpen, setUserMenuOpen] = useState(false);
    const userMenuRef = useRef<HTMLDivElement>(null);

    const { cart, wishlist, setCartOpen, isDarkMode, toggleDarkMode, searchQuery, setSearchQuery } = useStore();
    const { user, logout } = useAuth();

    const cartCount = cart.reduce((sum, item) => sum + item.quantity, 0);

    // Close user menu on outside click
    useEffect(() => {
        const handler = (e: MouseEvent) => {
            if (userMenuRef.current && !userMenuRef.current.contains(e.target as Node)) {
                setUserMenuOpen(false);
            }
        };
        document.addEventListener("mousedown", handler);
        return () => document.removeEventListener("mousedown", handler);
    }, []);

    const handleLogout = async () => {
        await logout();
        setUserMenuOpen(false);
    };

    return (
        <>
            <motion.header
                initial={{ y: -100 }}
                animate={{ y: 0 }}
                className="fixed top-0 left-0 right-0 z-50 backdrop-blur-xl border-b"
                style={{
                    background: isDarkMode ? "rgba(15, 15, 26, 0.85)" : "rgba(255, 255, 255, 0.85)",
                    borderColor: isDarkMode ? "rgba(255,255,255,0.08)" : "rgba(0,0,0,0.05)",
                }}
            >
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                    <div className="flex items-center justify-between h-18 py-3">
                        {/* Logo */}
                        <Link href="/" className="flex items-center gap-2 group">
                            <div className="relative">
                                <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-primary-500 to-primary-700 flex items-center justify-center shadow-lg group-hover:shadow-primary-500/30 transition-shadow">
                                    <span className="text-white font-display font-bold text-lg">L</span>
                                </div>
                                <div className="absolute -top-1 -right-1 w-3 h-3 rounded-full bg-luxury-gold animate-glow" />
                            </div>
                            <div className="hidden sm:block">
                                <h1 className="font-display text-xl font-bold tracking-wide">
                                    LUXÉ{" "}
                                    <span className="bg-gradient-to-r from-primary-500 to-luxury-gold bg-clip-text text-transparent">
                                        BEAUTY
                                    </span>
                                </h1>
                                <p className="text-[10px] tracking-[0.2em] uppercase text-gray-400 -mt-1">Premium Cosmetics</p>
                            </div>
                        </Link>

                        {/* Desktop Navigation */}
                        <nav className="hidden lg:flex items-center gap-1">
                            {navLinks.map((link) => (
                                <Link key={link.href} href={link.href}
                                    className="relative px-4 py-2 text-sm font-medium transition-colors hover:text-primary-500 group">
                                    {link.label}
                                    <span className="absolute bottom-0 left-1/2 -translate-x-1/2 w-0 h-0.5 bg-gradient-to-r from-primary-500 to-luxury-gold transition-all duration-300 group-hover:w-3/4 rounded-full" />
                                </Link>
                            ))}
                        </nav>

                        {/* Right Actions */}
                        <div className="flex items-center gap-2">
                            {/* Search */}
                            <AnimatePresence>
                                {isSearchOpen && (
                                    <motion.div initial={{ width: 0, opacity: 0 }} animate={{ width: 220, opacity: 1 }} exit={{ width: 0, opacity: 0 }} className="overflow-hidden">
                                        <input type="text" placeholder="Search products..." value={searchQuery}
                                            onChange={(e) => setSearchQuery(e.target.value)}
                                            className="input-search text-sm" autoFocus />
                                    </motion.div>
                                )}
                            </AnimatePresence>

                            <button onClick={() => setSearchOpen(!isSearchOpen)} className="p-2.5 rounded-full hover:bg-primary-50 dark:hover:bg-white/10 transition-colors">
                                <FiSearch className="w-5 h-5" />
                            </button>

                            <button onClick={toggleDarkMode} className="p-2.5 rounded-full hover:bg-primary-50 dark:hover:bg-white/10 transition-colors">
                                {isDarkMode ? <FiSun className="w-5 h-5 text-luxury-gold" /> : <FiMoon className="w-5 h-5" />}
                            </button>

                            {/* Wishlist */}
                            <Link href="/wishlist" className="relative p-2.5 rounded-full hover:bg-primary-50 dark:hover:bg-white/10 transition-colors">
                                <FiHeart className="w-5 h-5" />
                                {wishlist.length > 0 && (
                                    <span className="absolute -top-0.5 -right-0.5 w-5 h-5 bg-red-500 text-white text-[10px] font-bold rounded-full flex items-center justify-center">
                                        {wishlist.length}
                                    </span>
                                )}
                            </Link>

                            {/* Cart */}
                            <button onClick={() => setCartOpen(true)} className="relative p-2.5 rounded-full hover:bg-primary-50 dark:hover:bg-white/10 transition-colors">
                                <FiShoppingBag className="w-5 h-5" />
                                {cartCount > 0 && (
                                    <motion.span initial={{ scale: 0 }} animate={{ scale: 1 }}
                                        className="absolute -top-0.5 -right-0.5 w-5 h-5 bg-primary-500 text-white text-[10px] font-bold rounded-full flex items-center justify-center">
                                        {cartCount}
                                    </motion.span>
                                )}
                            </button>

                            {/* User Menu */}
                            {user ? (
                                <div className="relative hidden sm:block" ref={userMenuRef}>
                                    <button onClick={() => setUserMenuOpen(!isUserMenuOpen)}
                                        className="flex items-center gap-2 px-3 py-2 rounded-full bg-primary-50 dark:bg-white/10 hover:bg-primary-100 dark:hover:bg-white/20 transition-colors">
                                        <div className="w-7 h-7 rounded-full bg-gradient-to-br from-primary-500 to-primary-700 flex items-center justify-center text-white text-xs font-bold">
                                            {user.name.charAt(0).toUpperCase()}
                                        </div>
                                        <span className="text-sm font-medium max-w-[80px] truncate">{user.name.split(" ")[0]}</span>
                                        <FiChevronDown className={`w-3.5 h-3.5 transition-transform ${isUserMenuOpen ? "rotate-180" : ""}`} />
                                    </button>

                                    <AnimatePresence>
                                        {isUserMenuOpen && (
                                            <motion.div initial={{ opacity: 0, y: 8, scale: 0.95 }} animate={{ opacity: 1, y: 0, scale: 1 }} exit={{ opacity: 0, y: 8, scale: 0.95 }}
                                                className="absolute right-0 top-full mt-2 w-48 rounded-2xl shadow-xl border bg-white dark:bg-luxury-midnight border-gray-100 dark:border-white/10 overflow-hidden z-50">
                                                <div className="px-4 py-3 border-b border-gray-100 dark:border-white/10">
                                                    <p className="text-xs text-gray-400">Signed in as</p>
                                                    <p className="text-sm font-semibold truncate">{user.email}</p>
                                                </div>
                                                <Link href="/orders" onClick={() => setUserMenuOpen(false)}
                                                    className="flex items-center gap-3 px-4 py-3 text-sm hover:bg-gray-50 dark:hover:bg-white/5 transition-colors">
                                                    <FiPackage className="w-4 h-4 text-primary-500" /> My Orders
                                                </Link>
                                                <Link href="/wishlist" onClick={() => setUserMenuOpen(false)}
                                                    className="flex items-center gap-3 px-4 py-3 text-sm hover:bg-gray-50 dark:hover:bg-white/5 transition-colors">
                                                    <FiHeart className="w-4 h-4 text-red-400" /> My Wishlist
                                                </Link>
                                                <button onClick={handleLogout}
                                                    className="w-full flex items-center gap-3 px-4 py-3 text-sm text-red-500 hover:bg-red-50 dark:hover:bg-red-900/20 transition-colors">
                                                    <FiLogOut className="w-4 h-4" /> Sign Out
                                                </button>
                                            </motion.div>
                                        )}
                                    </AnimatePresence>
                                </div>
                            ) : (
                                <Link href="/login"
                                    className="hidden sm:flex items-center gap-2 px-4 py-2 rounded-full bg-gradient-to-r from-primary-500 to-primary-600 text-white text-sm font-medium hover:from-primary-600 hover:to-primary-700 transition-all shadow-lg hover:shadow-primary-500/25">
                                    <FiUser className="w-4 h-4" /> Login
                                </Link>
                            )}

                            {/* Mobile Menu Toggle */}
                            <button onClick={() => setMobileMenuOpen(!isMobileMenuOpen)}
                                className="lg:hidden p-2.5 rounded-full hover:bg-primary-50 dark:hover:bg-white/10 transition-colors">
                                {isMobileMenuOpen ? <FiX className="w-5 h-5" /> : <FiMenu className="w-5 h-5" />}
                            </button>
                        </div>
                    </div>
                </div>

                {/* Mobile Menu */}
                <AnimatePresence>
                    {isMobileMenuOpen && (
                        <motion.div initial={{ height: 0, opacity: 0 }} animate={{ height: "auto", opacity: 1 }} exit={{ height: 0, opacity: 0 }}
                            className="lg:hidden overflow-hidden border-t"
                            style={{ borderColor: isDarkMode ? "rgba(255,255,255,0.08)" : "rgba(0,0,0,0.05)" }}>
                            <div className="px-4 py-4 space-y-1">
                                {navLinks.map((link) => (
                                    <Link key={link.href} href={link.href} onClick={() => setMobileMenuOpen(false)}
                                        className="block px-4 py-3 rounded-xl text-sm font-medium hover:bg-primary-50 dark:hover:bg-white/5 transition-colors">
                                        {link.label}
                                    </Link>
                                ))}
                                {user ? (
                                    <>
                                        <Link href="/orders" onClick={() => setMobileMenuOpen(false)}
                                            className="flex items-center gap-2 px-4 py-3 rounded-xl text-sm font-medium hover:bg-primary-50 dark:hover:bg-white/5">
                                            <FiPackage className="w-4 h-4" /> My Orders
                                        </Link>
                                        <button onClick={() => { handleLogout(); setMobileMenuOpen(false); }}
                                            className="w-full flex items-center gap-2 px-4 py-3 rounded-xl text-sm font-medium text-red-500 hover:bg-red-50 dark:hover:bg-red-900/10">
                                            <FiLogOut className="w-4 h-4" /> Sign Out ({user.name})
                                        </button>
                                    </>
                                ) : (
                                    <Link href="/login" onClick={() => setMobileMenuOpen(false)}
                                        className="flex items-center gap-2 px-4 py-3 rounded-xl text-sm font-medium text-primary-500">
                                        <FiUser className="w-4 h-4" /> Login / Register
                                    </Link>
                                )}
                            </div>
                        </motion.div>
                    )}
                </AnimatePresence>
            </motion.header>

            {/* Spacer */}
            <div className="h-[72px]" />
        </>
    );
}
