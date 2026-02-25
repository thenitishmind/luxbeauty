"use client";

import { create } from "zustand";

export interface CartItem {
    id: string;
    name: string;
    brand: string;
    price: number;
    image: string;
    quantity: number;
    shade?: string;
}

export interface WishlistItem {
    id: string;
    name: string;
    brand: string;
    price: number;
    image: string;
}

interface StoreState {
    // Cart
    cart: CartItem[];
    addToCart: (item: Omit<CartItem, "quantity">) => void;
    removeFromCart: (id: string) => void;
    updateQuantity: (id: string, quantity: number) => void;
    clearCart: () => void;
    getCartTotal: () => number;
    getCartCount: () => number;

    // Wishlist
    wishlist: WishlistItem[];
    addToWishlist: (item: WishlistItem) => void;
    removeFromWishlist: (id: string) => void;
    isInWishlist: (id: string) => boolean;

    // UI State
    isCartOpen: boolean;
    setCartOpen: (open: boolean) => void;
    isDarkMode: boolean;
    toggleDarkMode: () => void;
    searchQuery: string;
    setSearchQuery: (query: string) => void;
}

export const useStore = create<StoreState>((set, get) => ({
    // Cart State
    cart: [],

    addToCart: (item) =>
        set((state) => {
            const existing = state.cart.find((i) => i.id === item.id);
            if (existing) {
                return {
                    cart: state.cart.map((i) =>
                        i.id === item.id ? { ...i, quantity: i.quantity + 1 } : i
                    ),
                };
            }
            return { cart: [...state.cart, { ...item, quantity: 1 }] };
        }),

    removeFromCart: (id) =>
        set((state) => ({
            cart: state.cart.filter((i) => i.id !== id),
        })),

    updateQuantity: (id, quantity) =>
        set((state) => ({
            cart:
                quantity <= 0
                    ? state.cart.filter((i) => i.id !== id)
                    : state.cart.map((i) => (i.id === id ? { ...i, quantity } : i)),
        })),

    clearCart: () => set({ cart: [] }),

    getCartTotal: () => {
        const { cart } = get();
        return cart.reduce((total, item) => total + item.price * item.quantity, 0);
    },

    getCartCount: () => {
        const { cart } = get();
        return cart.reduce((count, item) => count + item.quantity, 0);
    },

    // Wishlist State
    wishlist: [],

    addToWishlist: (item) =>
        set((state) => {
            if (state.wishlist.find((i) => i.id === item.id)) return state;
            return { wishlist: [...state.wishlist, item] };
        }),

    removeFromWishlist: (id) =>
        set((state) => ({
            wishlist: state.wishlist.filter((i) => i.id !== id),
        })),

    isInWishlist: (id) => {
        const { wishlist } = get();
        return wishlist.some((i) => i.id === id);
    },

    // UI State
    isCartOpen: false,
    setCartOpen: (open) => set({ isCartOpen: open }),

    isDarkMode: false,
    toggleDarkMode: () =>
        set((state) => ({ isDarkMode: !state.isDarkMode })),

    searchQuery: "",
    setSearchQuery: (query) => set({ searchQuery: query }),
}));
