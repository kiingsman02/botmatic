import { expect, test } from "@playwright/test";

test.describe("Botmatic foundation browser journeys", () => {
  test("renders the production landing page", async ({ page }) => {
    const response = await page.goto("/");

    expect(response?.status()).toBe(200);

    await expect(page).toHaveTitle("Botmatic");

    await expect(
      page.getByRole("heading", {
        level: 1,
        name: "The AI Operating System for Business.",
      }),
    ).toBeVisible();

    await expect(page.getByText("BOTMATIC v0.1")).toBeVisible();
  });

  test("navigates from the landing page to the dashboard", async ({ page }) => {
    await page.goto("/");

    await page
      .getByRole("link", {
        name: /Open Dashboard/i,
      })
      .click();

    await expect(page).toHaveURL(/\/dashboard$/);

    await expect(
      page.getByRole("heading", {
        level: 1,
        name: "Command Center",
      }),
    ).toBeVisible();

    await expect(page.getByText("Foundation online.")).toBeVisible();
  });

  test("supports direct dashboard access and refresh", async ({ page }) => {
    const response = await page.goto("/dashboard");

    expect(response?.status()).toBe(200);

    await expect(
      page.getByRole("heading", {
        name: "Command Center",
      }),
    ).toBeVisible();

    await page.reload();

    await expect(page.getByText("Foundation online.")).toBeVisible();
  });

  test("returns HTTP 404 for an unknown route", async ({ page }) => {
    const response = await page.goto("/botmatic-nonexistent-test-route");

    expect(response?.status()).toBe(404);
  });
});
