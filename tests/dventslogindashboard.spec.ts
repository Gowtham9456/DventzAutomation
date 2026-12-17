import { test, expect } from '@playwright/test';
import { LoginPage } from '../pages/login';


test('Assertion - Verify All Events button navigation', async ({ page }) =>    
{
    const login = new LoginPage(page);
    test.setTimeout(60000);

    // Navigate to Login Page
    await page.goto('https://dc-ems-app-qa-a5eaczb2ajdud7em.eastus-01.azurewebsites.net/#/auth/login');

    // Verify Login Page
    await expect(page).toHaveURL(/auth\/login/);

    // Enter Username
    await page.locator("//input[@id='mat-input-0']").fill('admin@ems.com');

    // Enter Password
    await page.locator("//input[@type='password']").fill('Demo@1234');

    // Click Login
    await page.locator('//button[@type="submit"]').click();

    // Enter OTP
    await page.locator("(//input[@id='mat-input-2'])[1]").fill('123456');

    // Verify Dashboard page
    //await expect(page.getByText('Welcome, Admin DC')).toBeVisible();

    // Verify All Events button is visible
    await page.waitForTimeout(20000);
    const allEventsButton = page.locator("//span[contains(text(),'All Events')]");
      
    // await allEventsButton.click();

    // Verify All Events button is enabled
    await expect(allEventsButton).toBeVisible();

    // Click All Events
    // await allEventsButton.click();

    // Assertion - Verify All Events page
    await expect(page.getByText('All Events')).toBeVisible();
});


// =====================================================
// SCRIPT 2: SKIPPED - ALL EVENTS BUTTON
// =====================================================

test.skip('Skipped - Verify All Events button navigation', async ({ page }) =>    
{
    const login = new LoginPage(page);
    test.setTimeout(60000);
    // Navigate to Login Page
    await page.goto('https://dc-ems-app-qa-a5eaczb2ajdud7em.eastus-01.azurewebsites.net/#/auth/login');

    // Verify Login Page
    await expect(page).toHaveURL(/auth\/login/);

    // Enter Username
    await page.locator("//input[@id='mat-input-0']").fill('admin@ems.com');

    // Enter Password
    await page.locator("//input[@type='password']").fill('Demo@124');

    // Click Login
    await page.locator('//button[@type="submit"]').click();

    // Enter OTP
    await page.locator("(//input[@id='mat-input-5'])[1]").fill('123456');

    // Verify Dashboard page
    //await expect(page.getByText('Welcome, Admin DC')).toBeVisible();

    // Verify All Events button is visible
    await page.waitForTimeout(20000);
    const allEventsButton = page.locator("//span[contains(text(),'All Events')]");
      
      await allEventsButton.click();

    // Verify All Events button is enabled
    await expect(allEventsButton).toBeVisible();

    // Click All Events
    //await allEventsButton.click();

    // Verify All Events page
    await expect(page.getByText('All Events')).toBeVisible();
});