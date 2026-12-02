import { useState } from "react";
import { Brain, Gamepad2, Sparkles, Timer } from "lucide-react";
import { motion, useReducedMotion } from "motion/react";
import { GameDialog } from "./GameDialog";
import "./games.css";
import type { GameId } from "./types";

const games: {
  id: GameId;
  number: string;
  title: string;
  detail: string;
  icon: typeof Gamepad2;
  artwork: string;
  tag: string;
}[] = [
  {
    id: "tic-tac-toe",
    number: "01",
    title: "Tic-Tac-Toe",
    detail: "Challenge the AI or pass the phone and play a friend.",
    icon: Gamepad2,
    artwork: "tic",
    tag: "AI · 2 PLAYERS",
  },
  {
    id: "memory-match",
    number: "02",
    title: "Memory Match",
    detail: "Flip the cards, find every pair, and beat your move count.",
    icon: Brain,
    artwork: "memory",
    tag: "PUZZLE",
  },
  {
    id: "rock-paper-scissors",
    number: "03",
    title: "Rock Paper Scissors",
    detail: "Pick your move and see if you can outsmart the computer.",
    icon: Sparkles,
    artwork: "rps",
    tag: "QUICK PLAY",
  },
  {
    id: "quick-math",
    number: "04",
    title: "Quick Math",
    detail: "Solve as many little number puzzles as you can in 30 seconds.",
    icon: Timer,
    artwork: "math",
    tag: "30 SECOND CHALLENGE",
  },
];

export function GamesSection() {
  const [activeGame, setActiveGame] = useState<GameId | null>(null);
  const reducedMotion = useReducedMotion();

  return (
    <section className="games-section section-pad" id="games">
      <div className="section-container">
        <div className="section-heading-row games-heading">
          <div>
            <p className="section-kicker">01 / THE SANGAM ARCADE</p>
            <h2 className="section-title">Enjoy some games<br />in Sangam World.</h2>
          </div>
          <p className="section-aside">
            Pick a game and play right here. No downloads, accounts, or leaving
            the page — just tap a card and have fun.
          </p>
        </div>
        <div className="games-grid">
          {games.map((game, index) => {
            const Icon = game.icon;
            return (
              <motion.button
                animate={{ opacity: 1, y: 0 }}
                className={`arcade-card arcade-card-${game.artwork}`}
                initial={reducedMotion ? false : { opacity: 0, y: 20 }}
                key={game.id}
                onClick={() => setActiveGame(game.id)}
                transition={{ duration: 0.45, delay: reducedMotion ? 0 : index * 0.08 }}
                type="button"
                whileHover={reducedMotion ? undefined : { y: -5 }}
                whileTap={{ scale: 0.99 }}
              >
                <span className="arcade-art" aria-hidden="true">
                  <span className="arcade-art-glow" />
                  {game.artwork === "tic" && (
                    <span className="arcade-tic-art"><i>X</i><i>O</i><i>X</i><i>O</i><i>X</i><i>O</i><i>X</i><i>O</i><i>X</i></span>
                  )}
                  {game.artwork === "memory" && (
                    <span className="arcade-memory-art"><i>✦</i><i>?</i><i>◈</i><i>?</i><i>☾</i><i>✦</i></span>
                  )}
                  {game.artwork === "rps" && (
                    <span className="arcade-rps-art"><i>✊</i><b>VS</b><i>✌</i></span>
                  )}
                  {game.artwork === "math" && (
                    <span className="arcade-math-art"><i>24</i><b>+</b><i>18</i><em>= ?</em></span>
                  )}
                  <span className="arcade-icon"><Icon size={16} /></span>
                </span>
                <span className="arcade-card-info">
                  <span className="arcade-card-top">
                    <span className="mono-label">{game.number} / {game.tag}</span>
                    <span className="arcade-launch"><Icon size={15} /></span>
                  </span>
                  <span className="arcade-card-title">{game.title}</span>
                  <span className="arcade-card-description">{game.detail}</span>
                  <span className="arcade-play">Play now <span aria-hidden="true">→</span></span>
                </span>
              </motion.button>
            );
          })}
        </div>
      </div>
      <GameDialog game={activeGame} onClose={() => setActiveGame(null)} />
    </section>
  );
}
