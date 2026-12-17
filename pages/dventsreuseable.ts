import { Page } from '@playwright/test';

// Login Page URL
export const loginURL =
    'https://dc-ems-app-qa-a5eaczb2ajdud7em.eastus-01.azurewebsites.net/#/auth/login';

// Login Locators
export const username = (page: Page) => page.locator("//input[@id='mat-input-0']");
export const password = (page: Page) => page.locator("//input[@type='password']");
export const loginButton = (page: Page) => page.locator('//button[@type="submit"]');
export const otpField = (page: Page) => page.locator("(//input[@id='mat-input-2'])[1]");

// Navigate to Login Page
export async function navigateToLogin(page: Page) {
    await page.goto(loginURL);
}

// Login Function
export async function login(
    page: Page,
    user: string,
    pass: string
) {
    await username(page).fill(user);
    await password(page).fill(pass);
    await loginButton(page).click();
    await otpField(page).fill("12345");

}