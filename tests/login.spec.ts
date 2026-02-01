import {test} from "../fixtures/custom.fixture.js";
import loginData from "../data/login.json";
import { PageUtils } from "../utils/page.utils.js";

let userCred = { email: '', password: '' }
test.describe('Login', () => {
    test.beforeEach(async ({page}) => {
        console.log('Before Each - Login Tests');
        const testTitle = test.info().title;
        const parts = testTitle.split('- '); // Extract "user001" from title
        // Only extract user if format matches
        if (parts.length >= 3) {
            const userName = parts[2]; // For "Login Test - Valid Credentials - user001"
            const user = loginData[userName as keyof typeof loginData];
            if (user) {
                userCred = user;
            }
        }
        await PageUtils.launchUrl(page, process.env.portalUrl as string);
    });

    test('Login Test - Valid Credentials - user001', async ({loginPage, contactListPage}) => {
        console.log('Login Test - Valid Credentials');
        console.log('Username: '+userCred.email+', Password: '+userCred.password);
        await loginPage.login(userCred.email, userCred.password);
        const isHeaderVisible = await contactListPage.isContactListHeaderVisible();
        const isAddNewContactBtnVisible = await contactListPage.isaddNewContactButtonVisible();
        console.log('Is Contact List Header Visible: '+isHeaderVisible);
        console.log('Is Add New Contact Button Visible: '+isAddNewContactBtnVisible);
    });

    test('Login Test - Invalid Credentials', async ({loginPage}) => {
        console.log('Login Test - Invalid Credentials');
        await loginPage.login(userCred.email, userCred.password);
        const validationErrorMsg = await loginPage.getValidationErrorMessage();
        console.log('Validation Error Message: '+validationErrorMsg);
    });
});