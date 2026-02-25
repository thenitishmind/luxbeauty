"use client";

import { motion, AnimatePresence } from "framer-motion";
import { useStore } from "@/lib/store";
import { FiX, FiMinus, FiPlus, FiTrash2, FiShoppingBag } from "react-icons/fi";
import Image from "next/image";
import Link from "next/link";

export default function CartDrawer() {
    const { cart, isCartOpen, setCartOpen, removeFromCart, updateQuantity, getCartTotal, clearCart } =
        useStore();

    const total = getCartTotal();
    const shipping = total > 999 ? 0 : 99;

    return (
        <AnimatePresence>
            {isCartOpen && (
                <>
                    {/* Overlay */}
                    <motion.div
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        exit={{ opacity: 0 }}
                        onClick={() => setCartOpen(false)}
                        className="fixed inset-0 bg-black/50 backdrop-blur-sm z-[60]"
                    />

                    {/* Drawer */}
                    <motion.div
                        initial={{ x: "100%" }}
                        animate={{ x: 0 }}
                        exit={{ x: "100%" }}
                        transition={{ type: "spring", damping: 25, stiffness: 200 }}
                        className="fixed right-0 top-0 bottom-0 w-full max-w-md z-[70] bg-white dark:bg-luxury-midnight shadow-2xl flex flex-col"
                    >
                        {/* Header */}
                        <div className="flex items-center justify-between p-5 border-b border-gray-100 dark:border-white/10">
                            <div className="flex items-center gap-3">
                                <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-primary-500 to-primary-700 flex items-center justify-center">
                                    <FiShoppingBag className="w-5 h-5 text-white" />
                                </div>
                                <div>
                                    <h2 className="font-display text-lg font-semibold">Shopping Bag</h2>
                                    <p className="text-xs text-gray-400">
                                        {cart.length} {cart.length === 1 ? "item" : "items"}
                                    </p>
                                </div>
                            </div>
                            <button
                                onClick={() => setCartOpen(false)}
                                className="p-2 rounded-full hover:bg-gray-100 dark:hover:bg-white/10 transition-colors"
                            >
                                <FiX className="w-5 h-5" />
                            </button>
                        </div>

                        {/* Cart Items */}
                        <div className="flex-1 overflow-y-auto p-5 space-y-4">
                            {cart.length === 0 ? (
                                <div className="flex flex-col items-center justify-center h-full text-center">
                                    <FiShoppingBag className="w-16 h-16 text-gray-200 dark:text-gray-700 mb-4" />
                                    <h3 className="font-display text-lg font-semibold mb-2">
                                        Your bag is empty
                                    </h3>
                                    <p className="text-sm text-gray-400 mb-6">
                                        Add some gorgeous products to get started!
                                    </p>
                                    <button
                                        onClick={() => setCartOpen(false)}
                                        className="btn-primary text-sm"
                                    >
                                        Continue Shopping
                                    </button>
                                </div>
                            ) : (
                                cart.map((item) => (
                                    <motion.div
                                        key={item.id}
                                        layout
                                        initial={{ opacity: 0, y: 20 }}
                                        animate={{ opacity: 1, y: 0 }}
                                        exit={{ opacity: 0, x: 100 }}
                                        className="flex gap-4 p-3 rounded-xl bg-gray-50 dark:bg-white/5 border border-gray-100 dark:border-white/5"
                                    >
                                        <div className="relative w-20 h-20 rounded-lg overflow-hidden flex-shrink-0">
                                            <Image
                                                src={item.image}
                                                alt={item.name}
                                                fill
                                                className="object-cover"
                                            />
                                        </div>
                                        <div className="flex-1 min-w-0">
                                            <h4 className="text-sm font-semibold truncate">{item.name}</h4>
                                            <p className="text-xs text-gray-400 mb-2">{item.brand}</p>
                                            {item.shade && (
                                                <span className="inline-block text-[10px] px-2 py-0.5 rounded-full bg-primary-100 dark:bg-primary-900/30 text-primary-600 dark:text-primary-400 mb-2">
                                                    {item.shade}
                                                </span>
                                            )}
                                            <div className="flex items-center justify-between">
                                                <div className="flex items-center gap-2 bg-white dark:bg-white/10 rounded-lg border border-gray-200 dark:border-white/10">
                                                    <button
                                                        onClick={() => updateQuantity(item.id, item.quantity - 1)}
                                                        className="p-1.5 hover:text-primary-500 transition-colors"
                                                    >
                                                        <FiMinus className="w-3 h-3" />
                                                    </button>
                                                    <span className="text-sm font-medium w-6 text-center">
                                                        {item.quantity}
                                                    </span>
                                                    <button
                                                        onClick={() => updateQuantity(item.id, item.quantity + 1)}
                                                        className="p-1.5 hover:text-primary-500 transition-colors"
                                                    >
                                                        <FiPlus className="w-3 h-3" />
                                                    </button>
                                                </div>
                                                <div className="flex items-center gap-2">
                                                    <span className="text-sm font-bold">
                                                        ₹{(item.price * item.quantity).toLocaleString()}
                                                    </span>
                                                    <button
                                                        onClick={() => removeFromCart(item.id)}
                                                        className="p-1.5 text-red-400 hover:text-red-500 hover:bg-red-50 dark:hover:bg-red-900/20 rounded-lg transition-colors"
                                                    >
                                                        <FiTrash2 className="w-3.5 h-3.5" />
                                                    </button>
                                                </div>
                                            </div>
                                        </div>
                                    </motion.div>
                                ))
                            )}
                        </div>

                        {/* Footer */}
                        {cart.length > 0 && (
                            <div className="p-5 border-t border-gray-100 dark:border-white/10 space-y-4">
                                <div className="space-y-2 text-sm">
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
                                    {shipping > 0 && (
                                        <p className="text-[11px] text-primary-500">
                                            Add ₹{(999 - total).toLocaleString()} more for free shipping
                                        </p>
                                    )}
                                    <div className="flex justify-between text-base font-bold pt-2 border-t border-gray-100 dark:border-white/10">
                                        <span>Total</span>
                                        <span className="gold-text">
                                            ₹{(total + shipping).toLocaleString()}
                                        </span>
                                    </div>
                                </div>

                                <Link
                                    href="/checkout"
                                    onClick={() => setCartOpen(false)}
                                    className="block w-full text-center btn-gold py-3.5 text-sm"
                                >
                                    Proceed to Checkout
                                </Link>

                                <button
                                    onClick={clearCart}
                                    className="w-full text-center text-xs text-gray-400 hover:text-red-500 transition-colors py-1"
                                >
                                    Clear Cart
                                </button>
                            </div>
                        )}
                    </motion.div>
                </>
            )}
        </AnimatePresence>
    );
}
