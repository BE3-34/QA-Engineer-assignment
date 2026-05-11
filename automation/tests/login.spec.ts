import { test, expect } from '@playwright/test';
import { LoginPage } from '../pages/LoginPage';

/**
 * Test Suite: Login / Authentication
 * Covers TC-001, TC-002, TC-003, TC-004
 */
test.describe('Login & Authentication', () => {
  let loginPage: LoginPage;

  test.beforeEach(async ({ page }) => {
    loginPage = new LoginPage(page);
    await loginPage.goto();
  });

  // ─── TC-001: Successful login ───────────────────────────────────────────────
  test('TC-001 | should login successfully with valid credentials', async ({ page }) => {
    await loginPage.loginAsAdmin();

    // Assert we land on the dashboard
    await expect(page).toHaveURL(/.*dashboard\/index/);

    // Assert page title
    await expect(page).toHaveTitle(/OrangeHRM/);

    // Assert welcome header is visible
    const dashboardHeader = page.getByRole('heading', { name: /Dashboard/i });
    await expect(dashboardHeader).toBeVisible();
  });

  // ─── TC-002: Invalid credentials ───────────────────────────────────────────
  test('TC-002 | should show error message for invalid password', async ({ page }) => {
    await loginPage.login('Admin', 'wrongpassword');

    // Should stay on login page
    await expect(page).toHaveURL(/.*auth\/login/);

    // Error alert must be visible
    await expect(loginPage.errorAlert).toBeVisible();
    await expect(loginPage.errorAlert).toContainText('Invalid credentials');
  });

  // ─── TC-002b: Non-existent username ────────────────────────────────────────
  test('TC-002b | should show error message for unknown username', async ({ page }) => {
    await loginPage.login('nonexistentuser99', 'somepassword');

    await expect(page).toHaveURL(/.*auth\/login/);
    await expect(loginPage.errorAlert).toBeVisible();
  });

  // ─── TC-003: Empty fields validation ───────────────────────────────────────
  test('TC-003 | should show required validation on empty form submission', async () => {
    await loginPage.loginButton.click();

    // Both required messages should appear
    await expect(loginPage.usernameRequired).toBeVisible();
    await expect(loginPage.passwordRequired).toBeVisible();
    await expect(loginPage.usernameRequired).toContainText('Required');
    await expect(loginPage.passwordRequired).toContainText('Required');
  });

  // ─── TC-004: Logout ─────────────────────────────────────────────────────────
  test('TC-004 | should logout and redirect to login page', async ({ page }) => {
    // First, log in
    await loginPage.loginAsAdmin();
    await expect(page).toHaveURL(/.*dashboard\/index/);

    // Open user dropdown and click Logout
    await page.locator('.oxd-userdropdown-tab').click();
    await page.getByRole('menuitem', { name: 'Logout' }).click();

    // Must land back on login page
    await expect(page).toHaveURL(/.*auth\/login/);

    // Attempting to navigate back should redirect to login (session cleared)
    await page.goBack();
    await page.waitForLoadState('networkidle');
    await expect(page).toHaveURL(/.*auth\/login/);
  });

  // ─── Form field validation: individual empty fields ────────────────────────
  test('TC-003b | should show required only for empty username when password filled', async () => {
    await loginPage.passwordInput.fill('somepassword');
    await loginPage.loginButton.click();

    await expect(loginPage.usernameRequired).toBeVisible();
  });
});
