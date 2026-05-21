import { Route, Routes } from "react-router-dom";
import HomePage from "./pages/HomePage";
import StudyPage from "./pages/StudyPage";
import QuizPage from "./pages/QuizPage";
import StatsPage from "./pages/StatsPage";
import "./App.css";

export default function App() {
  return (
    <Routes>
      <Route path="/" element={<HomePage />} />
      <Route path="/study" element={<StudyPage />} />
      <Route path="/quiz" element={<QuizPage />} />
      <Route path="/stats" element={<StatsPage />} />
      <Route path="*" element={<HomePage />} />
    </Routes>
  );
}
