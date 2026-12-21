import { expect, test } from "../fixtures/pages";
import { users } from "../configs/users";

test("Get an error for locked user", async ({ page, loginPage }) => {
  await loginPage.goTo();
  await loginPage.login(users.locked.username, users.locked.password);
  const errorMessage = page.locator('[data-test="error"]');
  await expect(errorMessage).toHaveText(
    "Epic sadface: Sorry, this user has been locked out.",
  );
});
