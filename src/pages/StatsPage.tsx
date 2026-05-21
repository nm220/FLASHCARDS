import { Link } from "react-router-dom";

export default function StatsPage() {
  return (
    <main className="placeholder">
      <h1>Statistics</h1>
      <p>Your study and quiz statistics will appear here in Phase 5.</p>
      <Link to="/" className="placeholder__back">
        ← Back to home
      </Link>
    </main>
  );
}
