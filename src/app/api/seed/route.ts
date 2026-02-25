import { NextResponse } from "next/server";
import connectDB from "@/lib/mongodb";
import Product from "@/models/Product";
import { products } from "@/data/products";

export const dynamic = 'force-dynamic';

export async function POST() {
    try {
        await connectDB();

        // Clear existing products
        await Product.deleteMany({});

        // Transform products to match MongoDB schema
        const transformedProducts = products.map(product => ({
            name: product.name,
            brand: product.brand,
            category: product.category,
            price: product.price,
            originalPrice: product.originalPrice,
            rating: product.rating,
            reviewCount: product.reviewCount,
            image: product.image,
            images: product.images,
            description: product.description,
            features: product.features,
            inStock: product.inStock,
            badge: product.badge,
            shade: product.shade,
            size: product.size,
            buyLink: product.buyLink,
        }));

        // Insert products to MongoDB
        const insertedProducts = await Product.insertMany(transformedProducts);

        return NextResponse.json({
            message: `Successfully seeded ${insertedProducts.length} products`,
            count: insertedProducts.length
        });
    } catch (error) {
        console.error("Seed error:", error);
        return NextResponse.json(
            { error: "Failed to seed products" },
            { status: 500 }
        );
    }
}