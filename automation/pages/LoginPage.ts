import { Page, Locator } from '@playwright/test';

/**
 * Page Object Model for OrangeHRM Login Page
 * URL: /web/index.php/auth/login
 */
export class LoginPage {
  readonly page: Page;
  readonly usernameInput: Locator;
  readonly passwordInput: Locator;
  readonly loginButton: Locator;
  readonly errorAlert: Locator;
  readonly usernameRequired: Locator;
  readonly passwordRequired: Locator;

  constructor(page: Page) {
    this.page = page;
    this.usernameInput = page.getByPlaceholder('Username');
    this.passwordInput = page.getByPlaceholder('Password');
    this.loginButton = page.getByRole('button', { name: 'Login' });
    this.errorAlert = page.locator('.oxd-alert-content-text');
    this.usernameRequired = page
      .locator('.oxd-form-row', { has: page.getByPlaceholder('Username') })
      .locator('.oxd-input-field-error-message');
    this.passwordRequired = page
      .locator('.oxd-form-row', { has: page.getByPlaceholder('Password') })
      .locator('.oxd-input-field-error-message');
  }

  async goto() {
    await this.page.goto('/web/index.php/auth/login');
    await this.page.waitForLoadState('networkidle');
  }

  async login(username: string, password: string) {
    await this.usernameInput.fill(username);
    await this.passwordInput.fill(password);
    await this.loginButton.click();
  }

  async loginAsAdmin() {
    await this.login('Admin', 'admin123');
    await this.page.waitForURL('**/dashboard/index');
  }
}
