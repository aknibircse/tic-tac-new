"use client";

import { useState, useEffect } from "react";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";

// Define types for the game
type Player = "X" | "O";
type BoardState = Array<Player | null>;
type GameStatus = "playing" | "won" | "draw";

// Define winning combinations (rows, columns, diagonals)
const WINNING_COMBINATIONS = [
  [0, 1, 2], // Top row
  [3, 4, 5], // Middle row
  [6, 7, 8], // Bottom row
  [0, 3, 6], // Left column
  [1, 4, 7], // Middle column
  [2, 5, 8], // Right column
  [0, 4, 8], // Diagonal top-left to bottom-right
  [2, 4, 6], // Diagonal top-right to bottom-left
];

export default function TicTacToe() {
  // Game state
  const [board, setBoard] = useState<BoardState>(Array(9).fill(null));
  const [currentPlayer, setCurrentPlayer] = useState<Player>("X");
  const [gameStatus, setGameStatus] = useState<GameStatus>("playing");
  const [winningCombination, setWinningCombination] = useState<number[] | null>(null);

  // Handle a cell click
  const handleCellClick = (index: number) => {
    // Don't allow moves if cell is already filled or game is over
    if (board[index] || gameStatus !== "playing") {
      return;
    }

    // Update the board with the current player's mark
    const newBoard = [...board];
    newBoard[index] = currentPlayer;
    setBoard(newBoard);

    // Switch to the next player
    setCurrentPlayer(currentPlayer === "X" ? "O" : "X");
  };

  // Check for a winner or draw
  useEffect(() => {
    // Check for a winner
    for (const combination of WINNING_COMBINATIONS) {
      const [a, b, c] = combination;
      if (board[a] && board[a] === board[b] && board[a] === board[c]) {
        setGameStatus("won");
        setWinningCombination(combination);
        return;
      }
    }

    // Check for a draw (all cells filled and no winner)
    if (!board.includes(null) && gameStatus !== "won") {
      setGameStatus("draw");
    }
  }, [board, gameStatus]);

  // Reset the game to initial state
  const resetGame = () => {
    setBoard(Array(9).fill(null));
    setCurrentPlayer("X");
    setGameStatus("playing");
    setWinningCombination(null);
  };

  // Determine the status message based on game state
  const getStatusMessage = () => {
    if (gameStatus === "won") {
      // Since we switch players after a move, the winner is the opposite of current player
      const winner = currentPlayer === "X" ? "O" : "X";
      return `Player ${winner} wins!`;
    } else if (gameStatus === "draw") {
      return "Game ended in a draw!";
    } else {
      return `Current player: ${currentPlayer}`;
    }
  };

  // Get the CSS class for a cell based on its state
  const getCellClass = (index: number) => {
    const baseClass = "flex items-center justify-center h-24 w-24 text-4xl font-bold border-2 rounded-md transition-all";
    
    // Highlight winning cells
    if (winningCombination?.includes(index)) {
      return `${baseClass} border-green-500 bg-green-100 dark:bg-green-900/20`;
    }
    
    // Special styling for filled cells based on player
    if (board[index] === "X") {
      return `${baseClass} border-blue-400 hover:bg-blue-50 dark:hover:bg-blue-900/10 text-blue-600 dark:text-blue-400`;
    } else if (board[index] === "O") {
      return `${baseClass} border-red-400 hover:bg-red-50 dark:hover:bg-red-900/10 text-red-600 dark:text-red-400`;
    }
    
    // Empty cell styling
    return `${baseClass} border-gray-300 dark:border-gray-700 hover:bg-gray-100 dark:hover:bg-gray-800 cursor-pointer`;
  };

  return (
    <div className="flex flex-col items-center gap-6">
      {/* Game status */}
      <div className="text-center mb-2 text-lg font-medium">
        {getStatusMessage()}
      </div>

      {/* Game board */}
      <div className="grid grid-cols-3 gap-2 mx-auto">
        {board.map((cell, index) => (
          <button
            key={index}
            className={getCellClass(index)}
            onClick={() => handleCellClick(index)}
            disabled={gameStatus !== "playing" || !!board[index]}
            aria-label={`Cell ${index + 1}`}
          >
            {cell}
          </button>
        ))}
      </div>

      {/* Reset button */}
      <Card className="mt-4 w-full max-w-[310px]">
        <CardContent className="pt-4">
          <Button 
            onClick={resetGame} 
            className="w-full" 
            variant={gameStatus !== "playing" ? "default" : "outline"}
          >
            {gameStatus !== "playing" ? "New Game" : "Reset Game"}
          </Button>
        </CardContent>
      </Card>
    </div>
  );
}
