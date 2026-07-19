
import { Locator, Page } from "@playwright/test";

export class HomePage {
    readonly page: Page;
    readonly titleText: Locator;
    readonly header: Locator;
    readonly backPackAddToCartButton: Locator;
    readonly backPackRemoveButton: Locator;
    readonly cartIcon: Locator;
    readonly contactUsLink: Locator;
    readonly closeModalIcon: Locator;

    constructor(page: Page) {
        this.page = page;
        this.titleText = page.locator('[data-test="title"]');
        this.header = page.getByText('Swag Labs');
        this.backPackAddToCartButton = page.locator('[data-test="add-to-cart-sauce-labs-backpack"]')
        this.backPackRemoveButton = page.locator('[data-test="remove-sauce-labs-backpack"]')
        this.cartIcon = page.locator('[data-test="shopping-cart-link"]');
        this.contactUsLink = page.locator('a[href="/about/contact"]');
        this.closeModalIcon = page.getByRole('button', { name: 'Close model' });
    }

    async backPackAddToCart() {
        await this.backPackAddToCartButton.click();
    }

    async backPackRemove() {
        await this.backPackRemoveButton.click();
    }

    async gotoCart() {
        await  this.cartIcon.click();
    }

    async gotoContactUs() {
        await this.contactUsLink.click();
    }

    async closeLoginSignupModal() {
        //await this.closeModalIcon.click();
        // Define a quick 3-second timeout for the optional step
        //await this.closeModalIcon.waitFor({ state: 'visible' });

        try {
            await this.closeModalIcon.click({ timeout: 30000 });
            console.log('login signup modal was found and closed.');
        } 
        catch (error) {
            console.log('login signup modal did not appear; proceeding with test.');
        }

    }
}