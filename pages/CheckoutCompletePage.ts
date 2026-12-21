import { Page, Locator } from "@playwright/test";

export class CheckoutCompletePage {
  completeHeader: Locator;
  constructor(private page: Page) {
    this.completeHeader = this.page.locator(".complete-header");
  }
}
