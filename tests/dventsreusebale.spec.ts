import { test, expect } from '@playwright/test';
import { data } from '../test-data/dventsreuseable';
import { navigateToLogin, login } from '../pages/dventsreuseable';

data.forEach((testData, index) => {

    test(`Login Test Scenario ${index + 1} - ${testData.expected}`, async ({ page }) => {

        // Navigate to Login Page
        await navigateToLogin(page);

        // Enter Username and Password
        await login(page, testData.username, testData.password);

        // Validate Login Result
        if (testData.expected === 'success') {

            await expect(page).not.toHaveURL(/auth\/login/);

        } else {

            await expect(page).toHaveURL(/auth\/login/);

        }
    });
});