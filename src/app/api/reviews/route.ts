import { NextResponse } from "next/server";
import connectDB from "@/lib/mongodb";
import Review from "@/models/Review";
import Product from "@/models/Product";
import Order from "@/models/Order";
import { getAuthUser } from "@/lib/auth";

export const dynamic = 'force-dynamic';

// GET reviews for a product
export async function GET(request: Request) {
  try {
    await connectDB();
    const { searchParams } = new URL(request.url);
    const productId = searchParams.get("productId");

    if (!productId) {
      return NextResponse.json({ error: "Product ID is required" }, { status: 400 });
    }

    const reviews = await Review.find({ productId }).sort({ createdAt: -1 });

    return NextResponse.json({ reviews });
  } catch (error: unknown) {
    console.error("Get reviews error:", error);
    return NextResponse.json({ error: "Server error" }, { status: 500 });
  }
}

// POST - add a new review
export async function POST(request: Request) {
  try {
    const authUser = await getAuthUser();
    if (!authUser) {
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
    }

    await connectDB();
    const { productId, orderId, rating, comment } = await request.json();

    if (!productId || !orderId || !rating || !comment) {
      return NextResponse.json({ error: "All fields are required" }, { status: 400 });
    }

    if (rating < 1 || rating > 5) {
      return NextResponse.json({ error: "Rating must be between 1 and 5" }, { status: 400 });
    }

    // Verify the order belongs to the user and contains this product
    const order = await Order.findOne({
      _id: orderId,
      userId: authUser.userId,
      "items.productId": productId,
    });

    if (!order) {
      return NextResponse.json({ error: "You can only review products you have ordered" }, { status: 403 });
    }

    // Check if already reviewed
    const existingReview = await Review.findOne({ userId: authUser.userId, productId, orderId });
    if (existingReview) {
      return NextResponse.json({ error: "You have already reviewed this product for this order" }, { status: 409 });
    }

    const review = await Review.create({
      userId: authUser.userId,
      userName: authUser.name,
      userAvatar: `https://ui-avatars.com/api/?name=${encodeURIComponent(authUser.name)}&background=8B5CF6&color=fff`,
      productId,
      orderId,
      rating,
      comment,
    });

    // Update product rating
    const allReviews = await Review.find({ productId });
    const avgRating = allReviews.reduce((sum, r) => sum + r.rating, 0) / allReviews.length;

    await Product.findOneAndUpdate(
      { _id: productId },
      { rating: Math.round(avgRating * 10) / 10, reviewCount: allReviews.length }
    ).catch(() => {
      // Product might be from static data, not in DB
    });

    // Mark order as reviewed
    await Order.findByIdAndUpdate(orderId, { reviewed: true });

    return NextResponse.json({ review, message: "Review submitted successfully" });
  } catch (error: unknown) {
    console.error("Create review error:", error);
    return NextResponse.json({ error: "Server error" }, { status: 500 });
  }
}
