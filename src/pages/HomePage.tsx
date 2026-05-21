import { Link } from "react-router-dom";
import "./HomePage.css";

type NavItem = {
  to: string;
  label: string;
  description: string;
  icon: string;
  testId: string;
};

const NAV_ITEMS: NavItem[] = [
  {
    to: "/study",
    label: "Study Mode",
    description: "Flip flashcards and learn at your own pace.",
    icon: "📚",
    testId: "nav-study",
  },
  {
    to: "/quiz",
    label: "Quiz Mode",
    description: "Test your knowledge with multiple choice and fill-in-the-blank.",
    icon: "📝",
    testId: "nav-quiz",
  },
  {
    to: "/stats",
    label: "Stats Page",
    description: "Track your progress and accuracy by category.",
    icon: "📊",
    testId: "nav-stats",
  },
];

export default function HomePage() {
  return (
    <main className="home">
      <header className="home__header">
        <p className="home__eyebrow">¡Hola!</p>
        <h1 className="home__title">Spanish Flashcards</h1>
        <p className="home__subtitle">
          Learn Spanish vocabulary one card at a time. Pick a mode below to get started.
        </p>
      </header>

      <nav aria-label="Primary" className="home__nav">
        {NAV_ITEMS.map((item) => (
          <Link
            key={item.to}
            to={item.to}
            data-testid={item.testId}
            className="home__card"
          >
            <span className="home__card-icon" aria-hidden="true">
              {item.icon}
            </span>
            <span className="home__card-label">{item.label}</span>
            <span className="home__card-description">{item.description}</span>
          </Link>
        ))}
      </nav>

      <footer className="home__footer">
        <p>Built with Vite + React + TypeScript</p>
      </footer>
    </main>
  );
}
