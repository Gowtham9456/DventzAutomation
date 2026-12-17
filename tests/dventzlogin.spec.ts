import { test, expect } from '@playwright/test';
import { LoginPage } from '../pages/login';

test('Verify user can login successfully with valid credentials', async ({ page }) => {

    const login = new LoginPage(page);

    // Navigate to Login Page
    await page.goto('https://dc-ems-app-qa-a5eaczb2ajdud7em.eastus-01.azurewebsites.net/#/auth/login');

    // Verify Login Page is displayed
    await expect(page).toHaveURL('https://dc-ems-app-qa-a5eaczb2ajdud7em.eastus-01.azurewebsites.net/#/auth/login');

    // Enter valid username and password
    await page.waitForTimeout(10000);
    await page.locator("//input[@id='mat-input-0']").click();
    await page.locator("//input[@id='mat-input-0']").fill('admin@ems.com');
    await page.locator("//input[@type='password']").click();
    await page.locator("//input[@type='password']").fill('Demo@1234');
    await page.click('//button[@type="submit"]');
    await page.waitForTimeout(30000);
    await page.click("(//input[@id='mat-input-5'])[1]");
    await page.locator("(//input[@id='mat-input-5'])[1]").fill('123456');
    await page.waitForTimeout(10000);


   


});