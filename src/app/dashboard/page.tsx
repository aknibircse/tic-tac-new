import { Metadata } from "next";
import Link from "next/link";
import { getServerSession } from "next-auth/next";
import { authOptions } from "@/app/api/auth/[...nextauth]/route";
import { getCurrentUser } from "@/lib/auth";
import connectToDatabase from "@/lib/db/connect";
import type { IGame } from "@/lib/db/models/game";
import { Game, UserStats } from "@/lib/db/models";
import type { IUserStats } from "@/lib/db/models/userStats";
import UserStatsComponent from "@/components/dashboard/UserStats";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card";
import { Play, History, ChevronRight, Flag } from "lucide-react";

export const metadata: Metadata = {
  title: "Dashboard | Tic Tac Toe",
  description: "View your Tic Tac Toe game statistics and recent games",
};

export default async function DashboardPage() {
  const session = await getServerSession(authOptions);
  const user = await getCurrentUser();
  
  if (!user) {
    return null; // This should be handled by the layout
  }
  
  // Connect to database
  await connectToDatabase();
  
  // Get user stats
  const userStatsRecord = (await UserStats.findOne({ userId: user.id })) as IUserStats | null;
  const statsData = {
    gamesPlayed: userStatsRecord?.gamesPlayed ?? 0,
    wins: userStatsRecord?.wins ?? 0,
    losses: userStatsRecord?.losses ?? 0,
    draws: userStatsRecord?.draws ?? 0,
    winRate: userStatsRecord?.winRate ?? 0,
  };
  
  // Get recent games (limit to 5)
  const recentGames = (await Game.find({
    $or: [{ 'playerX.userId': user.id }, { 'playerO.userId': user.id }],
  })
    .sort({ startedAt: -1 })
    .limit(5)
    .lean()) as any[];
  
  return (
    <div className="space-y-8">
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
        <div>
          <h1 className="text-2xl font-bold tracking-tight">Dashboard</h1>
          <p className="text-muted-foreground">
            Welcome back, {user.name}! Here's an overview of your game statistics.
          </p>
        </div>
        <Button asChild className="gap-2">
          <Link href="/game">
            <Play className="h-4 w-4" />
            Play Now
          </Link>
        </Button>
      </div>
      
      {/* User Stats */}
      <UserStatsComponent stats={statsData} />
      
      {/* Recent Games */}
      <Card>
        <CardHeader className="flex flex-row items-center justify-between">
          <div>
            <CardTitle>Recent Games</CardTitle>
            <CardDescription>Your most recent Tic Tac Toe games</CardDescription>
          </div>
          <Button variant="outline" size="sm" asChild>
            <Link href="/dashboard/games">
              <History className="mr-2 h-4 w-4" />
              View All
            </Link>
          </Button>
        </CardHeader>
        <CardContent>
          {recentGames.length > 0 ? (
            <div className="space-y-4">
              {recentGames.map((game: any) => (
                <div key={game._id.toString()} className="flex items-center justify-between border-b pb-4 last:border-0 last:pb-0">
                  <div>
                    <p className="text-sm">Date: {new Date(game.endedAt || game.startedAt).toLocaleString()}</p>
                    <p className="text-sm">Winner: {game.winner ?? 'In Progress'}</p>
                  </div>
                  <ChevronRight className="h-5 w-5 text-muted-foreground" />
                </div>
              ))}
            </div>
          ) : (
            <p className="text-center text-muted-foreground">No recent games.</p>
          )}
        </CardContent>
      </Card>
    </div>
  );
}
