import cryptoJs from 'crypto-js';
import { expect } from '../fixtures/hooks-fixture.js';

export default class CommonUtils {

    private secretKey: string;

    constructor() {
        //this.secretKey = process.env.SECRET_KEY ? process.env.SECRET_KEY : "";

        if(process.env.SECRET_KEY) {
            this.secretKey = process.env.SECRET_KEY;
        } else {
            throw new Error("Please provide SECRET_KEY environment variable for encryption.");
        }
    }
    
    /**
     * 
     * @param data      *
     * @returns 
     */

    public encryptData(data: string) {
        const encryptedData = cryptoJs.AES.encrypt(data, this.secretKey).toString();
        console.log("Encrypted Data: ", encryptedData);
        return encryptedData;
    }

    public decryptData(encData: string) {
        const decryptedData = cryptoJs.AES.decrypt(encData, this.secretKey).toString(cryptoJs.enc.Utf8);
        console.log("Decrypted Data: ", decryptedData);
        return decryptedData;
    }

    public async buttonClickActions(buttonName: string, chatbotPage: any, loginPage: any, contactUsPage: any, page: any) {
        switch (buttonName) {
        case 'Go to login':
            await chatbotPage.GotoLoginButton.click();
            await expect(loginPage.phoneNumber_email_textbox).toBeVisible();
            await expect(loginPage.login_button).toBeVisible();
            await expect(page.url()).toContain('https://login.winndixie.com/');
            await loginPage.header.scrollIntoViewIfNeeded();
            await loginPage.header.screenshot({ path: 'screenshots/login_header.png' });
            break; // Stops execution from bleeding into the next case

        case 'I have login issues':
            await chatbotPage.loginIssuesButton.click();
            await expect(chatbotPage.loginIssuesText).toBeVisible();
            break;

        case 'Restart':
            await chatbotPage.restartButton.click();
            await expect(chatbotPage.restartText).toBeVisible();
            break;

        default:
            // This runs if none of the cases above match the expression
            console.log('Different button');
        }
    }

}