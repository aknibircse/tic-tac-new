import { getServerSession } from "next-auth/next";
import { authOptions } from "@/app/api/auth/[...nextauth]/route";
import { User } from "@/lib/db/models";
import type { IUser } from "@/lib/db/models/user";
import bcrypt from "bcryptjs";
import jwt from "jsonwebtoken";
import connectToDatabase from "@/lib/db/connect";
import { Types } from "mongoose";

// Types for our JWT payloads
interface VerificationTokenPayload {
  userId: string;
  email: string;
  otp: string;
}

interface ResetPasswordTokenPayload {
  userId: string;
  email: string;
}

/**
 * Get the current session from the server
 */
export async function getSession() {
  return await getServerSession(authOptions);
}

/**
 * Get the current user from the session
 * Will connect to the database and fetch full user details
 */
export async function getCurrentUser() {
  try {
    const session = await getSession();

    if (!session?.user?.email) {
      return null;
    }

    await connectToDatabase();
    const user = await User.findOne({ email: session.user.email }) as IUser | null;

    if (!user) {
      return null;
    }

    return {
      id: user.id,
      name: user.name,
      email: user.email,
      image: user.image,
      isVerified: user.isVerified,
    };
  } catch (error) {
    console.error("Error getting current user:", error);
    return null;
  }
}

/**
 * Hash a password using bcrypt
 */
export async function hashPassword(password: string): Promise<string> {
  return await bcrypt.hash(password, 10);
}

/**
 * Compare a password with a hash
 */
export async function comparePassword(
  password: string,
  hashedPassword: string
): Promise<boolean> {
  return await bcrypt.compare(password, hashedPassword);
}

/**
 * Generate a random OTP code
 */
export function generateOTP(length: number = 6): string {
  const digits = "0123456789";
  let otp = "";

  for (let i = 0; i < length; i++) {
    otp += digits[Math.floor(Math.random() * 10)];
  }

  return otp;
}

/**
 * Create a verification token for email verification
 */
export function createVerificationToken(
  userId: string,
  email: string,
  otp: string
): string {
  const payload: VerificationTokenPayload = {
    userId,
    email,
    otp,
  };

  return jwt.sign(payload, process.env.JWT_SECRET as string, {
    expiresIn: Number(process.env.JWT_VERIFICATION_EXPIRY),
  });
}

/**
 * Verify a verification token
 */
export function verifyVerificationToken(
  token: string
): VerificationTokenPayload | null {
  try {
    const decoded = jwt.verify(
      token,
      process.env.JWT_SECRET as string
    ) as VerificationTokenPayload;
    return decoded;
  } catch (error) {
    console.error("Error verifying token:", error);
    return null;
  }
}

/**
 * Create a password reset token
 */
export function createPasswordResetToken(
  userId: string,
  email: string
): string {
  const payload: ResetPasswordTokenPayload = {
    userId,
    email,
  };

  return jwt.sign(payload, process.env.JWT_SECRET as string, {
    expiresIn: Number(process.env.JWT_RESET_EXPIRY),
  });
}

/**
 * Verify a password reset token
 */
export function verifyPasswordResetToken(
  token: string
): ResetPasswordTokenPayload | null {
  try {
    const decoded = jwt.verify(
      token,
      process.env.JWT_SECRET as string
    ) as ResetPasswordTokenPayload;
    return decoded;
  } catch (error) {
    console.error("Error verifying reset token:", error);
    return null;
  }
}

/**
 * Check if a user exists by email
 */
export async function userExists(email: string): Promise<boolean> {
  await connectToDatabase();
  const user = await User.findOne({ email });
  return !!user;
}

/**
 * Create a new user
 */
export async function createUser(
  email: string,
  name: string,
  password: string
): Promise<any> {
  await connectToDatabase();
  
  // Check if user already exists
  const existingUser = await User.findOne({ email });
  if (existingUser) {
    throw new Error("User already exists with this email");
  }

  // Create the user (Mongoose pre-save hook will hash the password)
  const user = (await User.create({
    email,
    name,
    hashedPassword: password,
    isVerified: false,
  })) as IUser;

  return {
    id: user.id,
    email: user.email,
    name: user.name,
  };
}
