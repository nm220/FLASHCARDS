import { Link, Navigate, useParams } from "react-router-dom";
import Flashcard from "../components/Flashcard";
import { getFlashcardsByCategory } from "../data/flashcards";
import { CATEGORIES, CATEGORY_LABELS, type Category } from "../data/types";
import "./StudySessionPage.css";

function isCategory(value: string | undefined): value is Category {
  return !!value && (CATEGORIES as string[]).includes(value);
}

export default function StudySessionPage() {
  const { category } = useParams<{ category: string }>();

  if (!isCategory(category)) {
    return <Navigate to="/study" replace />;
  }

  const cards = getFlashcardsByCategory(category);
  const firstCard = cards[0];

  return (
    <main className="study-session">
      <header className="study-session__header">
        <Link to="/study" className="study-session__back" aria-label="Back to categories">
          ← Categories
        </Link>
        <p className="study-session__eyebrow">Study · {CATEGORY_LABELS[category]}</p>
        <h1 className="study-session__title">Tap the card to flip</h1>
        <p className="study-session__subtitle">
          The Spanish word is on the front. Click to reveal the English translation.
        </p>
      </header>

      <div className="study-session__stage">
        {firstCard ? (
          <Flashcard card={firstCard} />
        ) : (
          <p className="study-session__empty">No cards available for this category yet.</p>
        )}
      </div>

      <p className="study-session__hint">
        Right/Wrong tracking and card-by-card navigation are coming next.
      </p>
    </main>
  );
}
