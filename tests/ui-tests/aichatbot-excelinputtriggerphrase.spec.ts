import {test, expect} from '../../fixtures/hooks-fixture.js';
//import { buttonClickActions } from '../../utils/commonUtils.js';
import XLSX from 'xlsx';
import path from 'path';
import { fileURLToPath } from 'url';
//import commonUtils from '../../utils/commonUtils.js';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const excelFilePath = path.resolve(__dirname, '../../data/ui-data/triggerphrases.xlsx');


//Read the workbook and parse the first worksheet to JSON objects
const workbook = XLSX.readFile(excelFilePath);
const sheetName = workbook.SheetNames[0]; // Gets the first sheet
const worksheet = workbook.Sheets[sheetName];
const testData = XLSX.utils.sheet_to_json<{ Triggerphrase: string; ExpectedButtons: string }>(worksheet);


test('AI chatbot functionality - Trigger phrase from excel validation', {tag: ['@UI','@UAT'],
      annotation:{
    type: 'Test Case Link',
    description: 'https://dev.azure.com/'
  }}, async( { commonUtils, context, loginPage, contactUsPage, homePage, chatbotPage, page}) => {

    await test.step("Open AI Chatbot", async() =>{

        // Setup the background listener BEFORE navigating
        // This will trigger automatically whenever the modal close button becomes visible
        await page.addLocatorHandler(
        homePage.closeModalIcon, // 1. Target the close button
        async () => {
        await homePage.closeModalIcon.click(); // 2. Action to take when it blocks the page
        await expect(page.getByRole('button', { name: 'Close model' })).not.toBeVisible();
        console.log('Dismissed a random pop-up in the background.');
        await contactUsPage.openChatBot();
        //await page.waitForTimeout(5000);
        });


        await context.grantPermissions(['geolocation']);
        await context.setGeolocation({ latitude: 30.332184, longitude: -81.655651 });
        await loginPage.navigate();
        await homePage.gotoContactUs();
        await contactUsPage.openChatBot();
        await chatbotPage.rewardsWelcomeHeading.waitFor({ state: 'visible', timeout: 30000 });
        await expect(chatbotPage.rewardsWelcomeHeading).toHaveText('Winn-Dixie Rewards Assistant');

        for (const dataRow of testData) {
        //console.log('📊 Extracted Excel Data:', JSON.stringify(testData, null, 2));
        const tptext = dataRow.Triggerphrase || '';
        const rawButtons = dataRow.ExpectedButtons || '';
        const expectedButtonsArray = rawButtons ? rawButtons.split(',').map((btn: string) => btn.trim()): [];
        console.log(tptext);
        await chatbotPage.messageInputBox.fill(tptext);
        await chatbotPage.sendMessageIcon.click();

        // 4. Assert that each expected button appears on the screen
        // We loop through the array we generated from the Excel column
        for (const buttonName of expectedButtonsArray) {
            const chatButton = page.getByLabel('Suggested actions').getByRole('button', { name: buttonName }); 
            console.log(chatButton);
            //await chatbotPage.getByRole('feed').screenshot({ path: `screenshots/${tptext}_${buttonName}.png` });  
            // Asserts that the button is present and visible
            await expect.soft(chatButton).toBeVisible({ timeout: 5000 });

            await commonUtils.buttonClickActions(buttonName, chatbotPage, loginPage, contactUsPage, page);

          }
        }
        
        
        /*await expect(chatbotPage.GotoLoginButton).toBeVisible();
        await expect(chatbotPage.loginIssuesButton).toBeVisible();
        await expect(chatbotPage.restartButton).toBeVisible();

        await chatbotPage.messageInputBox.fill('Points');
        await chatbotPage.sendMessageIcon.click();
        await expect(chatbotPage.showPointsButton).toBeVisible();
        await expect(chatbotPage.reportMissingPointsButton).toBeVisible();
        await expect(chatbotPage.somethingElseButton).toBeVisible();*/


    });

});