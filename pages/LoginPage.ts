import { Page, Locator } from "@playwright/test";

export class LoginPage {
  userNameInput: Locator;
  passwordInput: Locator;
  loginButton: Locator;
  constructor(private page: Page) {
    this.userNameInput = this.page.locator("#user-name");
    this.passwordInput = this.page.locator("#password");
    this.loginButton = this.page.locator("#login-button");
  }
  async goTo() {
    await this.page.goto("/");
  }

  async login(username: string, password: string) {
    await this.userNameInput.fill(username);
    await this.passwordInput.fill(password);
    await this.loginButton.click();
  }
}
