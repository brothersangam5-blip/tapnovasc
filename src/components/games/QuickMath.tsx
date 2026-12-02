import { useEffect, useRef, useState, type FormEvent } from "react";
import { RotateCcw } from "lucide-react";

type Question = { prompt: string; answer: number };

const questionBank: Question[] = (() => {
  const questions: Question[] = [];
  for (let left = 3; left <= 20; left += 1) {
    for (let right = 2; right <= 19; right += 1) {
      questions.push({ prompt: `${left} + ${right}`, answer: left + right });
      const larger = Math.max(left, right);
      const smaller = Math.min(left, right);
      const prompt = `${larger} − ${smaller}`;
      if (!questions.some((question) => question.prompt === prompt)) {
        questions.push({ prompt, answer: larger - smaller });
      }
    }
  }
  return questions;
})();

function makeQuestion(recentQuestions: Set<string>): Question {
  const available = questionBank.filter((question) => !recentQuestions.has(question.prompt));
  const pool = available.length ? available : questionBank;
  const question = pool[Math.floor(Math.random() * pool.length)];
  recentQuestions.add(question.prompt);
  return question;
}

export function QuickMath() {
  const recentQuestions = useRef(new Set<string>());
  const [question, setQuestion] = useState(() => makeQuestion(recentQuestions.current));
  const [answer, setAnswer] = useState("");
  const [score, setScore] = useState(0);
  const [seconds, setSeconds] = useState(30);
  const [playing, setPlaying] = useState(false);
  const [message, setMessage] = useState("Start a 30-second round.");
  const inputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    if (!playing) return;
    const timer = window.setInterval(() => {
      setSeconds((current) => {
        if (current <= 1) {
          window.clearInterval(timer);
          setPlaying(false);
          setMessage("Time’s up! Play again and beat your score.");
          return 0;
        }
        return current - 1;
      });
    }, 1000);
    return () => window.clearInterval(timer);
  }, [playing]);

  function start() {
    recentQuestions.current.clear();
    setQuestion(makeQuestion(recentQuestions.current));
    setAnswer("");
    setScore(0);
    setSeconds(30);
    setMessage("Type the answer and press Enter.");
    setPlaying(true);
    window.setTimeout(() => inputRef.current?.focus(), 0);
  }

  function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (!playing || !answer.trim()) return;
    if (Number(answer) === question.answer) {
      setScore((current) => current + 1);
      setMessage("Correct — keep going!");
    } else {
      setMessage("Not quite. Try the next one!");
    }
    setQuestion(makeQuestion(recentQuestions.current));
    setAnswer("");
  }

  return (
    <div className="game-play-area quick-math-area">
      <div className="math-stats">
        <span>Score <strong>{score}</strong></span>
        <span>Time <strong className={seconds <= 7 && playing ? "time-low" : ""}>{seconds}s</strong></span>
      </div>
      <div className="math-question">{playing ? question.prompt : "Ready?"}</div>
      <p className="game-status" aria-live="polite">{message}</p>
      {playing ? (
        <form className="math-form" onSubmit={submit}>
          <input
            aria-label="Your answer"
            autoComplete="off"
            inputMode="numeric"
            onChange={(event) => setAnswer(event.target.value)}
            placeholder="Your answer"
            ref={inputRef}
            type="number"
            value={answer}
          />
          <button className="game-primary-button" type="submit">Answer</button>
        </form>
      ) : (
        <button className="game-primary-button math-start" onClick={start}>
          {seconds === 0 ? <><RotateCcw size={15} /> Play again</> : "Start round"}
        </button>
      )}
    </div>
  );
}
