import { NextRequest, NextResponse } from "next/server";
import { z } from "zod";
import connectToDatabase from "@/lib/db/connect";
import { User } from "@/lib/db/models";
import { 
  createUser, 
  generateOTP, 
  createVerificationToken 
} from "@/lib/auth";
import { sendVerificationEmail } from "@/lib/email/send-email";

// Define validation schema for registration
const registerSchema = z.object({
  email: z.string().email("Invalid email address"),
  name: z.string().min(2, "Name must be at least 2 characters").max(50, "Name cannot exceed 50 characters"),
  password: z.string().min(8, "Password must be at least 8 characters"),
});

export async function POST(request: NextRequest) {
  try {
    // Parse request body
    const body = await request.json();

    // Validate input
    const validation = registerSchema.safeParse(body);
    if (!validation.success) {
      return NextResponse.json(
        { error: "Validation failed", details: validation.error.format() },
        { status: 400 }
      );
    }

    const { email, name, password } = validation.data;

    // Connect to database
    await connectToDatabase();

    // Check if user already exists
    const existingUser = await User.findByEmail(email);
    if (existingUser) {
      // If the user exists but is not verified, we could offer to resend verification
      if (!existingUser.isVerified) {
        return NextResponse.json(
          { 
            error: "User exists but not verified", 
            message: "Your account is not verified. Please check your email or request a new verification code.",
            email
          },
          { status: 409 }
        );
      }
      
      return NextResponse.json(
        { error: "User already exists with this email" },
        { status: 409 }
      );
    }

    // Create new user
    const user = await createUser(email, name, password);

    // Generate OTP
    const otp = generateOTP(parseInt(process.env.OTP_LENGTH || "6"));

    // Create verification token
    const verificationToken = createVerificationToken(user.id, email, otp);

    // Update user with verification token
    await User.findByIdAndUpdate(user.id, {
      verificationToken,
      verificationTokenExpiry: new Date(Date.now() + parseInt(process.env.OTP_EXPIRY || "600") * 1000),
    });

    // Send verification email
    await sendVerificationEmail(email, name, otp);

    // Return success response
    return NextResponse.json(
      {
        message: "Registration successful. Please check your email for verification instructions.",
        email: email,
      },
      { status: 201 }
    );
  } catch (error: any) {
    console.error("Registration error:", error);
    
    return NextResponse.json(
      { error: error.message || "Internal server error" },
      { status: error.message ? 400 : 500 }
    );
  }
}

