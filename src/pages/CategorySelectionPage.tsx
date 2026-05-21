import { Link } from "react-router-dom";
import { CATEGORIES, CATEGORY_LABELS, type Category } from "../data/types";
import { getFlashcardsByCategory } from "../data/flashcards";
import "./CategorySelectionPage.css";

type Mode = "study" | "quiz";

type CategorySelectionPageProps = {
  mode: Mode;
};

const MODE_COPY: Record<Mode, { title: string; subtitle: string; eyebrow: string }> = {
  study: {
    eyebrow: "Study Mode",
    title: "Pick a category to study",
    subtitle: "Flip through flashcards at your own pace.",
  },
  quiz: {
    eyebrow: "Quiz Mode",
    title: "Pick a category to quiz",
    subtitle: "Test how well you know the vocabulary.",
  },
};

const CATEGORY_ICON: Record<Category, string> = {
  animals: "🐾",
  food: "🍎",
  verbs: "🏃",
};

export default function CategorySelectionPage({ mode }: CategorySelectionPageProps) {
  const copy = MODE_COPY[mode];

  return (
    <main className="category-page">
      <header className="category-page__header">
        <Link to="/" className="category-page__back" aria-label="Back to home">
          ← Home
        </Link>
        <p className="category-page__eyebrow">{copy.eyebrow}</p>
        <h1 className="category-page__title">{copy.title}</h1>
        <p className="category-page__subtitle">{copy.subtitle}</p>
      </header>

      <ul className="category-page__list" aria-label="Categories">
        {CATEGORIES.map((category) => {
          const count = getFlashcardsByCategory(category).length;
          return (
            <li key={category}>
              <Link
                to={`/${mode}/${category}`}
                data-testid={`category-${category}`}
                className="category-page__card"
              >
                <span className="category-page__icon" aria-hidden="true">
                  {CATEGORY_ICON[category]}
                </span>
                <span className="category-page__label">{CATEGORY_LABELS[category]}</span>
                <span className="category-page__count">
                  {count} {count === 1 ? "card" : "cards"}
                </span>
              </Link>
            </li>
          );
        })}
      </ul>
    </main>
  );
}
