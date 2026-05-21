import { test, expect } from "@playwright/test";

test.describe("Home page", () => {
  test.beforeEach(async ({ page }) => {
    await page.goto("/");
  });

  test("renders title, subtitle, and the three navigation cards", async ({ page }) => {
    await expect(page.getByRole("heading", { name: "Spanish Flashcards", level: 1 })).toBeVisible();
    await expect(
      page.getByText(
        "Learn Spanish vocabulary one card at a time. Pick a mode below to get started.",
      ),
    ).toBeVisible();

    await expect(page.getByTestId("nav-study")).toBeVisible();
    await expect(page.getByTestId("nav-quiz")).toBeVisible();
    await expect(page.getByTestId("nav-stats")).toBeVisible();
  });

  test("Study Mode card links to /study", async ({ page }) => {
    const link = page.getByTestId("nav-study");
    await expect(link).toHaveAttribute("href", "/study");
    await expect(link).toContainText("Study Mode");
    await link.click();
    await expect(page).toHaveURL(/\/study$/);
  });

  test("Quiz Mode card links to /quiz", async ({ page }) => {
    const link = page.getByTestId("nav-quiz");
    await expect(link).toHaveAttribute("href", "/quiz");
    await expect(link).toContainText("Quiz Mode");
    await link.click();
    await expect(page).toHaveURL(/\/quiz$/);
  });

  test("Stats card links to /stats", async ({ page }) => {
    const link = page.getByTestId("nav-stats");
    await expect(link).toHaveAttribute("href", "/stats");
    await expect(link).toContainText("Stats Page");
    await link.click();
    await expect(page).toHaveURL(/\/stats$/);
  });
});
