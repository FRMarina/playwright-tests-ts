import { Page, Locator } from "@playwright/test";

export class CheckoutOverviewPage {
  finishButton: Locator;
  paymentInfo: Locator;
  shippingInfo: Locator;
  totalPrice: Locator;
  constructor(private page: Page) {
    this.finishButton = this.page.locator("#finish");
    this.paymentInfo = this.page.locator('[data-test="payment-info-value"]');
    this.shippingInfo = this.page.locator('[data-test="shipping-info-value"]');
    this.totalPrice = this.page.locator(".summary_total_label");
  }

  async finish() {
    await this.finishButton.click();
  }
}
