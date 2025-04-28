import { NextRequest, NextResponse } from "next/server";
import { z } from "zod";
import connectToDatabase from "@/lib/db/connect";
import { User } from "@/lib/db/models";
import { createPasswordResetToken } from "@/lib/auth";
import { sendPasswordResetEmail } from "@/lib/email/send-email";

// Define validation schema for password reset request
const forgotPasswordSchema = z.object({
  email: z.string().email("Invalid email address"),
});

export async function POST(request: NextRequest) {
  try {
    // Parse request body
    const body = await request.json();

    // Validate input
    const validation = forgotPasswordSchema.safeParse(body);
    if (!validation.success) {
      return NextResponse.json(
        { error: "Validation failed", details: validation.error.format() },
        { status: 400 }
      );
    }

    const { email } = validation.data;

    // Connect to database
    await connectToDatabase();

    // Find user by email
    const user = await User.findByEmail(email);
    
    // For security reasons, don't reveal whether the user exists or not
    if (!user) {
      return NextResponse.json(
        { message: "If your email exists in our system, you will receive a password reset link." },
        { status: 200 }
      );
    }

    // Check if user is verified
    if (!user.isVerified) {
      return NextResponse.json(
        { error: "Account not verified. Please verify your email first." },
        { status: 400 }
      );
    }

    // Check for rate limiting - prevent too many requests
    // If the user requested a reset in the last 5 minutes, don't allow another request
    const fiveMinutesAgo = new Date(Date.now() - 5 * 60 * 1000);
    if (user.resetPasswordTokenExpiry && user.resetPasswordTokenExpiry > fiveMinutesAgo) {
      return NextResponse.json(
        { error: "Please wait before requesting another password reset" },
        { status: 429 } // Too Many Requests
      );
    }

    // Generate reset token
    const resetToken = createPasswordResetToken(user.id, email);

    // Update user with reset token
    user.resetPasswordToken = resetToken;
    user.resetPasswordTokenExpiry = new Date(
      Date.now() + parseInt(process.env.JWT_RESET_EXPIRY || "1800") * 1000
    );
    await user.save();

    // Send password reset email
    await sendPasswordResetEmail(email, user.name, resetToken);

    // Return success response
    return NextResponse.json(
      {
        message: "Password reset email sent. Please check your inbox.",
      },
      { status: 200 }
    );
  } catch (error: any) {
    console.error("Forgot password error:", error);
    
    return NextResponse.json(
      { error: error.message || "Internal server error" },
      { status: error.message ? 400 : 500 }
    );
  }
}
