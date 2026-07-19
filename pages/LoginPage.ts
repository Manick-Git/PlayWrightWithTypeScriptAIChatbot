import {Locator, Page } from '@playwright/test';

export class LoginPage {

    readonly page: Page;
    readonly username_textbox: Locator;
    readonly password_textbox: Locator;
    readonly login_button: Locator;
    readonly header: Locator;
    readonly InvalidCredentialsAlertMessage: Locator;
    readonly phoneNumber_email_textbox: Locator;

    constructor(page : Page) {
        this.page = page;
        this.username_textbox = page.getByRole('textbox', { name: 'Username' });
        this.phoneNumber_email_textbox = page.getByRole('textbox', { name: 'Phone Number or Email Address' });
        this.password_textbox = page.getByRole('textbox', { name: 'Password' });
        this.login_button = page.getByRole('button', { name: 'Log in' });
        this.header = page.getByRole('heading', { name: 'Log in' });
        this.InvalidCredentialsAlertMessage = page.getByRole('alert');
    }

async navigate() {
    await this.page.goto(process.env.BASE_URL || 'https://www.winndixie.com/');
}



async login(username : string, password : string) {
        await this.username_textbox.fill(username);
        await this.password_textbox.fill(password);
        await this.login_button.click();
}

}
