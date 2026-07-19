import { Locator, Page } from "@playwright/test";

export class ChatbotPage{
    readonly page: Page;
    readonly rewardsWelcomeHeading: Locator;
    readonly GotoLoginButton: Locator;
    readonly continuewithoutloginButton: Locator;
    readonly newAccountButton: Locator;
    readonly resetPasswordbutton: Locator;
    readonly signupLink: Locator;
    readonly yesButton: Locator;
    readonly noButton: Locator;
    readonly instructionsText: Locator;
    readonly messageInputBox: Locator;
    readonly showPointsButton: Locator;
    readonly loginIssuesButton: Locator;
    readonly sendMessageIcon: Locator;
    readonly restartButton: Locator;
    readonly reportMissingPointsButton: Locator;
    readonly somethingElseButton: Locator;
    readonly loginIssuesText: Locator;
    readonly restartText: Locator;

    constructor(page: Page){
        this.page = page;
        this.rewardsWelcomeHeading = page.getByRole('heading', { name: 'Winn-Dixie Rewards Assistant' })
        this.GotoLoginButton = page.getByLabel('Suggested actions').getByRole('button', { name: 'Go to login' });
        this.continuewithoutloginButton = page.getByLabel('Suggested actions').getByRole('button', { name: 'Continue without login' });
        this.newAccountButton = page.getByLabel('Suggested actions').getByRole('button', { name: 'New account' });
        this.resetPasswordbutton = page.getByLabel('Suggested actions').getByRole('button', { name: 'Reset password' });
        this.signupLink = page.getByRole('link', { name: 'Sign Up Opens in a new window' });
        this.yesButton = page.getByLabel('Suggested actions').getByRole('button', { name: 'Yes' });
        this.noButton = page.getByLabel('Suggested actions').getByRole('button', { name: 'No' });
        this.instructionsText = page.getByText('To get started, please head over to the Sign Up page.', { exact: true });
        this.messageInputBox = page.getByRole('textbox', { name: 'Message input box' });
        this.sendMessageIcon = page.getByRole('button', { name: 'Send' });
        this.showPointsButton = page.getByLabel('Suggested actions').getByRole('button', { name: 'Show Points' });
        this.loginIssuesButton = page.getByLabel('Suggested actions').getByRole('button', { name: 'I have login issues' });
        this.restartButton = page.getByLabel('Suggested actions').getByRole('button', { name: 'Restart' });
        this.reportMissingPointsButton = page.getByLabel('Suggested actions').getByRole('button', { name: 'Report missing points' });
        this.somethingElseButton = page.getByLabel('Suggested actions').getByRole('button', { name: 'Something else' });
        this.loginIssuesText = page.getByLabel('Bot H said:It looks like you’').getByText('It looks like you’re having a')
        this.restartText = page.getByText('How can I help you?', { exact: true });
    }
}