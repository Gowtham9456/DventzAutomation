import { test, expect } from '@playwright/test';
import { LoginPage } from '../pages/login';

test('Verify user can login successfully with valid credentials', async ({ page }) =>    
{
    const login = new LoginPage(page);

    // Navigate to Login Page
    await page.goto('https://stage-orders.mutualdrug.com/sign-in');

    // Assertion - Verify Login Page URL
    await expect(page).toHaveURL('https://stage-orders.mutualdrug.com/sign-in');

    // Verify Login Page is displayed
    await expect(page.locator("(//input[@class='form-control ng-untouched ng-pristine ng-invalid'])[1]")).toBeVisible();
    await expect(page.locator("//input[@type='password']")).toBeVisible();

    // Enter valid username and password
    await page.waitForTimeout(10000);

    await page.locator("(//input[@class='form-control ng-untouched ng-pristine ng-invalid'])[1]")
        .fill('richardjessilr2092@gmail.com');

    await page.locator("//input[@type='password']").fill('Demo@1234');

    // Click Login
    await page.click('button[type="login"]');

    // Wait for Pharmacy Selection Page
    await expect(page.getByText('SELECT YOUR CUSTOMER ACCOUNT')).toBeVisible();

    // Assertion - Verify Pharmacy Selection Dropdown
    const pharmacyDropdown = page.locator('select');

    await expect(pharmacyDropdown).toBeVisible();
    await expect(pharmacyDropdown).toBeEnabled();

    // Verify Submit button is visible and enabled
    await expect(page.getByRole('button', { name: 'Submit' })).toBeVisible();
    await expect(page.getByRole('button', { name: 'Submit' })).toBeEnabled();

    // Select Pharmacy Account
    await pharmacyDropdown.selectOption({ label: 'CENTRAL PHARMACY (PREMIER) - 001404' });

    // Assertion - Verify selected pharmacy
    await expect(pharmacyDropdown).toHaveValue('001404');

    // Click Submit
    await page.getByRole('button', { name: 'Submit' }).click();

    // Assertion - Verify navigation to Dashboard
    await expect(page.getByText('Dashboard')).toBeVisible();

});


/* ---------------------------------------------------
   SKIPPED TEST - LOGIN PAGE
--------------------------------------------------- */

test.skip('Skipped - Verify Login Page UI', async ({ page }) => {

    // Navigate to Login Page
    await page.goto('https://stage-orders.mutualdrug.com/sign-in');

    // Verify Login URL
    await expect(page).toHaveURL('https://stage-orders.mutualdrug.com/sign-in');

    // Verify Username field
    await expect(page.locator("(//input[@class='form-control ng-untouched ng-pristine ng-invalid'])[1]"))
        .toBeVisible();

    // Verify Password field
    await expect(page.locator("//input[@type='password']")).toBeVisible();

    // Verify Login button
    await expect(page.locator('button[type="login"]')).toBeVisible();

});


/* ---------------------------------------------------
   SKIPPED TEST - PHARMACY SELECTION PAGE
--------------------------------------------------- */

test.skip('Skipped - Verify Pharmacy Selection Page', async ({ page }) => {

    // Navigate to Login Page
    await page.goto('https://stage-orders.mutualdrug.com/sign-in');

    // Enter Credentials
    await page.locator("(//input[@class='form-control ng-untouched ng-pristine ng-invalid'])[1]")
        .fill('richardjessilr2092@gmail.com');

    await page.locator("//input[@type='password']").fill('Demo@1234');

    // Click Login
    await page.click('button[type="login"]');

    // Verify Pharmacy Selection Page
    await expect(page.getByText('SELECT YOUR CUSTOMER ACCOUNT')).toBeVisible();

    // Verify Pharmacy Dropdown
    const pharmacyDropdown = page.locator('select');

    await expect(pharmacyDropdown).toBeVisible();
    await expect(pharmacyDropdown).toBeEnabled();

    // Verify selected pharmacy
    await pharmacyDropdown.selectOption({ label: 'CENTRAL PHARMACY (PREMIER) - 001404' });

    await expect(pharmacyDropdown).toHaveValue('001404');

    // Verify Submit button
    await expect(page.getByRole('button', { name: 'Submit' })).toBeEnabled();

    // Click Submit
    await page.getByRole('button', { name: 'Submit' }).click();

    // Verify Dashboard
    await expect(page.getByText('Dashboard')).toBeVisible();

});