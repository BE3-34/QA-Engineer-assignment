import { Page, Locator } from '@playwright/test';

/**
 * Page Object Model for OrangeHRM Add Employee Page
 * URL: /web/index.php/pim/addEmployee
 */
export class AddEmployeePage {
  readonly page: Page;
  readonly firstNameInput: Locator;
  readonly lastNameInput: Locator;
  readonly middleNameInput: Locator;
  readonly employeeIdInput: Locator;
  readonly saveButton: Locator;
  readonly successToast: Locator;
  readonly requiredError: Locator;

  constructor(page: Page) {
    this.page = page;
    this.firstNameInput = page.locator('input[name="firstName"]');
    this.middleNameInput = page.locator('input[name="middleName"]');
    this.lastNameInput = page.locator('input[name="lastName"]');
    this.employeeIdInput = page.locator(
      '.orangehrm-employee-container .oxd-input:not([name])',
    ).first();
    this.saveButton = page.getByRole('button', { name: 'Save' });
    this.successToast = page.locator('.oxd-toast--success');
    this.requiredError = page.locator('.oxd-input-field-error-message').first();
  }

  async goto() {
    await this.page.goto('/web/index.php/pim/addEmployee');
    await this.page.waitForLoadState('networkidle');
  }

  async fillEmployeeDetails(firstName: string, lastName: string, middleName = '') {
    await this.firstNameInput.fill(firstName);
    if (middleName) await this.middleNameInput.fill(middleName);
    await this.lastNameInput.fill(lastName);
  }

  async getEmployeeId(): Promise<string> {
    return (await this.employeeIdInput.inputValue()) ?? '';
  }

  async save() {
    await this.saveButton.click();
  }

  async addEmployee(firstName: string, lastName: string): Promise<string> {
    await this.goto();
    await this.fillEmployeeDetails(firstName, lastName);
    const empId = await this.getEmployeeId();
    await this.save();
    await this.successToast.waitFor({ state: 'visible', timeout: 10_000 });
    return empId;
  }
}
