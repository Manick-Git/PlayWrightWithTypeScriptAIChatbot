import {test, expect} from '../../fixtures/hooks-fixture.js';

/*test('AI chatbot functionality', {tag: ['@UI','@UAT'],
      annotation:{
    type: 'Test Case Link',
    description: 'https://dev.azure.com'
  }}, async( { context, loginPage, contactUsPage, homePage, chatbotPage, page}) => {

    await test.step("Open AI Chatbot", async() =>{

        // Setup the background listener BEFORE navigating
        // This will trigger automatically whenever the modal close button becomes visible
        await page.addLocatorHandler(
        homePage.closeModalIcon, // 1. Target the close button
        async () => {
        await homePage.closeModalIcon.click(); // 2. Action to take when it blocks the page
        console.log('Dismissed a random pop-up in the background.');
        await contactUsPage.openChatBot();
        //await page.waitForTimeout(5000);
        });


        await context.grantPermissions(['geolocation']);
        await context.setGeolocation({ latitude: 30.332184, longitude: -81.655651 });
        await loginPage.navigate();
        //await homePage.closeLoginSignupModal();
        await homePage.gotoContactUs();
        //await homePage.closeLoginSignupModal();
        await contactUsPage.openChatBot();
        await chatbotPage.rewardsWelcomeHeading.waitFor({ state: 'visible', timeout: 30000 });
        //await homePage.closeLoginSignupModal();
        await expect(chatbotPage.rewardsWelcomeHeading).toBeVisible();
        await chatbotPage.rewardsWelcomeHeading.scrollIntoViewIfNeeded();
        await expect(chatbotPage.rewardsWelcomeHeading).toHaveText('Winn-Dixie Rewards Assistant');
        await chatbotPage.rewardsWelcomeHeading.scrollIntoViewIfNeeded();
        await chatbotPage.rewardsWelcomeHeading.screenshot({ path: 'screenshots/rewardsWelcomeHeading.png' });
    })

});

test('AI chatbot functionality - Go to Login validation', {tag: ['@UI','@UAT'],
      annotation:{
    type: 'Test Case Link',
    description: 'https://dev.azure.com/'
  }}, async( { context, loginPage, contactUsPage, homePage, chatbotPage, page}) => {

    await test.step("Open AI Chatbot", async() =>{

        // Setup the background listener BEFORE navigating
        // This will trigger automatically whenever the modal close button becomes visible
        await page.addLocatorHandler(
        homePage.closeModalIcon, // 1. Target the close button
        async () => {
        await homePage.closeModalIcon.click(); // 2. Action to take when it blocks the page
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
        await chatbotPage.rewardsWelcomeHeading.scrollIntoViewIfNeeded();
        await expect(chatbotPage.rewardsWelcomeHeading).toHaveText('Winn-Dixie Rewards Assistant');
        await chatbotPage.GotoLoginButton.scrollIntoViewIfNeeded();
        await expect(chatbotPage.GotoLoginButton).toBeVisible();
        await chatbotPage.GotoLoginButton.click();
        await expect(loginPage.phoneNumber_email_textbox).toBeVisible();
        await expect(loginPage.login_button).toBeVisible();
        await expect(page.url()).toContain('https://login.winndixie.com/');
        await loginPage.header.scrollIntoViewIfNeeded();
        await loginPage.header.screenshot({ path: 'screenshots/login_header.png' });
    });

}); */



test('AI chatbot functionality - Continue without login validation', {tag: ['@UI','@UAT'],
      annotation:{
    type: 'Test Case Link',
    description: 'https://dev.azure.com/'
  }}, async( { context, loginPage, contactUsPage, homePage, chatbotPage, page}) => {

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
        await chatbotPage.messageInputBox.fill('Points balance');
        await chatbotPage.sendMessageIcon.click();
        await expect(chatbotPage.GotoLoginButton).toBeVisible();
        await expect(chatbotPage.loginIssuesButton).toBeVisible();
        await expect(chatbotPage.restartButton).toBeVisible();

        await chatbotPage.messageInputBox.fill('Points');
        await chatbotPage.sendMessageIcon.click();
        await expect(chatbotPage.showPointsButton).toBeVisible();
        await expect(chatbotPage.reportMissingPointsButton).toBeVisible();
        await expect(chatbotPage.somethingElseButton).toBeVisible();


    });

});