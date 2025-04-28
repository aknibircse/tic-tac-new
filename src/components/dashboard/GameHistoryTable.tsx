"use client";

import { useState } from "react";
import Link from "next/link";
import { format } from "date-fns";
import { Button } from "@/components/ui/button";
import { Eye } from "lucide-react";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Badge } from "@/components/ui/badge";

type GameStatus = "IN_PROGRESS" | "COMPLETED" | "ABANDONED";

interface Game {
  _id: string;
  playerX: {
    userId: string | null;
    name: string;
  };
  playerO: {
    userId: string | null;
    name: string;
  };
  startedAt: string;
  endedAt: string | null;
  status: GameStatus;
  winner: "X" | "O" | "DRAW" | null;
}

interface GameHistoryTableProps {
  games: Game[];
  currentUserId: string;
}

export default function GameHistoryTable({ games, currentUserId }: GameHistoryTableProps) {
  const [filter, setFilter] = useState<"all" | "wins" | "losses" | "draws">("all");
  
  // Filter games based on selected filter
  const filteredGames = games.filter((game) => {
    if (filter === "all") return true;
    
    // Games that are not completed should be shown in "all" only
    if (game.status !== "COMPLETED") return false;
    
    const isPlayerX = game.playerX.userId === currentUserId;
    const isPlayerO = game.playerO.userId === currentUserId;
    
    if (filter === "wins") {
      return (isPlayerX && game.winner === "X") || (isPlayerO && game.winner === "O");
    }
    
    if (filter === "losses") {
      return (isPlayerX && game.winner === "O") || (isPlayerO && game.winner === "X");
    }
    
    if (filter === "draws") {
      return game.winner === "DRAW";
    }
    
    return true;
  });
  
  // Helper function to determine if current user won
  const didUserWin = (game: Game): boolean | null => {
    if (game.status !== "COMPLETED" || !game.winner || game.winner === "DRAW") return null;
    const isPlayerX = game.playerX.userId === currentUserId;
    return (isPlayerX && game.winner === "X") || (!isPlayerX && game.winner === "O");
  };
  
  // Helper function to get result text and style
  const getResultBadge = (game: Game) => {
    if (game.status === "IN_PROGRESS") {
      return <Badge variant="outline" className="bg-yellow-50 text-yellow-700 dark:bg-yellow-900/20 dark:text-yellow-400 border-yellow-200 dark:border-yellow-800">In Progress</Badge>;
    }
    
    if (game.status === "ABANDONED") {
      return <Badge variant="outline" className="bg-gray-50 text-gray-700 dark:bg-gray-800 dark:text-gray-400 border-gray-200 dark:border-gray-700">Abandoned</Badge>;
    }
    
    if (game.winner === "DRAW") {
      return <Badge variant="outline" className="bg-blue-50 text-blue-700 dark:bg-blue-900/20 dark:text-blue-400 border-blue-200 dark:border-blue-800">Draw</Badge>;
    }
    
    const userWon = didUserWin(game);
    
    if (userWon) {
      return <Badge variant="outline" className="bg-green-50 text-green-700 dark:bg-green-900/20 dark:text-green-400 border-green-200 dark:border-green-800">Won</Badge>;
    }
    
    return <Badge variant="outline" className="bg-red-50 text-red-700 dark:bg-red-900/20 dark:text-red-400 border-red-200 dark:border-red-800">Lost</Badge>;
  };
  
  // Get opponent name
  const getOpponentName = (game: Game): string => {
    const isPlayerX = game.playerX.userId === currentUserId;
    return isPlayerX ? game.playerO.name : game.playerX.name;
  };
  
  return (
    <div className="space-y-4">
      <div className="flex justify-between items-center">
        <h3 className="text-lg font-medium">Game History</h3>
        <div className="flex items-center gap-2">
          <span className="text-sm text-muted-foreground">Filter:</span>
          <Select
            value={filter}
            onValueChange={(value: string) => setFilter(value as "all" | "wins" | "losses" | "draws")}
          >
            <SelectTrigger className="w-[140px]">
              <SelectValue placeholder="Filter games" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="all">All Games</SelectItem>
              <SelectItem value="wins">Wins</SelectItem>
              <SelectItem value="losses">Losses</SelectItem>
              <SelectItem value="draws">Draws</SelectItem>
            </SelectContent>
          </Select>
        </div>
      </div>
      
      {filteredGames.length === 0 ? (
        <div className="flex flex-col items-center justify-center py-12 bg-gray-50 dark:bg-gray-800 rounded-md">
          <p className="text-muted-foreground mb-2">No games found</p>
          <p className="text-sm text-muted-foreground">
            {games.length === 0
              ? "You haven't played any games yet."
              : "No games match the selected filter."}
          </p>
        </div>
      ) : (
        <div className="rounded-md border">
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>Date</TableHead>
                <TableHead>Opponent</TableHead>
                <TableHead>Result</TableHead>
                <TableHead>Status</TableHead>
                <TableHead className="text-right">Action</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {filteredGames.map((game) => (
                <TableRow key={game._id}>
                  <TableCell className="font-medium">
                    {format(new Date(game.startedAt), "MMM d, yyyy")}
                    <div className="text-xs text-muted-foreground">
                      {format(new Date(game.startedAt), "h:mm a")}
                    </div>
                  </TableCell>
                  <TableCell>
                    <div className="font-medium">{getOpponentName(game)}</div>
                    <div className="text-xs text-muted-foreground">
                      {game.playerX.userId === currentUserId ? "You: X" : "You: O"}
                    </div>
                  </TableCell>
                  <TableCell>
                    {getResultBadge(game)}
                  </TableCell>
                  <TableCell>
                    {game.status === "COMPLETED" ? (
                      <span className="text-green-600 dark:text-green-500">Completed</span>
                    ) : game.status === "IN_PROGRESS" ? (
                      <span className="text-yellow-600 dark:text-yellow-500">In Progress</span>
                    ) : (
                      <span className="text-gray-600 dark:text-gray-400">Abandoned</span>
                    )}
                  </TableCell>
                  <TableCell className="text-right">
                    <Button
                      variant="ghost"
                      size="sm"
                      className="h-8 w-8 p-0"
                      asChild
                    >
                      <Link href={`/game/${game._id}`}>
                        <span className="sr-only">View game</span>
                        <Eye className="h-4 w-4" />
                      </Link>
                    </Button>
                  </TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </div>
      )}
    </div>
  );
}
