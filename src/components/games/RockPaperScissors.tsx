import { useRef, useState } from "react";
import { RotateCcw } from "lucide-react";

const choices = [
  { name: "Rock", symbol: "✊" },
  { name: "Paper", symbol: "✋" },
  { name: "Scissors", symbol: "✌" },
];

type Round = { player: string; computer: string; outcome: "win" | "lose" | "draw" };

function decide(player: string, computer: string): Round["outcome"] {
  if (player === computer) return "draw";
  const winsAgainst: Record<string, string> = { Rock: "Scissors", Paper: "Rock", Scissors: "Paper" };
  return winsAgainst[player] === computer ? "win" : "lose";
}

export function RockPaperScissors() {
  const [round, setRound] = useState<Round | null>(null);
  const [score, setScore] = useState({ player: 0, computer: 0, draws: 0 });
  const previousComputerMove = useRef<string | null>(null);

  function play(player: string) {
    const availableChoices = choices.filter((choice) => choice.name !== previousComputerMove.current);
    const computer = availableChoices[Math.floor(Math.random() * availableChoices.length)].name;
    previousComputerMove.current = computer;
    const outcome = decide(player, computer);
    setRound({ player, computer, outcome });
    setScore((current) => ({
      player: current.player + Number(outcome === "win"),
      computer: current.computer + Number(outcome === "lose"),
      draws: current.draws + Number(outcome === "draw"),
    }));
  }

  function reset() {
    setRound(null);
    setScore({ player: 0, computer: 0, draws: 0 });
    previousComputerMove.current = null;
  }

  const resultText = !round
    ? "Pick your move to start."
    : round.outcome === "draw"
      ? "It’s a draw."
      : round.outcome === "win"
        ? "You win this round!"
        : "Computer wins this round.";

  return (
    <div className="game-play-area">
      <div className="rps-score">
        <span>You <strong>{score.player}</strong></span>
        <span>Draws <strong>{score.draws}</strong></span>
        <span>CPU <strong>{score.computer}</strong></span>
      </div>
      <div className="rps-arena">
        <div className="rps-player">
          <span className="rps-symbol">{round ? choices.find((choice) => choice.name === round.player)?.symbol : "?"}</span>
          <small>YOU</small>
        </div>
        <span className="rps-versus">VS</span>
        <div className="rps-player">
          <span className="rps-symbol">{round ? choices.find((choice) => choice.name === round.computer)?.symbol : "?"}</span>
          <small>CPU</small>
        </div>
      </div>
      <p className="game-status" aria-live="polite">{resultText}</p>
      <div className="rps-choices">
        {choices.map((choice) => (
          <button key={choice.name} onClick={() => play(choice.name)}>
            <span>{choice.symbol}</span>{choice.name}
          </button>
        ))}
      </div>
      <button className="game-secondary-button" onClick={reset}><RotateCcw size={15} /> Reset score</button>
    </div>
  );
}
