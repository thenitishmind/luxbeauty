import { NextResponse } from "next/server";
import connectDB from "@/lib/mongodb";
import Order from "@/models/Order";
import { getAuthUser } from "@/lib/auth";

export const dynamic = 'force-dynamic';

// GET all orders for the authenticated user
export async function GET() {
  try {
    const authUser = await getAuthUser();
    if (!authUser) {
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
    }

    await connectDB();
    const orders = await Order.find({ userId: authUser.userId }).sort({ createdAt: -1 });

    return NextResponse.json({ orders });
  } catch (error: unknown) {
    console.error("Get orders error:", error);
    return NextResponse.json({ error: "Server error" }, { status: 500 });
  }
}

// POST - place a new order
export async function POST(request: Request) {
  try {
    const authUser = await getAuthUser();
    if (!authUser) {
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
    }

    await connectDB();
    const body = await request.json();
    const { items, shippingAddress, paymentMethod, subtotal, shipping, tax, total } = body;

    if (!items || items.length === 0) {
      return NextResponse.json({ error: "Cart is empty" }, { status: 400 });
    }

    if (!shippingAddress || !shippingAddress.firstName || !shippingAddress.street || !shippingAddress.city || !shippingAddress.pinCode) {
      return NextResponse.json({ error: "Shipping address is incomplete" }, { status: 400 });
    }

    // Generate tracking ID
    const trackingId = "LB" + Date.now().toString(36).toUpperCase() + Math.random().toString(36).substring(2, 6).toUpperCase();

    // Estimated delivery: 5-7 days
    const estimatedDelivery = new Date();
    estimatedDelivery.setDate(estimatedDelivery.getDate() + 5 + Math.floor(Math.random() * 3));

    const order = await Order.create({
      userId: authUser.userId,
      userEmail: authUser.email,
      userName: authUser.name,
      items,
      shippingAddress,
      paymentMethod: paymentMethod || "cod",
      subtotal,
      shipping,
      tax,
      total,
      status: "placed",
      trackingId,
      deliveryPartner: "LUXÉ Express",
      estimatedDelivery,
      statusHistory: [
        {
          status: "placed",
          date: new Date(),
          description: "Order placed successfully",
        },
      ],
    });

    // Simulate automatic status updates (confirmed after creation)
    setTimeout(async () => {
      try {
        await connectDB();
        await Order.findByIdAndUpdate(order._id, {
          status: "confirmed",
          $push: {
            statusHistory: {
              status: "confirmed",
              date: new Date(),
              description: "Order confirmed by seller",
            },
          },
        });
      } catch (e) {
        console.error("Auto-confirm error:", e);
      }
    }, 5000);

    return NextResponse.json({
      message: "Order placed successfully!",
      order: {
        id: order._id,
        trackingId: order.trackingId,
        status: order.status,
        estimatedDelivery: order.estimatedDelivery,
        total: order.total,
      },
    });
  } catch (error: unknown) {
    console.error("Create order error:", error);
    return NextResponse.json({ error: "Server error" }, { status: 500 });
  }
}
