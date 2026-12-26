import type { Page } from '@playwright/test';

export class PimPage {
  constructor(private readonly page: Page) {}

  private readonly pimLink = this.page.getByRole('link', { name: 'PIM', exact: true });
  private readonly addEmployeeLink = this.page.getByRole('link', { name: 'Add Employee', exact: true });
  private readonly firstNameInput = this.page.getByRole('textbox', { name: 'First Name' });
  private readonly lastNameInput = this.page.getByRole('textbox', { name: 'Last Name' });
  private readonly saveButton = this.page.getByRole('button', { name: 'Save', exact: true });

  readonly personalDetailsHeading = this.page.getByRole('heading', {
    name: 'Personal Details',
    exact: true,
  });

  async open(): Promise<void> {
    await this.pimLink.click();
  }

  async openAddEmployee(): Promise<void> {
    await this.addEmployeeLink.click();
  }

  async addEmployee(firstName: string, lastName: string): Promise<void> {
    await this.firstNameInput.fill(firstName);
    await this.lastNameInput.fill(lastName);
    await this.saveButton.click();
  }

  employeeNameHeading(firstName: string, lastName: string) {
    return this.page.getByRole('heading', { name: `${firstName} ${lastName}`, exact: true });
  }
}
