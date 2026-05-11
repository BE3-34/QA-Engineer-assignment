import { test, expect } from '@playwright/test';
import { LoginPage } from '../pages/LoginPage';
import { AddEmployeePage } from '../pages/AddEmployeePage';

/**
 * Test Suite: Add Employee
 * Covers TC-005, TC-006
 */
test.describe('Add Employee', () => {
  let loginPage: LoginPage;
  let addEmployeePage: AddEmployeePage;

  // Log in once before all tests in this suite
  test.beforeEach(async ({ page }) => {
    loginPage = new LoginPage(page);
    addEmployeePage = new AddEmployeePage(page);

    await loginPage.goto();
    await loginPage.loginAsAdmin();
    await expect(page).toHaveURL(/.*dashboard\/index/);
  });

  // ─── TC-005: Happy path — add a new employee ───────────────────────────────
  test('TC-005 | should add a new employee with valid details', async ({ page }) => {
    const firstName = `Auto${Date.now()}`;
    const lastName = 'TestUser';

    await addEmployeePage.goto();

    // Fill in employee details
    await addEmployeePage.fillEmployeeDetails(firstName, lastName);

    // Capture the auto-generated Employee ID
    const empId = await addEmployeePage.getEmployeeId();
    expect(empId).toBeTruthy();
    expect(empId.length).toBeGreaterThan(0);

    await addEmployeePage.save();

    // Assert success toast
    await expect(addEmployeePage.successToast).toBeVisible({ timeout: 10_000 });

    // Assert redirect to the new employee's personal details page
    await expect(page).toHaveURL(/.*pim\/viewPersonalDetails\/empNumber/);

    // Assert the name appears on the profile
    await expect(page.locator('input[name="firstName"]')).toHaveValue(firstName);
    await expect(page.locator('input[name="lastName"]')).toHaveValue(lastName);
  });

  // ─── TC-006: Missing first name — should fail validation ───────────────────
  // NOTE: This test documents a KNOWN BUG (BUG-001).
  // The form currently allows submission with a blank first name.
  // This test is written to assert the EXPECTED (correct) behaviour.
  // It will FAIL on the current build, confirming the bug exists.
  test('TC-006 | should block submission when First Name is empty [BUG-001]', async () => {
    await addEmployeePage.goto();

    // Fill only last name, leave first name blank
    await addEmployeePage.lastNameInput.fill('OnlyLastName');
    await addEmployeePage.save();

    // Expected: validation error visible on first name field
    // Actual (buggy): form submits — this assertion EXPOSES the bug
    await expect(addEmployeePage.requiredError).toBeVisible({ timeout: 5_000 });
  });

  // ─── TC-007: Auto-generated Employee ID is numeric and unique ──────────────
  test('TC-007 | auto-generated Employee ID should be numeric', async () => {
    await addEmployeePage.goto();

    const empId = await addEmployeePage.getEmployeeId();

    // Employee ID should exist and consist of digits
    expect(empId).toBeTruthy();
    expect(empId).toMatch(/^\d+$/);
  });

  // ─── Navigation: PIM menu entry point ──────────────────────────────────────
  test('should navigate to Add Employee via PIM menu', async ({ page }) => {
    await page.locator('a[href*="pim"]').first().click();
    await page.getByRole('menuitem', { name: 'Add Employee' }).click();

    await expect(page).toHaveURL(/.*pim\/addEmployee/);
    await expect(page.getByRole('heading', { name: 'Add Employee' })).toBeVisible();
  });
});
