"use client";

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Trophy, User, TrendingUp, CircleX } from "lucide-react";

type UserStatsProps = {
  stats: {
    gamesPlayed: number;
    wins: number;
    losses: number;
    draws: number;
    winRate: number;
  };
};

export default function UserStats({ stats }: UserStatsProps) {
  const { gamesPlayed, wins, losses, draws, winRate } = stats;

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
      <Card>
        <CardHeader className="flex flex-row items-center justify-between pb-2">
          <CardTitle className="text-sm font-medium">Total Games</CardTitle>
          <User className="h-4 w-4 text-muted-foreground" />
        </CardHeader>
        <CardContent>
          <div className="text-2xl font-bold">{gamesPlayed}</div>
          <p className="text-xs text-muted-foreground">
            Games played so far
          </p>
        </CardContent>
      </Card>
      
      <Card>
        <CardHeader className="flex flex-row items-center justify-between pb-2">
          <CardTitle className="text-sm font-medium">Wins</CardTitle>
          <Trophy className="h-4 w-4 text-green-600 dark:text-green-500" />
        </CardHeader>
        <CardContent>
          <div className="text-2xl font-bold">{wins}</div>
          <p className="text-xs text-muted-foreground">
            {gamesPlayed > 0 
              ? `${Math.round((wins / gamesPlayed) * 100)}% win rate`
              : "No games played yet"}
          </p>
        </CardContent>
      </Card>
      
      <Card>
        <CardHeader className="flex flex-row items-center justify-between pb-2">
          <CardTitle className="text-sm font-medium">Losses</CardTitle>
          <CircleX className="h-4 w-4 text-red-600 dark:text-red-500" />
        </CardHeader>
        <CardContent>
          <div className="text-2xl font-bold">{losses}</div>
          <p className="text-xs text-muted-foreground">
            {gamesPlayed > 0 
              ? `${Math.round((losses / gamesPlayed) * 100)}% loss rate`
              : "No games played yet"}
          </p>
        </CardContent>
      </Card>
      
      <Card>
        <CardHeader className="flex flex-row items-center justify-between pb-2">
          <CardTitle className="text-sm font-medium">Win Rate</CardTitle>
          <TrendingUp className="h-4 w-4 text-blue-600 dark:text-blue-500" />
        </CardHeader>
        <CardContent>
          <div className="text-2xl font-bold">{winRate}%</div>
          <p className="text-xs text-muted-foreground">
            {draws} draws ({gamesPlayed > 0 ? `${Math.round((draws / gamesPlayed) * 100)}%` : '0%'})
          </p>
        </CardContent>
      </Card>
    </div>
  );
}

