import { expect, test } from "@playwright/test";

test("CI must reject a test that passes only on retry", async ({ page }, testInfo) => {
  await page.goto("/");

  await expect(
    page.getByRole("heading", {
      name: "The AI Operating System for Business.",
    }),
  ).toBeVisible();

  expect(testInfo.retry).toBeGreaterThan(0);
});
