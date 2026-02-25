import { NextResponse } from "next/server";
import connectDB from "@/lib/mongodb";
import User from "@/models/User";
import { getAuthUser } from "@/lib/auth";

export const dynamic = 'force-dynamic';

// GET user's wishlist
export async function GET() {
  try {
    const authUser = await getAuthUser();
    if (!authUser) {
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
    }

    await connectDB();
    const user = await User.findById(authUser.userId);
    if (!user) {
      return NextResponse.json({ error: "User not found" }, { status: 404 });
    }

    return NextResponse.json({ wishlist: user.wishlist || [] });
  } catch (error: unknown) {
    console.error("Get wishlist error:", error);
    return NextResponse.json({ error: "Server error" }, { status: 500 });
  }
}

// POST - add/remove item from wishlist
export async function POST(request: Request) {
  try {
    const authUser = await getAuthUser();
    if (!authUser) {
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
    }

    await connectDB();
    const { productId, action } = await request.json();

    if (!productId) {
      return NextResponse.json({ error: "Product ID is required" }, { status: 400 });
    }

    const user = await User.findById(authUser.userId);
    if (!user) {
      return NextResponse.json({ error: "User not found" }, { status: 404 });
    }

    if (action === "remove") {
      user.wishlist = user.wishlist.filter((id: string) => id !== productId);
    } else {
      if (!user.wishlist.includes(productId)) {
        user.wishlist.push(productId);
      }
    }

    await user.save();

    return NextResponse.json({ wishlist: user.wishlist, message: action === "remove" ? "Removed from wishlist" : "Added to wishlist" });
  } catch (error: unknown) {
    console.error("Update wishlist error:", error);
    return NextResponse.json({ error: "Server error" }, { status: 500 });
  }
}
