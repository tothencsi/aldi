import { Browser, chromium, firefox } from "@playwright/test";

export enum BrowserType {
    Chrome = "chromium",
    Firefox = "firefox"
}

export class BrowserFactory
{
    static async CreateBrowser  (browser: BrowserType)
    {
        switch (browser){
            case BrowserType.Chrome:
                return await chromium.launch();
            case BrowserType.Firefox:
                return await firefox.launch();

            default:
                throw new Error(`Unsupported browser: ${browser}`);
        }
    }

}