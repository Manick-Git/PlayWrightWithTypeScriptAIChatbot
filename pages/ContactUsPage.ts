import { Locator, Page } from "@playwright/test";

export class ContactUsPage{
    readonly page: Page;
    readonly rewardassistantlogo: Locator;

    constructor(page: Page){
        this.page = page;
        this.rewardassistantlogo = page.locator('img.Chatbot-icon');
    }

async openChatBot(){

        try {
            await this.rewardassistantlogo.click({ timeout: 30000 });
            console.log('AI chatbot was found and opened.');
        } 
        catch (error) {
            console.log('AI chatbot did not appear; proceeding with test.');
        }
    //await this.rewardassistantlogo.click();
}


}