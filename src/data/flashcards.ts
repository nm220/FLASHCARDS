import type { Flashcard, Category } from "./types";

export const flashcards: Flashcard[] = [
  {
    id: "animals-1",
    category: "animals",
    spanish: "el gato",
    english: "the cat",
    quiz: {
      type: "multiple-choice",
      options: ["the dog", "the house", "the cat", "the bird"],
    },
  },
  {
    id: "animals-2",
    category: "animals",
    spanish: "el perro",
    english: "the dog",
    quiz: {
      type: "multiple-choice",
      options: ["the cat", "the dog", "the fish", "the horse"],
    },
  },
  {
    id: "animals-3",
    category: "animals",
    spanish: "el caballo",
    english: "the horse",
    quiz: {
      type: "multiple-choice",
      options: ["the cow", "the donkey", "the rabbit", "the horse"],
    },
  },
  {
    id: "animals-4",
    category: "animals",
    spanish: "el pájaro",
    english: "the bird",
    quiz: {
      type: "multiple-choice",
      options: ["the bird", "the fish", "the lion", "the bear"],
    },
  },
  {
    id: "animals-5",
    category: "animals",
    spanish: "la vaca",
    english: "the cow",
    quiz: {
      type: "multiple-choice",
      options: ["the cow", "the sheep", "the pig", "the goat"],
    },
  },

  {
    id: "food-1",
    category: "food",
    spanish: "el pan",
    english: "the bread",
    quiz: {
      type: "multiple-choice",
      options: ["the cheese", "the bread", "the rice", "the butter"],
    },
  },
  {
    id: "food-2",
    category: "food",
    spanish: "la manzana",
    english: "the apple",
    quiz: {
      type: "multiple-choice",
      options: ["the orange", "the banana", "the apple", "the grape"],
    },
  },
  {
    id: "food-3",
    category: "food",
    spanish: "el queso",
    english: "the cheese",
    quiz: {
      type: "multiple-choice",
      options: ["the milk", "the cheese", "the egg", "the butter"],
    },
  },
  {
    id: "food-4",
    category: "food",
    spanish: "el agua",
    english: "the water",
    quiz: {
      type: "multiple-choice",
      options: ["the juice", "the wine", "the water", "the coffee"],
    },
  },
  {
    id: "food-5",
    category: "food",
    spanish: "el arroz",
    english: "the rice",
    quiz: {
      type: "multiple-choice",
      options: ["the pasta", "the rice", "the beans", "the corn"],
    },
  },

  {
    id: "verbs-1",
    category: "verbs",
    spanish: "comer",
    english: "to eat",
    quiz: {
      type: "multiple-choice",
      options: ["to drink", "to sleep", "to eat", "to run"],
    },
  },
  {
    id: "verbs-2",
    category: "verbs",
    spanish: "beber",
    english: "to drink",
    quiz: {
      type: "multiple-choice",
      options: ["to drink", "to eat", "to walk", "to read"],
    },
  },
  {
    id: "verbs-3",
    category: "verbs",
    spanish: "correr",
    english: "to run",
    quiz: {
      type: "multiple-choice",
      options: ["to swim", "to jump", "to run", "to fly"],
    },
  },
  {
    id: "verbs-4",
    category: "verbs",
    spanish: "hablar",
    english: "to speak",
    quiz: {
      type: "multiple-choice",
      options: ["to listen", "to speak", "to write", "to read"],
    },
  },
  {
    id: "verbs-5",
    category: "verbs",
    spanish: "dormir",
    english: "to sleep",
    quiz: {
      type: "multiple-choice",
      options: ["to wake", "to dream", "to sleep", "to rest"],
    },
  },
];

export function getFlashcardsByCategory(category: Category): Flashcard[] {
  return flashcards.filter((card) => card.category === category);
}
