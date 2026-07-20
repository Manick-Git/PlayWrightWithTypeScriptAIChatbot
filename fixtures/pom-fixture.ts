import {test as baseTest} from '@playwright/test';
import { LoginPage } from '../pages/LoginPage.js';
import { CartPage } from '../pages/CartPage.js';
import { HomePage } from '../pages/HomePage.js';
import { UserPage } from '../pages/UserPage.js';
import { DashboardPage } from '../pages/DashboardPage.js';
import { LeftNavigationPage } from '../pages/LeftNavigationPage.js';
import { PimPage } from '../pages/PimPage.js';
import { ContactUsPage } from '../pages/ContactUsPage.js';
import { ChatbotPage } from '../pages/ChatbotPage.js';

type POMFixturesType = {
    loginPage: LoginPage;
    homePage: HomePage;
    cartPage: CartPage;
    userPage: UserPage;
    dashboardPage: DashboardPage;
    leftNavigationPage: LeftNavigationPage;
    pimPage: PimPage;
    contactUsPage: ContactUsPage;
    chatbotPage: ChatbotPage;
};

export const test = baseTest.extend<POMFixturesType>({
    // Define any fixtures here if needed
    loginPage: async ({ page }, use) => {
        const loginPage = new LoginPage(page);
        await use(loginPage);
    },
    homePage: async ({ page }, use) => {
        const homePage = new HomePage(page);
        await use(homePage);
    },
    userPage: async ({ page }, use) => {
        const userPage = new UserPage(page);
        await use(userPage);
    },
    cartPage: async ({ page }, use) => {
        const cartPage = new CartPage(page);
        await use(cartPage);
    },
    dashboardPage: async ({ page }, use) => {
        const dashboardPage = new DashboardPage(page);
        await use(dashboardPage);
    },
    leftNavigationPage: async({ page}, use) => {
        const leftNavigationPage = new LeftNavigationPage(page);
        await use(leftNavigationPage);
    },
    pimPage: async({ page }, use) => {
        const pimPage = new PimPage(page);
        await use(pimPage);
    },
    contactUsPage: async({ page }, use) => {
        const contactUsPage = new ContactUsPage(page);
        await use(contactUsPage);
    },
    chatbotPage: async({ page }, use) => {
        const chatbotPage = new ChatbotPage(page);
        await use(chatbotPage);
    }
});
 