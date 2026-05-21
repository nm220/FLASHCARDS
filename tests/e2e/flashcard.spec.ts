import { test, expect } from "@playwright/test";

const FIRST_CARDS: Record<string, { spanish: string; english: string }> = {
  animals: { spanish: "el gato", english: "the cat" },
  food: { spanish: "el pan", english: "the bread" },
  verbs: { spanish: "comer", english: "to eat" },
};

test.describe("Flashcard component", () => {
  for (const [category, expected] of Object.entries(FIRST_CARDS)) {
    test.describe(`/study/${category}`, () => {
      test.beforeEach(async ({ page }) => {
        await page.goto(`/study/${category}`);
      });

      test("shows the Spanish word by default", async ({ page }) => {
        const flashcard = page.getByTestId("flashcard");
        await expect(flashcard).toBeVisible();
        await expect(flashcard).toHaveAttribute("aria-pressed", "false");
        await expect(flashcard).toHaveAttribute("aria-label", /Showing Spanish word/i);
        await expect(page.getByTestId("flashcard-spanish")).toHaveText(expected.spanish);
        await expect(page.getByTestId("flashcard-english")).toHaveText(expected.english);
      });

      test("clicking the card flips it to show the English translation", async ({ page }) => {
        const flashcard = page.getByTestId("flashcard");
        await expect(flashcard).toHaveAttribute("aria-pressed", "false");

        await flashcard.click();

        await expect(flashcard).toHaveAttribute("aria-pressed", "true");
        await expect(flashcard).toHaveAttribute("aria-label", /Showing English translation/i);
        await expect(flashcard).toHaveClass(/flashcard--flipped/);
      });

      test("clicking again flips it back to the Spanish side", async ({ page }) => {
        const flashcard = page.getByTestId("flashcard");
        await flashcard.click();
        await expect(flashcard).toHaveAttribute("aria-pressed", "true");

        await flashcard.click();
        await expect(flashcard).toHaveAttribute("aria-pressed", "false");
        await expect(flashcard).not.toHaveClass(/flashcard--flipped/);
      });

      test("supports keyboard activation (Enter and Space)", async ({ page }) => {
        const flashcard = page.getByTestId("flashcard");
        await flashcard.focus();
        await expect(flashcard).toHaveAttribute("aria-pressed", "false");

        await page.keyboard.press("Enter");
        await expect(flashcard).toHaveAttribute("aria-pressed", "true");

        await page.keyboard.press("Space");
        await expect(flashcard).toHaveAttribute("aria-pressed", "false");
      });
    });
  }

  test("redirects to /study when the category is unknown", async ({ page }) => {
    await page.goto("/study/bogus");
    await expect(page).toHaveURL(/\/study$/);
    await expect(
      page.getByRole("heading", { name: "Pick a category to study", level: 1 }),
    ).toBeVisible();
  });
});
