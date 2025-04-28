import { NextRequest, NextResponse } from "next/server";
import { z } from "zod";
import connectToDatabase from "@/lib/db/connect";
import { User, UserStats } from "@/lib/db/models";
import { verifyVerificationToken } from "@/lib/auth";

// Define validation schema for email verification
const verifyEmailSchema = z.object({
  email: z.string().email("Invalid email address"),
  otp: z.string().min(4, "Invalid verification code"),
});

export async function POST(request: NextRequest) {
  try {
    // Parse request body
    const body = await request.json();

    // Validate input
    const validation = verifyEmailSchema.safeParse(body);
    if (!validation.success) {
      return NextResponse.json(
        { error: "Validation failed", details: validation.error.format() },
        { status: 400 }
      );
    }

    const { email, otp } = validation.data;

    // Connect to database
    await connectToDatabase();

    // Find user by email
    const user = await User.findByEmail(email);
    if (!user) {
      return NextResponse.json(
        { error: "User not found" },
        { status: 404 }
      );
    }

    // If user is already verified, return success
    if (user.isVerified) {
      return NextResponse.json(
        { message: "Email already verified", email },
        { status: 200 }
      );
    }

    // Check if verification token exists
    if (!user.verificationToken || !user.verificationTokenExpiry) {
      return NextResponse.json(
        { error: "Verification token not found. Please request a new verification code." },
        { status: 400 }
      );
    }

    // Check if verification token has expired
    if (user.verificationTokenExpiry < new Date()) {
      return NextResponse.json(
        { error: "Verification code has expired. Please request a new one." },
        { status: 400 }
      );
    }

    // Verify the OTP
    const decodedToken = verifyVerificationToken(user.verificationToken);
    if (!decodedToken || decodedToken.otp !== otp) {
      return NextResponse.json(
        { error: "Invalid verification code" },
        { status: 400 }
      );
    }

    // Mark user as verified and remove verification token
    user.isVerified = true;
    user.verificationToken = undefined;
    user.verificationTokenExpiry = undefined;
    await user.save();

    // Create initial user stats
    await UserStats.findOrCreateByUserId(user.id);

    // Return success response
    return NextResponse.json(
      {
        message: "Email verified successfully. You can now log in.",
        email,
      },
      { status: 200 }
    );
  } catch (error: any) {
    console.error("Email verification error:", error);
    
    return NextResponse.json(
      { error: error.message || "Internal server error" },
      { status: error.message ? 400 : 500 }
    );
  }
}
