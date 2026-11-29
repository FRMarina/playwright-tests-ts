import { test, expect } from "@playwright/test";

test.skip("test will skip", async ({ page }) => {
  await page.goto("https://www.saucedemo.com/inventory.html");
  await expect(page.locator(".app_logo")).toBeVisible();
});

test("test with tag @problem", async ({ page }) => {
  await page.goto("https://www.saucedemo.com/inventory.html");
  await expect(page.locator(".app_logo")).toBeVisible();
  await expect(page.locator(".shopping_cart_badge")).toHaveCount(0);
});
