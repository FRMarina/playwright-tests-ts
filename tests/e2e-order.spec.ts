import { test, expect } from "../fixtures/pages";
import { users } from "../configs/users";

test("E2E order flow for standard_user", async ({
  page,
  loginPage,
  inventoryPage,
  cartPage,
  checkoutPage,
  checkoutOverviewPage,
  checkoutCompletePage,
}) => {
  await loginPage.goTo();
  await loginPage.login(users.standard.username, users.standard.password);
  await expect(page).toHaveURL(/inventory/);
  await expect(inventoryPage.pageHeader).toBeVisible();
  await expect(inventoryPage.pageHeader).toHaveText("Products");

  await inventoryPage.addToCart("Sauce Labs Backpack");
  await inventoryPage.addToCart("Sauce Labs Bike Light");

  await inventoryPage.goToCart();

  const items = await cartPage.getCartItems();
  expect(items).toContain("Sauce Labs Backpack");
  expect(items).toContain("Sauce Labs Bike Light");

  await cartPage.removeProduct("Sauce Labs Backpack");

  await cartPage.goToCheckout();

  await checkoutPage.fillForm("Mary", "Poppins", "123456");
  await checkoutPage.continue();

  await expect(checkoutOverviewPage.paymentInfo).toBeVisible();
  await expect(checkoutOverviewPage.shippingInfo).toBeVisible();
  await expect(checkoutOverviewPage.totalPrice).toBeVisible();
  await expect(checkoutOverviewPage.paymentInfo).toContainText(
    "SauceCard #31337",
  );
  await expect(checkoutOverviewPage.shippingInfo).toContainText(
    "Free Pony Express Delivery!",
  );
  await expect(checkoutOverviewPage.totalPrice).toContainText("Total: $10.79");

  await checkoutOverviewPage.finish();

  await expect(checkoutCompletePage.completeHeader).toHaveText(
    "Thank you for your order!",
  );
});
