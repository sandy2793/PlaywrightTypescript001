import { APIRequestContext, APIResponse } from "@playwright/test"

type RequestOptions = {
    headers?: Record<string, string>;
    body?: any;
    queryParams?: Record<string, string>;
    pathParams?: Record<string, string>;
};

export class ApiUtils {
    
    private static request:APIRequestContext;
    private static response:APIResponse;

    static async getRsponse(
        request:APIRequestContext, 
        method: string, 
        url:string, 
        options:RequestOptions
    ) : Promise<APIResponse> {
        this.request = request;
        let finalUrl = url;
        if (options.pathParams) {
            for (const [key, value] of Object.entries(options.pathParams)) {
                finalUrl = finalUrl.replace(`{${key}}`, encodeURIComponent(value));
            }
        }
        const requestParams: any = {
            headers: options.headers || {},
            data: options.body || undefined,
        };
        if (options.queryParams) {
            requestParams.params = options.queryParams;
        }
        this.response = await this.request.fetch(finalUrl, {
            method: method,
            ...requestParams
        });
        return this.response;
    }

    static getResponseStatusCode(): number {
        return this.response.status();
    }

    static async getResponseBody(): Promise<any> {
        return await this.response.json();
    }   
    
}