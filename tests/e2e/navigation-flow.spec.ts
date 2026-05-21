import { test, expect } from "@playwright/test";

test("end-to-end happy path: home → study → category → flashcard flip", async ({ page }) => {
  await page.goto("/");

  await page.getByTestId("nav-study").click();
  await expect(page).toHaveURL(/\/study$/);

  await page.getByTestId("category-animals").click();
  await expect(page).toHaveURL(/\/study\/animals$/);

  const flashcard = page.getByTestId("flashcard");
  await expect(flashcard).toBeVisible();
  await expect(flashcard).toHaveAttribute("aria-pressed", "false");
  await expect(page.getByTestId("flashcard-spanish")).toHaveText("el gato");

  await flashcard.click();
  await expect(flashcard).toHaveAttribute("aria-pressed", "true");
  await expect(page.getByTestId("flashcard-english")).toHaveText("the cat");
});
