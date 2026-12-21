import { Page, Locator } from "@playwright/test";

export class InventoryPage {
  pageHeader: Locator;
  cartLink: Locator;
  constructor(private page: Page) {
    this.pageHeader = this.page.locator('[data-test="title"]');
    this.cartLink = this.page.locator(".shopping_cart_link");
  }

  async addToCart(productName: string) {
    const productCard = this.page
      .locator('[data-test="inventory-item"]')
      .filter({ hasText: productName });
    await productCard.getByRole("button", { name: "Add to cart" }).click();
  }

  async goToCart() {
    await this.cartLink.click();
  }
}
