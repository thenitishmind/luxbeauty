import type { Metadata } from "next";
import "./globals.css";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import CartDrawer from "@/components/CartDrawer";
import DarkModeProvider from "@/components/DarkModeProvider";
import { AuthProvider } from "@/lib/useAuth";

export const metadata: Metadata = {
    title: "LUXÉ BEAUTY | Premium Multi-Brand Cosmetic Store",
    description:
        "Discover luxury cosmetics from Lakmé, Maybelline, L'Oréal, MAC, Huda Beauty, Mamaearth, Plum & Nivea. Shop perfumes, lipsticks, and skincare products with premium quality.",
    keywords:
        "cosmetics, beauty, skincare, perfume, lipstick, cream, Lakmé, Maybelline, MAC, L'Oréal, Huda Beauty",
    openGraph: {
        title: "LUXÉ BEAUTY | Premium Multi-Brand Cosmetic Store",
        description: "Your destination for luxury beauty products",
        type: "website",
    },
};

export default function RootLayout({
    children,
}: {
    children: React.ReactNode;
}) {
    return (
        <html lang="en" suppressHydrationWarning>
            <body className="min-h-screen antialiased">
                <DarkModeProvider>
                    <AuthProvider>
                        <Navbar />
                        <CartDrawer />
                        <main className="min-h-screen">{children}</main>
                        <Footer />
                    </AuthProvider>
                </DarkModeProvider>
            </body>
        </html>
    );
}
