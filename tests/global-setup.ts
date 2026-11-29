import { test as setup, expect } from "@playwright/test";

setup("authenticate as problem_user", async ({ page }) => {
  await page.goto("https://www.saucedemo.com/v1");
  await page.getByPlaceholder("Username").fill("problem_user");
  await page.getByPlaceholder("Password").fill("secret_sauce");
  await page.getByRole("button", { name: "Login" }).click();

  await expect(page).toHaveURL("https://www.saucedemo.com/inventory.html");
  await page.context().storageState({ path: "problem-user-state.json" });
});
