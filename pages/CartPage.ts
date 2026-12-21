import { Page, Locator } from "@playwright/test";

export class CartPage {
  checkoutButton: Locator;
  cartItems: Locator;
  constructor(private page: Page) {
    this.checkoutButton = this.page.locator('[data-test="checkout"]');
    this.cartItems = this.page.locator(".cart_item");
  }

  async getCartItems(): Promise<string[]> {
    return this.page
      .locator('[data-test="inventory-item-name"]')
      .allTextContents();
  }

  async removeProduct(cartItemName: string) {
    const sortedItem = this.cartItems.filter({ hasText: cartItemName });
    await sortedItem.getByRole("button", { name: "Remove" }).click();
  }

  async goToCheckout() {
    await this.checkoutButton.click();
  }
}
