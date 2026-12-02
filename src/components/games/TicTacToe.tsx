import { useEffect, useState } from "react";
import { RotateCcw } from "lucide-react";
import type { GameId } from "./types";

type Mark = "X" | "O" | null;
type Board = Mark[];
type Mode = "ai" | "local";
type Difficulty = "easy" | "hard" | "extreme";

const winningLines = [
  [0, 1, 2], [3, 4, 5], [6, 7, 8],
  [0, 3, 6], [1, 4, 7], [2, 5, 8],
  [0, 4, 8], [2, 4, 6],
];

function outcome(board: Board): Mark | "draw" {
  for (const [a, b, c] of winningLines) {
    if (board[a] && board[a] === board[b] && board[a] === board[c]) {
      return board[a];
    }
  }
  return board.every(Boolean) ? "draw" : null;
}

function immediateMove(board: Board, mark: Exclude<Mark, null>) {
  for (const index of board.keys()) {
    if (board[index]) continue;
    const next = [...board];
    next[index] = mark;
    if (outcome(next) === mark) return index;
  }
  return -1;
}

function minimax(board: Board, maximizing: boolean, depth: number): number {
  const result = outcome(board);
  if (result === "O") return 10 - depth;
  if (result === "X") return depth - 10;
  if (result === "draw") return 0;

  let best = maximizing ? -Infinity : Infinity;
  for (const index of board.keys()) {
    if (board[index]) continue;
    board[index] = maximizing ? "O" : "X";
    const score = minimax(board, !maximizing, depth + 1);
    board[index] = null;
    best = maximizing ? Math.max(best, score) : Math.min(best, score);
  }
  return best;
}

function chooseMove(board: Board, difficulty: Difficulty) {
  const available = board.flatMap((cell, index) => cell ? [] : [index]);
  if (difficulty === "easy") {
    return available[Math.floor(Math.random() * available.length)];
  }

  const winning = immediateMove(board, "O");
  if (winning !== -1) return winning;
  const blocking = immediateMove(board, "X");
  if (blocking !== -1) return blocking;

  if (difficulty === "hard") {
    const strategicMoves = [4, 0, 2, 6, 8].filter((index) => available.includes(index));
    const choices = strategicMoves.length ? strategicMoves : available;
    return choices[Math.floor(Math.random() * choices.length)];
  }

  let bestScore = -Infinity;
  let bestMoves: number[] = [];
  for (const index of available) {
    board[index] = "O";
    const score = minimax(board, false, 0);
    board[index] = null;
    if (score > bestScore) {
      bestScore = score;
      bestMoves = [index];
    } else if (score === bestScore) {
      bestMoves.push(index);
    }
  }
  return bestMoves[Math.floor(Math.random() * bestMoves.length)];
}

export function TicTacToe() {
  const [board, setBoard] = useState<Board>(Array(9).fill(null));
  const [mode, setMode] = useState<Mode>("ai");
  const [difficulty, setDifficulty] = useState<Difficulty>("hard");
  const [turn, setTurn] = useState<Exclude<Mark, null>>("X");
  const result = outcome(board);

  useEffect(() => {
    if (mode !== "ai" || turn !== "O" || result) return;
    const timer = window.setTimeout(() => {
      const move = chooseMove(board, difficulty);
      if (move === undefined) return;
      setBoard((current) => {
        const next = [...current];
        if (!next[move]) next[move] = "O";
        return next;
      });
      setTurn("X");
    }, 350);
    return () => window.clearTimeout(timer);
  }, [board, difficulty, mode, result, turn]);

  function reset() {
    setBoard(Array(9).fill(null));
    setTurn("X");
  }

  function setGameMode(next: Mode) {
    setMode(next);
    reset();
  }

  function play(index: number) {
    if (board[index] || result || (mode === "ai" && turn !== "X")) return;
    setBoard((current) => {
      const next = [...current];
      next[index] = turn;
      return next;
    });
    setTurn((current) => current === "X" ? "O" : "X");
  }

  const status = result === "draw"
    ? "It’s a draw — play again?"
    : result
      ? mode === "ai" && result === "O" ? "The computer wins this round." : `Player ${result} wins!`
      : mode === "ai"
        ? turn === "X" ? "Your turn — you are X." : "Computer is thinking…"
        : `Player ${turn}’s turn`;

  return (
    <div className="game-play-area">
      <div className="game-mode-switch" aria-label="Game mode">
        <button className={mode === "ai" ? "selected" : ""} onClick={() => setGameMode("ai")}>Play vs AI</button>
        <button className={mode === "local" ? "selected" : ""} onClick={() => setGameMode("local")}>2 players</button>
      </div>
      {mode === "ai" && (
        <div className="difficulty-switch" aria-label="AI difficulty">
          {(["easy", "hard", "extreme"] as const).map((level) => (
            <button
              className={difficulty === level ? "selected" : ""}
              key={level}
              onClick={() => { setDifficulty(level); reset(); }}
            >
              {level}
            </button>
          ))}
        </div>
      )}
      <p className="game-status" aria-live="polite">{status}</p>
      <div className="tic-board" role="group" aria-label="Tic-tac-toe board">
        {board.map((mark, index) => (
          <button
            aria-label={`Cell ${index + 1}${mark ? `, ${mark}` : ", empty"}`}
            className={`tic-cell ${mark ? `tic-${mark.toLowerCase()}` : ""}`}
            disabled={Boolean(mark) || Boolean(result) || (mode === "ai" && turn === "O")}
            key={index}
            onClick={() => play(index)}
          >
            {mark}
          </button>
        ))}
      </div>
      <button className="game-secondary-button" onClick={reset}><RotateCcw size={15} /> New round</button>
    </div>
  );
}

export const ticTacToeId: GameId = "tic-tac-toe";
