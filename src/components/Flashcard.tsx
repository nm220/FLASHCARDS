import { useEffect, useState } from "react";
import type { Flashcard as FlashcardData } from "../data/types";
import "./Flashcard.css";

export type FlashcardProps = {
  card: FlashcardData;
};

export default function Flashcard({ card }: FlashcardProps) {
  const [flipped, setFlipped] = useState(false);

  useEffect(() => {
    setFlipped(false);
  }, [card.id]);

  const toggleFlip = () => setFlipped((value) => !value);

  const handleKeyDown = (event: React.KeyboardEvent<HTMLButtonElement>) => {
    if (event.key === " " || event.key === "Enter") {
      event.preventDefault();
      toggleFlip();
    }
  };

  return (
    <button
      type="button"
      className={`flashcard${flipped ? " flashcard--flipped" : ""}`}
      onClick={toggleFlip}
      onKeyDown={handleKeyDown}
      aria-pressed={flipped}
      aria-label={
        flipped
          ? `Showing English translation. Click to show Spanish.`
          : `Showing Spanish word. Click to reveal English translation.`
      }
      data-testid="flashcard"
    >
      <div className="flashcard__inner">
        <div className="flashcard__face flashcard__face--front" aria-hidden={flipped}>
          <span className="flashcard__hint">Spanish</span>
          <span className="flashcard__word" data-testid="flashcard-spanish">
            {card.spanish}
          </span>
          <span className="flashcard__cta">Click to flip</span>
        </div>
        <div className="flashcard__face flashcard__face--back" aria-hidden={!flipped}>
          <span className="flashcard__hint">English</span>
          <span className="flashcard__word" data-testid="flashcard-english">
            {card.english}
          </span>
          <span className="flashcard__cta">Click to flip back</span>
        </div>
      </div>
    </button>
  );
}
