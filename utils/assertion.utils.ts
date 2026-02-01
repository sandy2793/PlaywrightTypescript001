import { expect } from "@playwright/test";

export class AssertionUtils {

    static async verifyTrue(actual: boolean, message?: string) {
        expect(actual, message).toBeTruthy();
    }

    static async verifyFalse(actual: boolean, message?: string) {
        expect(actual, message).toBeFalsy();
    }

    static async verifyEqual(actual: any, expected: any, message?: string) {
        expect(actual, message).toEqual(expected);
    }   

    static async verifyNotEqual(actual: any, expected: any, message?: string) {
        expect(actual, message).not.toEqual(expected);
    }

    static async verifyContains(actual: string, expectedSubstring: string, message?: string) {
        expect(actual, message).toContain(expectedSubstring);
    }

    static async verifyNotContains(actual: string, expectedSubstring: string, message?: string) {
        expect(actual, message).not.toContain(expectedSubstring);
    }

    static async verifyNull(actual: any, message?: string) {
        expect(actual, message).toBeNull();
    }

    static async verifyNotNull(actual: any, message?: string) {
        expect(actual, message).not.toBeNull();
    }

    static async softVerifyTrue(actual: boolean, message?: string) {
        expect.soft(actual, message).toBeTruthy();
    }

    static async softVerifyFalse(actual: boolean, message?: string) {
        expect.soft(actual, message).toBeFalsy();
    }

    static async softVerifyEqual(actual: any, expected: any, message?: string) {
        expect.soft(actual, message).toEqual(expected);
    }

    static async softVerifyNotEqual(actual: any, expected: any, message?: string) {
        expect.soft(actual, message).not.toEqual(expected);
    }

    static async softVerifyContains(actual: string, expectedSubstring: string, message?: string) {
        expect.soft(actual, message).toContain(expectedSubstring);
    }

    static async softVerifyNotContains(actual: string, expectedSubstring: string, message?: string) {
        expect.soft(actual, message).not.toContain(expectedSubstring);
    }

    static async softVerifyNull(actual: any, message?: string) {
        expect.soft(actual, message).toBeNull();
    }

    static async softVerifyNotNull(actual: any, message?: string) {
        expect.soft(actual, message).not.toBeNull();
    }

}