import Link from "next/link";
import GameBoard from '@/components/game/GameBoard';
import { Metadata } from "next";

export const metadata: Metadata = {
  title: "Play | Tic Tac Toe",
  description: "Play a new Tic Tac Toe game",
};

export default function GamePage() {
  return (
    <div className="flex flex-col items-center justify-center min-h-screen space-y-4">
      <h1 className="text-2xl font-bold">Play Tic Tac Toe</h1>
      <GameBoard />
      <Link href="/dashboard" className="text-blue-600 underline">
        Back to Dashboard
      </Link>
    </div>
  );
}
