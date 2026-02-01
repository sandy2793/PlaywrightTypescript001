import { Page } from "@playwright/test";
import { PageUtils } from "../utils/page.utils";
import { BasePage } from "./base.page";

export class ContactListPage extends BasePage {

    readonly contactList_hdr = this.page.locator("//h1[text()='Contact List']");
    readonly addNewContact_btn = this.page.locator('button#addNewContact');

    constructor(page:Page) {
        super(page);
    }

    async isContactListHeaderVisible(): Promise<boolean> {
        return await PageUtils.isElementVisible(this.contactList_hdr);
    }

    async isaddNewContactButtonVisible(): Promise<boolean> {
        return await PageUtils.isElementVisible(this.addNewContact_btn);
    }

    async clickAddNewContact() {
        await PageUtils.click(this.addNewContact_btn);
    }  

}