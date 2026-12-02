import { useEffect, useState } from "react";
import { RotateCcw } from "lucide-react";

const symbols = ["✦", "◈", "●", "☾", "✿", "⬡"];

function shuffledCards(previousOrder: number[] = []) {
  const cards = [...symbols, ...symbols].map((symbol, index) => ({
    id: index,
    symbol,
  }));
  for (let index = cards.length - 1; index > 0; index -= 1) {
    const swap = Math.floor(Math.random() * (index + 1));
    [cards[index], cards[swap]] = [cards[swap], cards[index]];
  }
  if (cards.every((card, index) => card.id === previousOrder[index])) {
    [cards[0], cards[1]] = [cards[1], cards[0]];
  }
  return cards;
}

export function MemoryMatch() {
  const [cards, setCards] = useState(shuffledCards);
  const [flipped, setFlipped] = useState<number[]>([]);
  const [matched, setMatched] = useState<string[]>([]);
  const [moves, setMoves] = useState(0);

  useEffect(() => {
    if (flipped.length !== 2) return;
    const [first, second] = flipped.map((index) => cards[index].symbol);
    const timer = window.setTimeout(() => {
      if (first === second) {
        setMatched((current) => [...current, first]);
      }
      setFlipped([]);
    }, first === second ? 420 : 760);
    return () => window.clearTimeout(timer);
  }, [cards, flipped]);

  function flip(index: number) {
    if (flipped.length === 2 || flipped.includes(index) || matched.includes(cards[index].symbol)) return;
    const next = [...flipped, index];
    setFlipped(next);
    if (next.length === 2) setMoves((current) => current + 1);
  }

  function reset() {
    setCards(shuffledCards(cards.map((card) => card.id)));
    setFlipped([]);
    setMatched([]);
    setMoves(0);
  }

  const complete = matched.length === symbols.length;

  return (
    <div className="game-play-area">
      <div className="memory-score">
        <span>Moves <strong>{moves}</strong></span>
        <span>Pairs <strong>{matched.length}/{symbols.length}</strong></span>
      </div>
      <div className="memory-board" aria-label="Memory matching game">
        {cards.map((card, index) => {
          const revealed = flipped.includes(index) || matched.includes(card.symbol);
          return (
            <button
              aria-label={revealed ? `Card ${index + 1}: ${card.symbol}` : `Reveal card ${index + 1}`}
              aria-pressed={revealed}
              className={`memory-card ${revealed ? "revealed" : ""} ${matched.includes(card.symbol) ? "matched" : ""}`}
              key={card.id}
              onClick={() => flip(index)}
            >
              <span>{revealed ? card.symbol : "?"}</span>
            </button>
          );
        })}
      </div>
      <p className="game-status" aria-live="polite">
        {complete ? `Nice work — finished in ${moves} moves!` : "Find all six matching pairs."}
      </p>
      <button className="game-secondary-button" onClick={reset}><RotateCcw size={15} /> Shuffle and restart</button>
    </div>
  );
}
