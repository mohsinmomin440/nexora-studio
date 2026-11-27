import { test, expect } from "@playwright/test";

test.describe("Homepage", () => {
  test("loads successfully", async ({ page }) => {
    await page.goto("/");
    await expect(page).toHaveTitle(/NEXORA/);
  });

  test("shows hero section", async ({ page }) => {
    await page.goto("/");
    await expect(page.locator("h1")).toBeVisible();
  });

  test("navigation works", async ({ page }) => {
    await page.goto("/", { waitUntil: "networkidle" });
    const bottomNav = page.locator('nav[aria-label="Primary navigation"]');
    await expect(bottomNav).toBeVisible();
    await bottomNav.locator('a[href="/tools"]').click();
    await expect(page).toHaveURL(/.*tools/, { timeout: 15_000 });
  });

  test("BMI calculator computes metric and imperial BMI", async ({ page }) => {
    await page.goto("/tools/bmi-calculator");
    await expect(page.locator("h1")).toContainText("BMI Calculator");
    await expect(page.getByText("Normal Weight")).toBeVisible();

    await page.getByRole("tab", { name: /Imperial/i }).click();
    await page.fill("#bmi-weight-lbs", "220");
    await page.fill("#bmi-height-ft", "5");
    await page.fill("#bmi-height-in", "10");
    await expect(page.getByText("Obesity Class I")).toBeVisible();
  });
});

test.describe("Auth Pages", () => {
  test("login page loads", async ({ page }) => {
    await page.goto("/login");
    await expect(page.locator("h1")).toContainText("Sign in");
  });

  test("register page loads", async ({ page }) => {
    await page.goto("/register");
    await expect(page.locator("h1")).toContainText("Join NEXORA");
  });
});