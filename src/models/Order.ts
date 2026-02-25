import mongoose, { Schema, Document, Model } from "mongoose";

export interface IOrderItem {
  productId: string;
  name: string;
  brand: string;
  price: number;
  quantity: number;
  image: string;
  shade?: string;
}

export interface IOrder extends Document {
  userId: string;
  userEmail: string;
  userName: string;
  items: IOrderItem[];
  shippingAddress: {
    firstName: string;
    lastName: string;
    email: string;
    phone: string;
    street: string;
    city: string;
    pinCode: string;
    state: string;
  };
  paymentMethod: "razorpay" | "cod";
  subtotal: number;
  shipping: number;
  tax: number;
  total: number;
  status: "placed" | "confirmed" | "shipped" | "out_for_delivery" | "delivered" | "cancelled";
  trackingId?: string;
  deliveryPartner?: string;
  estimatedDelivery?: Date;
  statusHistory: {
    status: string;
    date: Date;
    description: string;
  }[];
  reviewed: boolean;
  createdAt: Date;
  updatedAt: Date;
}

const OrderSchema = new Schema<IOrder>(
  {
    userId: { type: String, required: true },
    userEmail: { type: String, required: true },
    userName: { type: String, required: true },
    items: [
      {
        productId: { type: String, required: true },
        name: { type: String, required: true },
        brand: { type: String, required: true },
        price: { type: Number, required: true },
        quantity: { type: Number, required: true },
        image: { type: String, required: true },
        shade: String,
      },
    ],
    shippingAddress: {
      firstName: { type: String, required: true },
      lastName: { type: String, required: true },
      email: { type: String, required: true },
      phone: { type: String, required: true },
      street: { type: String, required: true },
      city: { type: String, required: true },
      pinCode: { type: String, required: true },
      state: { type: String, default: "India" },
    },
    paymentMethod: { type: String, enum: ["razorpay", "cod"], default: "cod" },
    subtotal: { type: Number, required: true },
    shipping: { type: Number, required: true },
    tax: { type: Number, required: true },
    total: { type: Number, required: true },
    status: {
      type: String,
      enum: ["placed", "confirmed", "shipped", "out_for_delivery", "delivered", "cancelled"],
      default: "placed",
    },
    trackingId: String,
    deliveryPartner: { type: String, default: "LUXÉ Express" },
    estimatedDelivery: Date,
    statusHistory: [
      {
        status: { type: String },
        date: { type: Date, default: Date.now },
        description: { type: String },
      },
    ],
    reviewed: { type: Boolean, default: false },
  },
  { timestamps: true }
);

const Order: Model<IOrder> =
  mongoose.models.Order || mongoose.model<IOrder>("Order", OrderSchema);

export default Order;
