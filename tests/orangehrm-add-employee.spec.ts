import { expect, test } from '@playwright/test';
import { LoginPage } from '../pages/LoginPage';
import { PimPage } from '../pages/PimPage';

test.describe('OrangeHRM employee creation', () => {
  test('creates an employee and displays the employee profile', async ({ page }) => {
    const loginPage = new LoginPage(page);
    const pimPage = new PimPage(page);
    const firstName = 'John123';
    const lastName = 'Doe456';

    await loginPage.open();
    await loginPage.login('Admin', 'admin123');

    await expect(page).toHaveURL(/\/dashboard\/index$/);
    await pimPage.open();
    await pimPage.openAddEmployee();
    await pimPage.addEmployee(firstName, lastName);

    await expect(page).toHaveURL(/\/pim\/viewPersonalDetails\/empNumber\/\d+$/);
    await expect(pimPage.personalDetailsHeading).toBeVisible();
    await expect(pimPage.employeeNameHeading(firstName, lastName)).toBeVisible();
  });
});
