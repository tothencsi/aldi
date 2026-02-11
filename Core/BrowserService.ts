import { BrowserFactory, BrowserType } from "./BrowserFactory";
import { Browser, BrowserContext, Page, expect } from "@playwright/test";


export class BrowserService
{    
    public _driver!: Browser;
    private _context!: BrowserContext;
    private _page!: Page;


    //BrowserService.Browser

    async CreateBrowser(browsertype : BrowserType)
    {
        this._driver = await BrowserFactory.CreateBrowser(browsertype);        
        this._context = await this._driver.newContext();
        this._page = await this._context.newPage();

    }

    async OpenPage(baseurl : string)
    {
        const page = await this._page.goto(baseurl);
        return page;

    }

    async CloseBrowser()
    {
        await this._driver.close();
    }


    //BrowserService.Elements

    getElement(locator : string) 
    {
        if (locator.startsWith("//")) 
        {
            return this._page.locator(`xpath=${locator}`);
        } 
        else 
            {
            return this._page.locator(locator);
        }
    }

    async IsVisible(locator : string)
    {
        const element = this.getElement(locator);
        await expect(element).toBeVisible();
    }

    async IsNotVisible(locator : string)
    {
        const element = this.getElement(locator);
        await expect(element).not.toBeVisible();
    }

    async HasText(locator : string, text : string)
    {   
        const element = this.getElement(locator); 
        await expect(element).toHaveText(text);   
    }

    
    async Click(locator : string)
    {

        // if (locator.includes("login-trigger-panel"))      
        //     {
        //         await this._page.locator(locator).evaluate(el => {
        //             el.dispatchEvent
        //                 (
        //                 new MouseEvent('click', { bubbles: true, cancelable: true })
        //                 );  
        //         });
        //     }
        // else
        //     {
                const element = this.getElement(locator);
                await element.click();        
        //    }
        
    }

    async EnterText(locator : string, text : string)
    {
        const element = this.getElement(locator);
        await element.fill(text); 
    }
};