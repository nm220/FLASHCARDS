export type Category = "animals" | "food" | "verbs";

export type QuizData = {
  type: "multiple-choice";
  options: string[];
};

export type Flashcard = {
  id: string;
  category: Category;
  spanish: string;
  english: string;
  quiz: QuizData;
};

export const CATEGORIES: Category[] = ["animals", "food", "verbs"];

export const CATEGORY_LABELS: Record<Category, string> = {
  animals: "Animals",
  food: "Food",
  verbs: "Verbs",
};
