import {test as base} from "@playwright/test";
import { LoginPage } from "../pages/login.page.js";
import { ContactListPage } from "../pages/contactList.page.js";
import { BasePage } from "../pages/base.page.js";

export const test = base.extend<{
    basePage: BasePage
    loginPage: LoginPage,
    contactListPage: ContactListPage
}>({
    basePage: async ({page}, use) => {
        const basePage = new BasePage(page);
        await use(basePage);
    },
    loginPage: async ({page}, use) => {
        const loginPage = new LoginPage(page);
        await use(loginPage);
    },
    contactListPage: async ({page}, use) => {
        const contactListPage = new ContactListPage(page);
        await use(contactListPage);
    }
});