import { Page, Locator } from "@playwright/test";

export class CheckoutPage {
  firstNameInput: Locator;
  lastNameInput: Locator;
  zipInput: Locator;
  continueButton: Locator;
  constructor(private page: Page) {
    this.firstNameInput = this.page.locator("#first-name");
    this.lastNameInput = this.page.locator("#last-name");
    this.zipInput = this.page.locator("#postal-code");
    this.continueButton = this.page.locator("#continue");
  }

  async fillForm(firstName: string, lastName: string, zip: string) {
    await this.firstNameInput.fill(firstName);
    await this.lastNameInput.fill(lastName);
    await this.zipInput.fill(zip);
  }

  async continue() {
    await this.continueButton.click();
  }
}
