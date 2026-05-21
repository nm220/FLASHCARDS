import { Route, Routes } from "react-router-dom";
import HomePage from "./pages/HomePage";
import CategorySelectionPage from "./pages/CategorySelectionPage";
import StudySessionPage from "./pages/StudySessionPage";
import QuizSessionPage from "./pages/QuizSessionPage";
import StatsPage from "./pages/StatsPage";
import "./App.css";

export default function App() {
  return (
    <Routes>
      <Route path="/" element={<HomePage />} />
      <Route path="/study" element={<CategorySelectionPage mode="study" />} />
      <Route path="/study/:category" element={<StudySessionPage />} />
      <Route path="/quiz" element={<CategorySelectionPage mode="quiz" />} />
      <Route path="/quiz/:category" element={<QuizSessionPage />} />
      <Route path="/stats" element={<StatsPage />} />
      <Route path="*" element={<HomePage />} />
    </Routes>
  );
}
