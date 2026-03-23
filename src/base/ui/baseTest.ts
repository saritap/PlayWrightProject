import { test as base, expect } from '@playwright/test';
import { LoginPage } from '../../pages/ui/loginPage';
import { CampaignPage } from '../../pages/ui/campaignPage';
import { LoginAPI } from '../../pages/api/loginAPI';
import { UserProfilePage } from '../../pages/ui/UserProfilePage';

type Fixtures = {
  loginPage: LoginPage;
  campaignPage: CampaignPage;
  userProfilePage: UserProfilePage;
  token: string;
};

export const test = base.extend<Fixtures>({
  
  loginPage: async ({ page }, use) => {
    await use(new LoginPage(page));
  },
 
    campaignPage: async ({ page }, use) => {  
    await use(new CampaignPage(page));
    },

    //Gowri
    userProfilePage: async ({ page }, use) => {  
    await use(new UserProfilePage(page));
    },
    
     token: async ({ request }, use) => {
    const loginAPI = new LoginAPI(request);
    const token = await loginAPI.loginValid(); //dynamic token
    await use(token);
  },
});
export { expect };