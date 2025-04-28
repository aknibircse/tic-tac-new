import { NextRequest, NextResponse } from "next/server";
import { z } from "zod";
import { getServerSession } from "next-auth/next";
import { authOptions } from "@/app/api/auth/[...nextauth]/route";
import connectToDatabase from "@/lib/db/connect";
import { User, UserStats } from "@/lib/db/models";
import { getCurrentUser } from "@/lib/auth";

// Define validation schema for profile update
const updateProfileSchema = z.object({
  name: z.string().min(2, "Name must be at least 2 characters").max(50, "Name cannot exceed 50 characters").optional(),
  image: z.string().url("Invalid image URL").optional().nullable(),
});

// GET: Retrieve user profile
export async function GET() {
  try {
    // Check for authenticated session
    const session = await getServerSession(authOptions);
    if (!session?.user?.email) {
      return NextResponse.json(
        { error: "Unauthorized" },
        { status: 401 }
      );
    }

    // Get current user with additional details
    const user = await getCurrentUser();
    if (!user) {
      return NextResponse.json(
        { error: "User not found" },
        { status: 404 }
      );
    }

    // Connect to database
    await connectToDatabase();

    // Get user stats
    const stats = await UserStats.findByUserId(user.id);

    // Prepare response data (exclude sensitive information)
    const profileData = {
      id: user.id,
      name: user.name,
      email: user.email,
      image: user.image,
      stats: stats ? {
        gamesPlayed: stats.gamesPlayed,
        wins: stats.wins,
        losses: stats.losses,
        draws: stats.draws,
        winRate: stats.winRate,
      } : null,
    };

    // Return profile data
    return NextResponse.json(profileData, { status: 200 });
  } catch (error: any) {
    console.error("Get profile error:", error);
    
    return NextResponse.json(
      { error: error.message || "Internal server error" },
      { status: error.message ? 400 : 500 }
    );
  }
}

// PUT: Update user profile
export async function PUT(request: NextRequest) {
  try {
    // Check for authenticated session
    const session = await getServerSession(authOptions);
    if (!session?.user?.email) {
      return NextResponse.json(
        { error: "Unauthorized" },
        { status: 401 }
      );
    }

    // Parse request body
    const body = await request.json();

    // Validate input
    const validation = updateProfileSchema.safeParse(body);
    if (!validation.success) {
      return NextResponse.json(
        { error: "Validation failed", details: validation.error.format() },
        { status: 400 }
      );
    }

    const { name, image } = validation.data;

    // Connect to database
    await connectToDatabase();

    // Find user by email
    const user = await User.findByEmail(session.user.email);
    if (!user) {
      return NextResponse.json(
        { error: "User not found" },
        { status: 404 }
      );
    }

    // Update user profile
    if (name !== undefined) {
      user.name = name;
    }
    
    if (image !== undefined) {
      // Convert null to undefined since user.image expects string | undefined
      user.image = image === null ? undefined : image;
    }

    await user.save();

    // Return updated profile
    return NextResponse.json(
      {
        id: user.id.toString(),
        name: user.name,
        email: user.email,
        image: user.image,
      },
      { status: 200 }
    );
  } catch (error: any) {
    console.error("Update profile error:", error);
    
    return NextResponse.json(
      { error: error.message || "Internal server error" },
      { status: error.message ? 400 : 500 }
    );
  }
}
