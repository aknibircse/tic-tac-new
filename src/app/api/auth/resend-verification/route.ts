import { NextRequest, NextResponse } from "next/server";
import { z } from "zod";
import connectToDatabase from "@/lib/db/connect";
import { User } from "@/lib/db/models";
import { 
  generateOTP, 
  createVerificationToken 
} from "@/lib/auth";
import { sendVerificationEmail } from "@/lib/email/send-email";

// Define validation schema for resending verification
const resendVerificationSchema = z.object({
  email: z.string().email("Invalid email address"),
});

export async function POST(request: NextRequest) {
  try {
    // Parse request body
    const body = await request.json();

    // Validate input
    const validation = resendVerificationSchema.safeParse(body);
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
    if (!user) {
      // For security reasons, don't reveal that the user doesn't exist
      return NextResponse.json(
        { message: "If your email exists in our system, we've sent a verification code." },
        { status: 200 }
      );
    }

    // If user is already verified, return success
    if (user.isVerified) {
      return NextResponse.json(
        { message: "Email already verified. You can log in.", email },
        { status: 200 }
      );
    }

    // Check for rate limiting - prevent too many requests
    // If the user requested a code in the last 1 minute, don't allow another request
    const oneMinuteAgo = new Date(Date.now() - 60 * 1000);
    if (user.verificationTokenExpiry && user.verificationTokenExpiry > oneMinuteAgo) {
      return NextResponse.json(
        { error: "Please wait before requesting a new code" },
        { status: 429 } // Too Many Requests
      );
    }

    // Generate new OTP
    const otp = generateOTP(parseInt(process.env.OTP_LENGTH || "6"));

    // Create new verification token
    const verificationToken = createVerificationToken(user.id, email, otp);

    // Update user with new verification token
    user.verificationToken = verificationToken;
    user.verificationTokenExpiry = new Date(Date.now() + parseInt(process.env.OTP_EXPIRY || "600") * 1000);
    await user.save();

    // Send verification email
    await sendVerificationEmail(email, user.name, otp);

    // Return success response
    return NextResponse.json(
      {
        message: "Verification code sent. Please check your email.",
        email,
      },
      { status: 200 }
    );
  } catch (error: any) {
    console.error("Resend verification error:", error);
    
    return NextResponse.json(
      { error: error.message || "Internal server error" },
      { status: error.message ? 400 : 500 }
    );
  }
}
