"use client";

import React, { useState } from "react";

type Player = "X" | "O";
type Cell = Player | null;
const winningCombos: number[][] = [
  [0, 1, 2],
  [3, 4, 5],
  [6, 7, 8],
  [0, 3, 6],
  [1, 4, 7],
  [2, 5, 8],
  [0, 4, 8],
  [2, 4, 6],
];

function checkWinner(board: Cell[]): Player | "DRAW" | null {
  for (const [a, b, c] of winningCombos) {
    if (board[a] && board[a] === board[b] && board[a] === board[c]) {
      return board[a];
    }
  }
  if (board.every(cell => cell !== null)) {
    return "DRAW";
  }
  return null;
}

export default function GameBoard() {
  const [board, setBoard] = useState<Cell[]>(Array(9).fill(null));
  const [currentPlayer, setCurrentPlayer] = useState<Player>("X");
  const [winner, setWinner] = useState<Player | "DRAW" | null>(null);

  function handleClick(index: number) {
    if (board[index] || winner) return;
    const newBoard = [...board];
    newBoard[index] = currentPlayer;
    setBoard(newBoard);
    const result = checkWinner(newBoard);
    if (result) {
      setWinner(result);
    } else {
      setCurrentPlayer(currentPlayer === "X" ? "O" : "X");
    }
  }

  function resetGame() {
    setBoard(Array(9).fill(null));
    setCurrentPlayer("X");
    setWinner(null);
  }

  return (
    <div className="flex flex-col items-center">
      <div className="mb-4 text-lg font-medium">
        {winner
          ? winner === "DRAW"
            ? "It's a draw!"
            : `Winner: ${winner}`
          : `Next: ${currentPlayer}`}
      </div>
      <div className="w-full flex justify-center">
        <div className="grid grid-cols-3 gap-4 w-full max-w-xs sm:max-w-sm md:max-w-md lg:max-w-lg xl:max-w-xl bg-gray-100 p-4 rounded-lg shadow-lg">
          {board.map((cell, idx) => (
            <button
              key={idx}
              className="aspect-square bg-white border-2 border-gray-300 rounded-lg flex items-center justify-center text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-bold text-gray-800 hover:bg-gray-200 transition-colors"
              onClick={() => handleClick(idx)}
            >
              {cell}
            </button>
          ))}
        </div>
      </div>
      <button
        className="mt-4 px-4 py-2 sm:px-6 sm:py-3 bg-blue-600 text-white rounded-lg shadow-md hover:bg-blue-700 transition-colors"
        onClick={resetGame}
      >
        {winner ? "Play Again" : "Restart"}
      </button>
    </div>
  );
}
