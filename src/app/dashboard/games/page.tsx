import { Metadata } from "next";
import Link from "next/link";
import { Game } from "@/lib/db/models";
import { getCurrentUser } from "@/lib/auth";
import connectToDatabase from "@/lib/db/connect";
import GameHistoryTable from "@/components/dashboard/GameHistoryTable";
import { Button } from "@/components/ui/button";
import { Play, AlertCircle } from "lucide-react";
import { Alert, AlertDescription } from "@/components/ui/alert";

export const metadata: Metadata = {
  title: "Game History | Tic Tac Toe",
  description: "View your Tic Tac Toe game history and statistics",
};

export default async function GamesPage() {
  const user = await getCurrentUser();
  
  if (!user) {
    return null; // This should be handled by the layout
  }
  
  // Error state for database connection
  let dbError = false;
  let games: any[] = [];
  
  try {
    // Connect to database
    await connectToDatabase();
    
    // Get all user games
    games = await Game.findRecentByUser(user.id);
  } catch (error) {
    console.error("Error fetching games:", error);
    dbError = true;
  }
  
  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
        <div>
          <h1 className="text-2xl font-bold tracking-tight">Game History</h1>
          <p className="text-muted-foreground">
            View your past games and results.
          </p>
        </div>
        <Button asChild className="gap-2">
          <Link href="/game">
            <Play className="h-4 w-4" />
            New Game
          </Link>
        </Button>
      </div>
      
      {dbError ? (
        <Alert variant="destructive">
          <AlertCircle className="h-4 w-4" />
          <AlertDescription>
            There was an error fetching your game history. Please try again later.
          </AlertDescription>
        </Alert>
      ) : (
        <GameHistoryTable games={games} currentUserId={user.id} />
      )}
      
      {/* Additional content - Game stats summary */}
      {!dbError && games.length > 0 && (
        <div className="mt-8 p-4 bg-gray-50 dark:bg-gray-800 rounded-md">
          <h3 className="text-lg font-medium mb-2">Game Statistics</h3>
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-4 text-center">
            <div>
              <p className="text-sm text-muted-foreground">Total Games</p>
              <p className="text-2xl font-bold">{games.length}</p>
            </div>
            <div>
              <p className="text-sm text-muted-foreground">Wins</p>
              <p className="text-2xl font-bold text-green-600 dark:text-green-500">
                {games.filter(g => 
                  (g.playerX.userId === user.id && g.winner === "X") || 
                  (g.playerO.userId === user.id && g.winner === "O")
                ).length}
              </p>
            </div>
            <div>
              <p className="text-sm text-muted-foreground">Losses</p>
              <p className="text-2xl font-bold text-red-600 dark:text-red-500">
                {games.filter(g => 
                  (g.playerX.userId === user.id && g.winner === "O") || 
                  (g.playerO.userId === user.id && g.winner === "X")
                ).length}
              </p>
            </div>
            <div>
              <p className="text-sm text-muted-foreground">Draws</p>
              <p className="text-2xl font-bold text-blue-600 dark:text-blue-500">
                {games.filter(g => g.winner === "DRAW").length}
              </p>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

