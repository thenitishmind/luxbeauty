"use client";

import Link from "next/link";
import { FiInstagram, FiTwitter, FiFacebook, FiYoutube, FiMail, FiPhone, FiMapPin, FiExternalLink } from "react-icons/fi";

const brandLinks = [
    { name: "Lakmé", url: "https://www.lakmeindia.com" },
    { name: "Maybelline", url: "https://www.maybelline.co.in" },
    { name: "L'Oréal", url: "https://www.lorealparis.co.in" },
    { name: "MAC", url: "https://www.maccosmetics.in" },
    { name: "Huda Beauty", url: "https://hudabeauty.com" },
    { name: "Mamaearth", url: "https://www.mamaearth.in" },
];

const shopLinks = [
    { name: "Perfumes", href: "/products?category=perfume" },
    { name: "Lipsticks", href: "/products?category=lipstick" },
    { name: "Skincare", href: "/products?category=cream" },
    { name: "New Arrivals", href: "/products" },
    { name: "Bestsellers", href: "/products" },
    { name: "All Products", href: "/products" },
];

export default function Footer() {
    return (
        <footer className="bg-luxury-midnight text-gray-300">
            {/* Newsletter Section */}
            <div className="border-b border-white/10">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
                    <div className="flex flex-col md:flex-row items-center justify-between gap-6">
                        <div>
                            <h3 className="font-display text-2xl font-bold text-white mb-2">
                                Join the <span className="gold-text">LUXÉ BEAUTY</span> Club
                            </h3>
                            <p className="text-gray-400 text-sm">
                                Subscribe for exclusive offers, beauty tips & early access to new launches.
                            </p>
                        </div>
                        <div className="flex w-full md:w-auto gap-2">
                            <input
                                type="email"
                                placeholder="Enter your email"
                                className="px-5 py-3 rounded-full bg-white/10 border border-white/10 text-white placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-primary-500 flex-1 md:w-72 text-sm"
                            />
                            <button className="btn-primary whitespace-nowrap text-sm">Subscribe</button>
                        </div>
                    </div>
                </div>
            </div>

            {/* Main Footer */}
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
                <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
                    {/* About */}
                    <div className="col-span-2 md:col-span-1">
                        <h4 className="font-display text-lg font-bold text-white mb-4">
                            LUXÉ <span className="text-primary-400">BEAUTY</span>
                        </h4>
                        <p className="text-sm text-gray-400 mb-4 leading-relaxed">
                            Your premium destination for luxury cosmetics. We curate the finest beauty products from
                            world-renowned brands.
                        </p>
                        <div className="flex gap-3">
                            {[FiInstagram, FiTwitter, FiFacebook, FiYoutube].map((Icon, i) => (
                                <a
                                    key={i}
                                    href="#"
                                    className="w-9 h-9 rounded-full bg-white/10 flex items-center justify-center hover:bg-primary-500 transition-colors"
                                >
                                    <Icon className="w-4 h-4" />
                                </a>
                            ))}
                        </div>
                    </div>

                    {/* Quick Links */}
                    <div>
                        <h4 className="font-semibold text-white mb-4 text-sm uppercase tracking-wider">
                            Shop
                        </h4>
                        <ul className="space-y-2.5">
                            {shopLinks.map((link) => (
                                <li key={link.name}>
                                    <Link
                                        href={link.href}
                                        className="text-sm text-gray-400 hover:text-primary-400 transition-colors"
                                    >
                                        {link.name}
                                    </Link>
                                </li>
                            ))}
                        </ul>
                    </div>

                    {/* Brands - with redirect links */}
                    <div>
                        <h4 className="font-semibold text-white mb-4 text-sm uppercase tracking-wider">
                            Official Brand Sites
                        </h4>
                        <ul className="space-y-2.5">
                            {brandLinks.map((link) => (
                                <li key={link.name}>
                                    <a
                                        href={link.url}
                                        target="_blank"
                                        rel="noopener noreferrer"
                                        className="text-sm text-gray-400 hover:text-primary-400 transition-colors flex items-center gap-1.5"
                                    >
                                        {link.name}
                                        <FiExternalLink className="w-3 h-3 opacity-50" />
                                    </a>
                                </li>
                            ))}
                        </ul>
                    </div>

                    {/* Contact */}
                    <div>
                        <h4 className="font-semibold text-white mb-4 text-sm uppercase tracking-wider">
                            Contact Us
                        </h4>
                        <ul className="space-y-3">
                            <li className="flex items-center gap-2 text-sm text-gray-400">
                                <FiMail className="w-4 h-4 text-primary-400" />
                                hello@luxebeauty.com
                            </li>
                            <li className="flex items-center gap-2 text-sm text-gray-400">
                                <FiPhone className="w-4 h-4 text-primary-400" />
                                +91 98765 43210
                            </li>
                            <li className="flex items-start gap-2 text-sm text-gray-400">
                                <FiMapPin className="w-4 h-4 text-primary-400 mt-0.5" />
                                Mumbai, Maharashtra, India
                            </li>
                        </ul>
                    </div>
                </div>
            </div>

            {/* Bottom Bar */}
            <div className="border-t border-white/10">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-5 flex flex-col sm:flex-row items-center justify-between gap-3 text-xs text-gray-500">
                    <p>© 2024 LUXÉ BEAUTY. All rights reserved.</p>
                    <div className="flex gap-4">
                        <Link href="#" className="hover:text-primary-400 transition-colors">
                            Privacy Policy
                        </Link>
                        <Link href="#" className="hover:text-primary-400 transition-colors">
                            Terms of Service
                        </Link>
                        <Link href="#" className="hover:text-primary-400 transition-colors">
                            Refund Policy
                        </Link>
                    </div>
                </div>
            </div>
        </footer>
    );
}
