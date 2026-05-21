import { Link } from "react-router-dom";

export default function StudyPage() {
  return (
    <main className="placeholder">
      <h1>Study Mode</h1>
      <p>Category selection for Study Mode will be implemented in Phase 2.</p>
      <Link to="/" className="placeholder__back">
        ← Back to home
      </Link>
    </main>
  );
}
