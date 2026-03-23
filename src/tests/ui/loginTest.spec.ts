import { test, expect } from '../../base/ui/baseTest';
import { testData } from '../../Data/testData';
import { logger } from '../../util/logger';

    test("Login with valid credentials", async ({ loginPage }) => {
        logger.info("Starting login test with valid credentials");
        const username = process.env.APP_USERNAME || '';
        const password = process.env.APP_PASSWORD || '';
         console.log("username:", username);
        console.log("password:", password);
        await loginPage.navigateTo(testData.url);
        await loginPage.login(username, password);
        await loginPage.verifyCampaignsText(testData.campaignPageLabel);
        await loginPage.takeScreenshot('login-successful');
        logger.info("Login test with valid credentials completed successfully");
    });

    //Gowri
    test("Login with valid credentials and Logout", async ({ loginPage, userProfilePage }) => {
        logger.info("Starting login test with valid credentials");
        const username = process.env.APP_USERNAME || '';
        const password = process.env.APP_PASSWORD || '';
        await loginPage.navigateTo(testData.url);
        await loginPage.login(username, password);
        await loginPage.verifyCampaignsText(testData.campaignPageLabel);
        logger.info('Login successful with valid user')

        await userProfilePage.logout()
        expect(await loginPage.getLoginHeader()).toBe('Sign In')
        logger.info('Logout successful for valid user')

        await loginPage.takeScreenshot('login-successful');
        logger.info("Login test with valid credentials and Logout completed successfully");
    });

    test("Login with invalid credentials", async ({ loginPage,page }) => {
       logger.info("Starting login test with invalid credentials");
        await loginPage.navigateTo(testData.url);      
        await loginPage.login(testData.invalidUsername, testData.invalidPassword);
        await loginPage.takeScreenshot('login-failed'); 
        logger.info("Login test with invalid credentials completed successfully");
    
    });

     

 

