"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import Image from "next/image";
import Link from "next/link";
import { useStore } from "@/lib/store";
import {
    FiShield,
    FiCreditCard,
    FiTruck,
    FiCheck,
    FiLock,
    FiArrowLeft,
} from "react-icons/fi";

export default function CheckoutPage() {
    const { cart, getCartTotal, clearCart } = useStore();
    const [step, setStep] = useState(1);
    const [orderPlaced, setOrderPlaced] = useState(false);

    const total = getCartTotal();
    const shipping = total > 999 ? 0 : 99;
    const tax = Math.round(total * 0.18);
    const grandTotal = total + shipping + tax;

    const handlePlaceOrder = () => {
        setOrderPlaced(true);
        clearCart();
    };

    if (orderPlaced) {
        return (
            <div className="min-h-screen flex items-center justify-center py-20 px-4">
                <motion.div
                    initial={{ opacity: 0, scale: 0.9 }}
                    animate={{ opacity: 1, scale: 1 }}
                    className="text-center max-w-md"
                >
                    <div className="w-20 h-20 rounded-full bg-green-100 dark:bg-green-900/30 flex items-center justify-center mx-auto mb-6">
                        <FiCheck className="w-10 h-10 text-green-500" />
                    </div>
                    <h1 className="font-display text-3xl font-bold mb-3">Order Placed!</h1>
                    <p className="text-gray-500 dark:text-gray-400 mb-2">
                        Thank you for shopping with LUXÉ BEAUTY
                    </p>
                    <p className="text-sm text-gray-400 mb-8">
                        Order #LB{Math.floor(Math.random() * 100000)} — You&apos;ll receive a confirmation email shortly.
                    </p>
                    <Link href="/products" className="btn-primary inline-flex items-center gap-2">
                        Continue Shopping
                    </Link>
                </motion.div>
            </div>
        );
    }

    if (cart.length === 0) {
        return (
            <div className="min-h-screen flex items-center justify-center py-20 px-4">
                <div className="text-center">
                    <p className="text-6xl mb-4">🛒</p>
                    <h2 className="font-display text-2xl font-bold mb-3">Your cart is empty</h2>
                    <p className="text-gray-400 mb-6">Add some products before checking out.</p>
                    <Link href="/products" className="btn-primary inline-flex items-center gap-2">
                        <FiArrowLeft /> Browse Products
                    </Link>
                </div>
            </div>
        );
    }

    return (
        <div className="min-h-screen py-8">
            <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
                {/* Header */}
                <div className="flex items-center justify-between mb-8">
                    <h1 className="font-display text-2xl md:text-3xl font-bold">Checkout</h1>
                    <div className="flex items-center gap-2 text-sm text-gray-400">
                        <FiLock className="w-4 h-4 text-green-500" />
                        Secure Checkout
                    </div>
                </div>

                {/* Progress Steps */}
                <div className="flex items-center justify-center gap-2 mb-12">
                    {["Shipping", "Payment", "Review"].map((s, i) => (
                        <div key={s} className="flex items-center gap-2">
                            <div
                                className={`w-8 h-8 rounded-full flex items-center justify-center text-xs font-bold transition-colors ${step > i + 1
                                        ? "bg-green-500 text-white"
                                        : step === i + 1
                                            ? "bg-primary-500 text-white"
                                            : "bg-gray-200 dark:bg-white/10 text-gray-400"
                                    }`}
                            >
                                {step > i + 1 ? <FiCheck /> : i + 1}
                            </div>
                            <span
                                className={`text-xs font-medium hidden sm:block ${step >= i + 1 ? "text-primary-500" : "text-gray-400"
                                    }`}
                            >
                                {s}
                            </span>
                            {i < 2 && (
                                <div className={`w-12 h-0.5 ${step > i + 1 ? "bg-green-500" : "bg-gray-200 dark:bg-white/10"}`} />
                            )}
                        </div>
                    ))}
                </div>

                <div className="grid lg:grid-cols-5 gap-8">
                    {/* Form */}
                    <div className="lg:col-span-3">
                        {step === 1 && (
                            <motion.div initial={{ opacity: 0, x: -20 }} animate={{ opacity: 1, x: 0 }} className="space-y-6">
                                <h2 className="font-display text-xl font-semibold flex items-center gap-2">
                                    <FiTruck className="text-primary-500" /> Shipping Address
                                </h2>
                                <div className="grid grid-cols-2 gap-4">
                                    <div className="col-span-2 sm:col-span-1">
                                        <label className="block text-xs font-medium text-gray-500 mb-1.5">First Name</label>
                                        <input type="text" defaultValue="Nitish" className="w-full px-4 py-3 rounded-xl border border-gray-200 dark:border-white/10 bg-white dark:bg-luxury-midnight text-sm focus:outline-none focus:ring-2 focus:ring-primary-400" />
                                    </div>
                                    <div className="col-span-2 sm:col-span-1">
                                        <label className="block text-xs font-medium text-gray-500 mb-1.5">Last Name</label>
                                        <input type="text" className="w-full px-4 py-3 rounded-xl border border-gray-200 dark:border-white/10 bg-white dark:bg-luxury-midnight text-sm focus:outline-none focus:ring-2 focus:ring-primary-400" />
                                    </div>
                                    <div className="col-span-2">
                                        <label className="block text-xs font-medium text-gray-500 mb-1.5">Email</label>
                                        <input type="email" className="w-full px-4 py-3 rounded-xl border border-gray-200 dark:border-white/10 bg-white dark:bg-luxury-midnight text-sm focus:outline-none focus:ring-2 focus:ring-primary-400" />
                                    </div>
                                    <div className="col-span-2">
                                        <label className="block text-xs font-medium text-gray-500 mb-1.5">Address</label>
                                        <input type="text" className="w-full px-4 py-3 rounded-xl border border-gray-200 dark:border-white/10 bg-white dark:bg-luxury-midnight text-sm focus:outline-none focus:ring-2 focus:ring-primary-400" />
                                    </div>
                                    <div>
                                        <label className="block text-xs font-medium text-gray-500 mb-1.5">City</label>
                                        <input type="text" className="w-full px-4 py-3 rounded-xl border border-gray-200 dark:border-white/10 bg-white dark:bg-luxury-midnight text-sm focus:outline-none focus:ring-2 focus:ring-primary-400" />
                                    </div>
                                    <div>
                                        <label className="block text-xs font-medium text-gray-500 mb-1.5">PIN Code</label>
                                        <input type="text" className="w-full px-4 py-3 rounded-xl border border-gray-200 dark:border-white/10 bg-white dark:bg-luxury-midnight text-sm focus:outline-none focus:ring-2 focus:ring-primary-400" />
                                    </div>
                                    <div className="col-span-2">
                                        <label className="block text-xs font-medium text-gray-500 mb-1.5">Phone</label>
                                        <input type="tel" className="w-full px-4 py-3 rounded-xl border border-gray-200 dark:border-white/10 bg-white dark:bg-luxury-midnight text-sm focus:outline-none focus:ring-2 focus:ring-primary-400" />
                                    </div>
                                </div>
                                <button onClick={() => setStep(2)} className="btn-primary w-full py-3.5">
                                    Continue to Payment
                                </button>
                            </motion.div>
                        )}

                        {step === 2 && (
                            <motion.div initial={{ opacity: 0, x: -20 }} animate={{ opacity: 1, x: 0 }} className="space-y-6">
                                <h2 className="font-display text-xl font-semibold flex items-center gap-2">
                                    <FiCreditCard className="text-primary-500" /> Payment Method
                                </h2>

                                {/* Razorpay */}
                                <div className="p-5 rounded-xl border-2 border-primary-500 bg-primary-50/50 dark:bg-primary-900/10">
                                    <div className="flex items-center gap-3 mb-3">
                                        <div className="w-10 h-10 rounded-lg bg-blue-600 flex items-center justify-center text-white text-xs font-bold">R</div>
                                        <div>
                                            <p className="font-semibold text-sm">Razorpay</p>
                                            <p className="text-xs text-gray-400">UPI, Cards, Net Banking & More</p>
                                        </div>
                                    </div>
                                    <p className="text-xs text-gray-500 dark:text-gray-400">
                                        Pay securely using Razorpay. Supports UPI, Credit/Debit Cards, Net Banking, and Wallets.
                                    </p>
                                </div>

                                <div className="p-5 rounded-xl border border-gray-200 dark:border-white/10 hover:border-primary-300 transition-colors cursor-pointer">
                                    <div className="flex items-center gap-3">
                                        <div className="w-10 h-10 rounded-lg bg-green-100 dark:bg-green-900/30 flex items-center justify-center">
                                            <span className="text-green-600 text-lg">💰</span>
                                        </div>
                                        <div>
                                            <p className="font-semibold text-sm">Cash on Delivery</p>
                                            <p className="text-xs text-gray-400">Pay when you receive your order</p>
                                        </div>
                                    </div>
                                </div>

                                <div className="flex gap-3">
                                    <button onClick={() => setStep(1)} className="flex-1 py-3 rounded-full border border-gray-200 dark:border-white/10 font-medium text-sm hover:bg-gray-50 dark:hover:bg-white/5 transition-colors">
                                        Back
                                    </button>
                                    <button onClick={() => setStep(3)} className="flex-1 btn-primary py-3">
                                        Review Order
                                    </button>
                                </div>
                            </motion.div>
                        )}

                        {step === 3 && (
                            <motion.div initial={{ opacity: 0, x: -20 }} animate={{ opacity: 1, x: 0 }} className="space-y-6">
                                <h2 className="font-display text-xl font-semibold flex items-center gap-2">
                                    <FiShield className="text-primary-500" /> Review Order
                                </h2>

                                <div className="space-y-3">
                                    {cart.map((item) => (
                                        <div key={item.id} className="flex items-center gap-4 p-3 rounded-xl bg-gray-50 dark:bg-white/5 border border-gray-100 dark:border-white/5">
                                            <div className="relative w-16 h-16 rounded-lg overflow-hidden flex-shrink-0">
                                                <Image src={item.image} alt={item.name} fill className="object-cover" />
                                            </div>
                                            <div className="flex-1 min-w-0">
                                                <p className="text-sm font-medium truncate">{item.name}</p>
                                                <p className="text-xs text-gray-400">{item.brand} × {item.quantity}</p>
                                            </div>
                                            <p className="text-sm font-bold">₹{(item.price * item.quantity).toLocaleString()}</p>
                                        </div>
                                    ))}
                                </div>

                                <div className="flex gap-3">
                                    <button onClick={() => setStep(2)} className="flex-1 py-3 rounded-full border border-gray-200 dark:border-white/10 font-medium text-sm hover:bg-gray-50 dark:hover:bg-white/5 transition-colors">
                                        Back
                                    </button>
                                    <button onClick={handlePlaceOrder} className="flex-1 btn-gold py-3.5 font-bold">
                                        Place Order — ₹{grandTotal.toLocaleString()}
                                    </button>
                                </div>
                            </motion.div>
                        )}
                    </div>

                    {/* Order Summary */}
                    <div className="lg:col-span-2">
                        <div className="sticky top-24 p-6 rounded-2xl bg-gray-50 dark:bg-luxury-midnight/50 border border-gray-100 dark:border-white/10">
                            <h3 className="font-display text-lg font-semibold mb-4">Order Summary</h3>

                            <div className="space-y-3 mb-4">
                                {cart.map((item) => (
                                    <div key={item.id} className="flex items-center gap-3">
                                        <div className="relative w-12 h-12 rounded-lg overflow-hidden flex-shrink-0">
                                            <Image src={item.image} alt={item.name} fill className="object-cover" />
                                        </div>
                                        <div className="flex-1 min-w-0">
                                            <p className="text-xs font-medium truncate">{item.name}</p>
                                            <p className="text-[10px] text-gray-400">Qty: {item.quantity}</p>
                                        </div>
                                        <p className="text-xs font-bold">₹{(item.price * item.quantity).toLocaleString()}</p>
                                    </div>
                                ))}
                            </div>

                            <div className="border-t border-gray-200 dark:border-white/10 pt-4 space-y-2 text-sm">
                                <div className="flex justify-between text-gray-500">
                                    <span>Subtotal</span>
                                    <span>₹{total.toLocaleString()}</span>
                                </div>
                                <div className="flex justify-between text-gray-500">
                                    <span>Shipping</span>
                                    <span className={shipping === 0 ? "text-green-500 font-medium" : ""}>
                                        {shipping === 0 ? "FREE" : `₹${shipping}`}
                                    </span>
                                </div>
                                <div className="flex justify-between text-gray-500">
                                    <span>Tax (GST 18%)</span>
                                    <span>₹{tax.toLocaleString()}</span>
                                </div>
                                <div className="flex justify-between text-lg font-bold pt-3 border-t border-gray-200 dark:border-white/10">
                                    <span>Total</span>
                                    <span className="gold-text">₹{grandTotal.toLocaleString()}</span>
                                </div>
                            </div>

                            <div className="mt-6 p-3 rounded-xl bg-green-50 dark:bg-green-900/10 border border-green-200 dark:border-green-800/30">
                                <p className="text-xs text-green-700 dark:text-green-400 font-medium flex items-center gap-2">
                                    <FiShield className="w-3.5 h-3.5" />
                                    Your payment information is encrypted and secure
                                </p>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
}
