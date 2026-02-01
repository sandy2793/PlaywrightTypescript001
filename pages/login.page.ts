import { Page } from "@playwright/test";
import { BasePage } from "./base.page";
import { PageUtils } from "../utils/page.utils";

export class LoginPage extends BasePage {
    readonly validationError_msg = this.page.locator('span#error');
    readonly username_tb = this.page.locator('input#email');
    readonly password_tb = this.page.locator('input#password');
    readonly submit_btn = this.page.locator('button#submit');
    readonly signup_btn = this.page.locator('button#signup');

    constructor(page:Page) {
        super(page);
    }

    readonly getValidationErrorMessage = async (): Promise<string> => {
        return await PageUtils.getInnerText(this.validationError_msg);
    }

    async enterUsername(username: string) {
        await PageUtils.typeText(this.username_tb, username);
    }

    async enterPassword(password: string) {
        await PageUtils.typeText(this.password_tb, password);
    }

    async clickSubmit() {
        await PageUtils.click(this.submit_btn);
    }

    async clickSignup() {
        await PageUtils.click(this.signup_btn);
    }

    async login(username: string, password: string) {
        await this.enterUsername(username);
        await this.enterPassword(password);
        await this.clickSubmit();
    }
}