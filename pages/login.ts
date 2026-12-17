import { Page } from '@playwright/test';
export class LoginPage {
    constructor(private page: Page) {}
    async enterUsername(username: string) 
    {
        await this.page.locator('#username').fill(username);
    }
    async enterPassword(password: string)
    {
        await this.page.locator('#password').fill(password);
    }
};