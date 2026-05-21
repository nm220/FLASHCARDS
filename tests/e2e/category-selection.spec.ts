import { test, expect, type Page } from "@playwright/test";

const CATEGORIES = ["animals", "food", "verbs"] as const;
type Mode = "study" | "quiz";

async function expectAllCategories(page: Page) {
  for (const category of CATEGORIES) {
    await expect(page.getByTestId(`category-${category}`)).toBeVisible();
  }
}

test.describe("Category selection — Study mode", () => {
  test.beforeEach(async ({ page }) => {
    await page.goto("/study");
  });

  test("lists all three categories", async ({ page }) => {
    await expect(page.getByText("Study Mode", { exact: true })).toBeVisible();
    await expect(
      page.getByRole("heading", { name: "Pick a category to study", level: 1 }),
    ).toBeVisible();
    await expectAllCategories(page);
  });

  for (const category of CATEGORIES) {
    test(`clicking "${category}" proceeds to /study/${category}`, async ({ page }) => {
      const link = page.getByTestId(`category-${category}`);
      await expect(link).toHaveAttribute("href", `/study/${category}`);
      await link.click();
      await expect(page).toHaveURL(new RegExp(`/study/${category}$`));
    });
  }

  test("back link returns to the home page", async ({ page }) => {
    await page.getByRole("link", { name: /back to home/i }).click();
    await expect(page).toHaveURL(/\/$/);
    await expect(
      page.getByRole("heading", { name: "Spanish Flashcards", level: 1 }),
    ).toBeVisible();
  });
});

test.describe("Category selection — Quiz mode", () => {
  test.beforeEach(async ({ page }) => {
    await page.goto("/quiz");
  });

  test("lists all three categories", async ({ page }) => {
    await expect(page.getByText("Quiz Mode", { exact: true })).toBeVisible();
    await expect(
      page.getByRole("heading", { name: "Pick a category to quiz", level: 1 }),
    ).toBeVisible();
    await expectAllCategories(page);
  });

  for (const category of CATEGORIES) {
    test(`clicking "${category}" proceeds to /quiz/${category}`, async ({ page }) => {
      const link = page.getByTestId(`category-${category}`);
      await expect(link).toHaveAttribute("href", `/quiz/${category}`);
      await link.click();
      await expect(page).toHaveURL(new RegExp(`/quiz/${category}$`));
    });
  }
});

test.describe("Category selection — mode isolation", () => {
  const modes: Mode[] = ["study", "quiz"];

  for (const mode of modes) {
    test(`${mode} cards link to /${mode}/<category> (not the other mode)`, async ({ page }) => {
      await page.goto(`/${mode}`);
      for (const category of CATEGORIES) {
        await expect(page.getByTestId(`category-${category}`)).toHaveAttribute(
          "href",
          `/${mode}/${category}`,
        );
      }
    });
  }
});
