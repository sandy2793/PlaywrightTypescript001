import { Locator, Page } from "@playwright/test";
import { customConfig } from "../playwright.config.js";

export class PageUtils {

    static defaultValue = { timeout: customConfig.defaultTimeout };

    static async waitForTimeout(timeout: number) {
        return new Promise((resolve) => setTimeout(resolve, timeout));
    }

    public static async launchUrl(page:Page, url: string) {
        try {
            await page.goto(url);
        } catch (error) {
            console.log(`Failed to launch URL ${url}: ${error}`);
        }
    }

    static async getPageTitle(page: Page): Promise<string> {
        try {
            return await page.title();
        } catch (error) {
            console.log(`Failed to get page title: ${error}`);
            return '';
        }
    }

    static async getPageURL(page: Page): Promise<string> {
        try {
            return page.url();
        } catch (error) {
            console.log(`Failed to get page URL: ${error}`);
            return '';
        }
    }

    static async refreshPage(page: Page) {
        try {
            await page.reload();
        } catch (error) {
            console.log(`Failed to refresh page: ${error}`);
        }
    }

    static async goBack(page: Page) {
        try {
            await page.goBack();
        } catch (error) {
            console.log(`Failed to navigate back: ${error}`);
        }
    }

    static async goForward(page: Page) {
        try {
            await page.goForward();
        } catch (error) {
            console.log(`Failed to navigate forward: ${error}`);
        }
    }
    
    static async getLocatorWithValue(page: Page, locatorValue: string): Promise<Locator> {
        try {
            return page.locator(locatorValue);
        } catch (error) {
            console.log(`Failed to get locator for value ${locatorValue}: ${error}`);
            return page.locator('');
        }
    }

    private static async highlightElement(locator: Locator) {
        if (!customConfig.highlightElements) return;
        try {
            await locator.evaluate((element) => {
                const originalStyle = element.style.boxShadow;
                element.style.boxShadow = '0 0 0 3px red';
                setTimeout(() => {
                    element.style.boxShadow = originalStyle;
                }, 1000);
            });
        } catch (error) {
            console.log(`Failed to highlight element: ${error}`);
        }
    }

    static async waitForVisibility(locator: Locator,
        options?: { timeout?: number }) {
        const mergedOptions = { ...this.defaultValue, ...options };
        try {
            await locator.waitFor({ state: 'visible', timeout: mergedOptions.timeout });
        }
        catch (error) {
            console.log(`Locator not visible after ${options?.timeout} ms: ${error}`);
        }
    }

    static async waitForInvisibility(locator: Locator,
        options?: { timeout?: number }) {
        const mergedOptions = { ...this.defaultValue, ...options };
        try {
            await locator.waitFor({ state: 'hidden', timeout: mergedOptions.timeout });
        }
        catch (error) {
            console.log(`Locator not hidden after ${options?.timeout} ms: ${error}`);
        }
    }

    static async getLocator(locator: Locator,
        options?: { timeout?: number }): Promise<Locator> {
        await this.waitForVisibility(locator, options);
        await this.highlightElement(locator);
        return locator;
    }


    static async click(locator: Locator,
        options?: { timeout?: number }) {
        try {
            await (await this.getLocator(locator, options)).click();
        } catch (error) {
            console.log(`Failed to click on locator: ${error}`);
        }
    }

    static async typeText(locator: Locator, text: string,
        options?: { timeout?: number }) {
        try {
            await (await this.getLocator(locator, options)).fill(text);
        } catch (error) {
            console.log(`Failed to type text into locator: ${error}`);
        }
    }

    static async clearText(locator: Locator,
        options?: { timeout?: number }) {
        try {
            await (await this.getLocator(locator, options)).clear();
        } catch (error) {
            console.log(`Failed to clear text from locator: ${error}`);
        }
    }

    static async check(locator: Locator,
        options?: { timeout?: number }) {
        try {
            await (await this.getLocator(locator, options)).check();
        } catch (error) {
            console.log(`Failed to check locator: ${error}`);
        }
    };

    static async getInnerText(locator: Locator,
        options?: { timeout?: number }): Promise<string> {
        try {
            return await (await this.getLocator(locator, options)).innerText();
        } catch (error) {
            console.log(`Failed to get text from locator: ${error}`);
            return '';
        }
    }

    static async getAllInnerText(locator: Locator,
        options?: { timeout?: number }): Promise<string[]> {
        try {
            return await (await this.getLocator(locator, options)).allInnerTexts();
        } catch (error) {
            console.log(`Failed to get all inner texts from locator: ${error}`);
            return [];
        }
    }

    static async getText(locator: Locator,
        options?: { timeout?: number }): Promise<string> {
        try {
            return await (await this.getLocator(locator, options)).textContent() || '';
        } catch (error) {
            console.log(`Failed to get text from locator: ${error}`);
            return '';
        }
    }

    static async getAllText(locator: Locator,
        options?: { timeout?: number }): Promise<string[]> {
        try {
            return await (await this.getLocator(locator, options)).allTextContents();
        } catch (error) {
            console.log(`Failed to get all text contents from locator: ${error}`);
            return [];
        }
    }

    static async getAttribute(locator: Locator, attributeName: string,
        options?: { timeout?: number }): Promise<string | null> {
        try {
            return await (await this.getLocator(locator, options)).getAttribute(attributeName);
        } catch (error) {
            console.log(`Failed to get attribute from locator: ${error}`);
            return null;
        }
    }

    static async isElementVisible(locator: Locator,
        options?: { timeout?: number }): Promise<boolean> {
        try {
            return (await this.getLocator(locator, options)).isVisible();
        } catch (error) {
            return false;
        }
    }

    static async isElementHidden(locator: Locator,
        options?: { timeout?: number }): Promise<boolean> {
        try {
            return (await this.getLocator(locator, options)).isHidden();
        } catch (error) {
            return false;
        }   
    }

    static async isElementDisabled(locator: Locator,
        options?: { timeout?: number }): Promise<boolean> {
        try {
            return (await this.getLocator(locator, options)).isDisabled();
        } catch (error) {
            return false;
        }
    }

    static async isElementEnabled(locator: Locator,
        options?: { timeout?: number }): Promise<boolean> {
        try {
            return (await this.getLocator(locator, options)).isEnabled();
        } catch (error) {
            return false;
        }   
    }

    static async isElementSelected(locator: Locator,
        options?: { timeout?: number }): Promise<boolean> {
        try {
            return (await this.getLocator(locator, options)).isChecked();   
        } catch (error) {
            return false;
        }
    }

    static async isElementEditable(locator: Locator,
        options?: { timeout?: number }): Promise<boolean> {
        try {
            return (await this.getLocator(locator, options)).isEditable();
        } catch (error) {
            return false;
        }
    }

    static async isElementInnerTextEqual(locator: Locator, expectedText: string,
        options?: { timeout?: number }): Promise<boolean> {
        try {
            const actualText = await this.getInnerText(locator, options);
            return actualText === expectedText;
        } catch (error) {
            console.log(`Failed to check if element text equals expected text: ${error}`);
            return false;
        }
    }

    static async isElementInnerTextContain(locator: Locator, expectedText: string,
        options?: { timeout?: number }): Promise<boolean> {
        try {
            const actualText = await this.getInnerText(locator, options);
            return actualText.includes(expectedText);
        } catch (error) {
            console.log(`Failed to check if element contains text: ${error}`);
            return false;
        }
    }

    static async isElementTextEqual(locator: Locator, expectedText: string,
        options?: { timeout?: number }): Promise<boolean> {
        try {
            const actualText = await this.getText(locator, options);
            return actualText === expectedText;
        } catch (error) {
            console.log(`Failed to check if element text equals expected text: ${error}`);
            return false;
        }
    }

    static async isElementTextContain(locator: Locator, expectedText: string,
        options?: { timeout?: number }): Promise<boolean> {
        try {
            const actualText = await this.getText(locator, options);
            return actualText.includes(expectedText);
        } catch (error) {
            console.log(`Failed to check if element contains text: ${error}`);
            return false;
        }
    }

    static async isElementAttributeEqual(locator: Locator, attributeName: string, expectedValue: string,
        options?: { timeout?: number }): Promise<boolean> {
        try {
            const actualValue = await this.getAttribute(locator, attributeName, options);
            return actualValue === expectedValue;
        } catch (error) {
            console.log(`Failed to check if element attribute equals expected value: ${error}`);
            return false;
        }
    }

    static async isElementAttributeContain(locator: Locator, attributeName: string, expectedValue: string,
        options?: { timeout?: number }): Promise<boolean> {
        try {
            const actualValue = await this.getAttribute(locator, attributeName, options);
            return actualValue !== null && actualValue.includes(expectedValue);
        } catch (error) {
            console.log(`Failed to check if element attribute contains expected value: ${error}`);
            return false;
        }
    }

    static async hover(locator: Locator,
        options?: { timeout?: number }) {
        try {
            await (await this.getLocator(locator, options)).hover();
        } catch (error) {
            console.log(`Failed to hover over locator: ${error}`);
        }
    }

    static async doubleClick(locator: Locator,
        options?: { timeout?: number }) {
        try {
            await (await this.getLocator(locator, options)).dblclick();
        } catch (error) {
            console.log(`Failed to double click on locator: ${error}`);
        }
    }

    static async rightClick(locator: Locator,
        options?: { timeout?: number }) {
        try {
            await (await this.getLocator(locator, options)).click({ button: 'right' });
        } catch (error) {
            console.log(`Failed to right click on locator: ${error}`);
        }
    }

    static async scrollIntoViewIfNeeded(locator: Locator,
        options?: { timeout?: number }) {
        try {
            await (await this.getLocator(locator, options)).scrollIntoViewIfNeeded();
        } catch (error) {
            console.log(`Failed to scroll locator into view: ${error}`);
        }
    }

    static async selectOptionByValue(locator: Locator, value: string,
        options?: { timeout?: number }) {
        try {
            await (await this.getLocator(locator, options)).selectOption({ value });
        } catch (error) {
            console.log(`Failed to select option by value: ${error}`);
        }
    }

    static async selectOptionByLabel(locator: Locator, label: string,
        options?: { timeout?: number }) {
        try {
            await (await this.getLocator(locator, options)).selectOption({ label });
        } catch (error) {
            console.log(`Failed to select option by label: ${error}`);
        }
    }

    static async selectOptionByIndex(locator: Locator, index: number,
        options?: { timeout?: number }) {
        try {
            await (await this.getLocator(locator, options)).selectOption({ index });
        } catch (error) {
            console.log(`Failed to select option by index: ${error}`);
        }
    }

    

    static async pressKey(locator: Locator, key: string,
        options?: { timeout?: number }) {
        try {
            await (await this.getLocator(locator, options)).press(key);
        } catch (error) {
            console.log(`Failed to press key on locator: ${error}`);
        }
    }

    static async clearAndTypeText(locator: Locator, text: string,
        options?: { timeout?: number }) {
        const loc = await this.getLocator(locator, options);
        await this.clearText(loc, options);
        await this.typeText(loc, text, options);
    }

    static async getCountOfLocator(locator: Locator,
        options?: { timeout?: number }): Promise<number> {
        try {   
            return (await this.getLocator(locator, options)).count();
        }
        catch (error) {
            console.log(`Failed to get count of locator: ${error}`);
            return 0;
        }
    }

    static async getLocatorIndexFromList(locator: Locator, index: number,
        options?: { timeout?: number }): Promise<Locator> {
        try {
            return (await this.getLocator(locator, options)).nth(index);
        }
        catch (error) {
            console.log(`Failed to get locator from list by index: ${error}`);
            return locator.nth(-1);
        }   
    }

    static async getIndedxOfOptionMatchInList(locator: Locator, option: string,
        options?: { timeout?: number }): Promise<number> {
        try {
            const count = await this.getCountOfLocator(locator, options);
            for (let i = 0; i < count; i++) {
                const loc = await this.getLocatorIndexFromList(locator, i, options);
                if (await this.isElementInnerTextEqual(loc, option, options)) {
                    return i;
                }
            }
            return -1;
        }
        catch (error) {
            console.log(`Failed to get index of locator in list: ${error}`);
            return -1;
        }
    }

    static async getIndedxOfOptionContainInList(locator: Locator, option: string,
        options?: { timeout?: number }): Promise<number> {
        try {   
            const count = await this.getCountOfLocator(locator, options);
            for (let i = 0; i < count; i++) {
                const loc = await this.getLocatorIndexFromList(locator, i, options);
                if (await this.isElementInnerTextContain(loc, option, options)) {
                    return i;
                }
            }
            return -1;
        }
        catch (error) {
            console.log(`Failed to get index of locator in list: ${error}`);
            return -1;
        }   
    }

    static async clickOptionByTextMatchFromList(locator: Locator, option: string,
        options?: { timeout?: number }) {
        try {
            const index = await this.getIndedxOfOptionMatchInList(locator, option, options);
            if (index !== -1) {
                const loc = await this.getLocatorIndexFromList(locator, index, options);
                await this.click(loc, options);
            } else {
                console.log(`Option with text "${option}" not found in the list.`);
            }
        }
        catch (error) {
            console.log(`Failed to click option by text from list: ${error}`);
        }
    }

    static async clickOptionByTextContainFromList(locator: Locator, option: string,
        options?: { timeout?: number }) {
        try {
            const index = await this.getIndedxOfOptionContainInList(locator, option, options);
            if (index !== -1) {
                const loc = await this.getLocatorIndexFromList(locator, index, options);
                await this.click(loc, options);
            } else {
                console.log(`Option with text "${option}" not found in the list.`);
            }
        }
        catch (error) {
            console.log(`Failed to click option by text contain from list: ${error}`);
        }
    }

}