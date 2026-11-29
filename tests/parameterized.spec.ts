import { test, expect } from "@playwright/test";

const array = ["/inventory.html", "/cart.html", "/logout.html"];

for (const path of array) {
  test(`test for ${path} use parameters`, async ({ page }) => {
    if (path === "/logout.html") {
      await page.goto("https://www.saucedemo.com/inventory.html");
      await page.locator("#react-burger-menu-btn").click();
      await page.locator("#logout_sidebar_link").click();
      await expect(page).toHaveURL("https://www.saucedemo.com/");
    } else {
      await page.goto("https://www.saucedemo.com" + path);
    }
    await expect(page.locator(".app_logo, .login_logo")).toBeVisible();
  });
}
