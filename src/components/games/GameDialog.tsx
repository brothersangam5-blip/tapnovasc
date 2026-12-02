import { useEffect, useRef } from "react";
import { AnimatePresence, motion } from "motion/react";
import { X } from "lucide-react";
import { MemoryMatch } from "./MemoryMatch";
import { QuickMath } from "./QuickMath";
import { RockPaperScissors } from "./RockPaperScissors";
import { TicTacToe } from "./TicTacToe";
import type { GameId } from "./types";

const gameTitles: Record<GameId, string> = {
  "tic-tac-toe": "Tic-Tac-Toe",
  "memory-match": "Memory Match",
  "rock-paper-scissors": "Rock Paper Scissors",
  "quick-math": "Quick Math",
};

function GameContent({ game }: { game: GameId }) {
  switch (game) {
    case "tic-tac-toe":
      return <TicTacToe />;
    case "memory-match":
      return <MemoryMatch />;
    case "rock-paper-scissors":
      return <RockPaperScissors />;
    case "quick-math":
      return <QuickMath />;
  }
}

export function GameDialog({
  game,
  onClose,
}: {
  game: GameId | null;
  onClose: () => void;
}) {
  const closeButton = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    if (!game) return;
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    closeButton.current?.focus();
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") onClose();
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, [game, onClose]);

  return (
    <AnimatePresence>
      {game && (
        <motion.div
          animate={{ opacity: 1 }}
          className="game-dialog-backdrop"
          exit={{ opacity: 0 }}
          initial={{ opacity: 0 }}
          onMouseDown={(event) => {
            if (event.target === event.currentTarget) onClose();
          }}
        >
          <motion.section
            animate={{ opacity: 1, y: 0, scale: 1 }}
            aria-labelledby="game-dialog-title"
            aria-modal="true"
            className="game-dialog"
            exit={{ opacity: 0, y: 18, scale: 0.98 }}
            initial={{ opacity: 0, y: 18, scale: 0.98 }}
            role="dialog"
            transition={{ duration: 0.22, ease: "easeOut" }}
          >
            <header className="game-dialog-header">
              <div>
                <p className="section-kicker">SANGAM GAME ZONE</p>
                <h2 id="game-dialog-title">{gameTitles[game]}</h2>
              </div>
              <button
                aria-label="Close game"
                className="game-close-button"
                onClick={onClose}
                ref={closeButton}
                type="button"
              >
                <X size={19} />
              </button>
            </header>
            <GameContent game={game} />
          </motion.section>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
