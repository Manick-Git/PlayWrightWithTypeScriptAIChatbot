import { test as baseTest } from './common-fixture.js';

type HooksFixturesType = {
    gotoUrl: any;    
    logout: any;
};

export const test = baseTest.extend<HooksFixturesType>({
    gotoUrl: async ({ loginPage, context } : { loginPage: any, context: any }, use : any) => {
        await context.grantPermissions(['geolocation']);
        await context.setGeolocation({ latitude: 30.332184, longitude: -81.655651 });
        await loginPage.navigate();
        await use();
    },

    logout: async ({ userPage } : { userPage: any }, use : any) => {      
    await use();
    await userPage.logout();
    }

});

export { expect } from '@playwright/test';

