import { Link, Navigate, useParams } from "react-router-dom";
import { CATEGORIES, CATEGORY_LABELS, type Category } from "../data/types";

function isCategory(value: string | undefined): value is Category {
  return !!value && (CATEGORIES as string[]).includes(value);
}

export default function QuizSessionPage() {
  const { category } = useParams<{ category: string }>();

  if (!isCategory(category)) {
    return <Navigate to="/quiz" replace />;
  }

  return (
    <main className="placeholder">
      <h1>Quiz · {CATEGORY_LABELS[category]}</h1>
      <p>The quiz UI will be implemented in Phase 4.</p>
      <Link to="/quiz" className="placeholder__back">
        ← Back to categories
      </Link>
    </main>
  );
}
