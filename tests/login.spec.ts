import { test, expect } from '@playwright/test';
import { LoginPage } from '../pages/login';

test('Verify user can login successfully with valid credentials', async ({ page }) => {

    const login = new LoginPage(page);

    // Navigate to Login Page
    await page.goto('https://stage-orders.mutualdrug.com/sign-in');

    // Verify Login Page is displayed
    await expect(page).toHaveURL('https://stage-orders.mutualdrug.com/sign-in');

    // Enter valid username and password
    await page.waitForTimeout(10000);
    await page.locator("(//input[@class='form-control ng-untouched ng-pristine ng-invalid'])[1]").click();
    await page.locator("(//input[@class='form-control ng-untouched ng-pristine ng-invalid'])[1]").fill('richardjessilr2092@gmail.com');
    await page.locator("//input[@type='password']").click();
    await page.locator("//input[@type='password']").fill('Demo@1234');
    await page.click('button[type="login"]');
    await page.waitForTimeout(10000);

   


});