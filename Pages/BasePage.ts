import { BrowserService } from "../Core/BrowserService";

export class BasePage
{
    protected _browserservice : BrowserService;

    constructor(browserservice : BrowserService)
    {
        this._browserservice = browserservice;
    }
}