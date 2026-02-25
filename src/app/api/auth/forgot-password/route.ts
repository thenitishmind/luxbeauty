import { NextResponse } from "next/server";
import connectDB from "@/lib/mongodb";
import User from "@/models/User";
import crypto from "crypto";

export const dynamic = 'force-dynamic';

export async function POST(request: Request) {
  try {
    await connectDB();
    const { email } = await request.json();

    if (!email) {
      return NextResponse.json({ error: "Email is required" }, { status: 400 });
    }

    const user = await User.findOne({ email: email.toLowerCase() });
    if (!user) {
      // Don't reveal whether the email exists
      return NextResponse.json({
        message: "If that email is registered, you will receive a password reset link.",
      });
    }

    // Generate reset token
    const resetToken = crypto.randomBytes(32).toString("hex");
    const hashedToken = crypto.createHash("sha256").update(resetToken).digest("hex");

    user.resetPasswordToken = hashedToken;
    user.resetPasswordExpires = new Date(Date.now() + 3600000); // 1 hour
    await user.save();

    // In production, send email. Here we log the token for demo:
    console.log(`Password reset token for ${email}: ${resetToken}`);

    // Try to send email via nodemailer if SMTP is configured
    try {
      const nodemailer = await import("nodemailer");
      const transporter = nodemailer.default.createTransport({
        host: process.env.SMTP_HOST || "smtp.gmail.com",
        port: Number(process.env.SMTP_PORT) || 587,
        secure: false,
        auth: {
          user: process.env.SMTP_USER,
          pass: process.env.SMTP_PASS,
        },
      });

      if (process.env.SMTP_USER) {
        await transporter.sendMail({
          from: `"LUXÉ BEAUTY" <${process.env.SMTP_USER}>`,
          to: email,
          subject: "Password Reset - LUXÉ BEAUTY",
          html: `
            <div style="font-family: Arial, sans-serif; max-width: 600px; margin: 0 auto;">
              <h2 style="color: #8B5CF6;">LUXÉ BEAUTY Password Reset</h2>
              <p>You requested a password reset. Use this token to reset your password:</p>
              <div style="background: #f3f4f6; padding: 15px; border-radius: 8px; margin: 20px 0;">
                <code style="font-size: 16px;">${resetToken}</code>
              </div>
              <p>This token expires in 1 hour.</p>
              <p>If you didn't request this, please ignore this email.</p>
            </div>
          `,
        });
      }
    } catch (emailErr) {
      console.log("Email not sent (SMTP not configured):", emailErr);
    }

    return NextResponse.json({
      message: "If that email is registered, you will receive a password reset link.",
      // For demo purposes, include the token:
      resetToken: resetToken,
    });
  } catch (error: unknown) {
    console.error("Forgot password error:", error);
    return NextResponse.json({ error: "Server error" }, { status: 500 });
  }
}
