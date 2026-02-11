import { BasePage } from "./BasePage";

export class StartPage extends BasePage
{
    private readonly _url = "https://shop.aldi.hu/";
    private readonly _signinIcon = "//span[contains(@class,'login-trigger-panel')]";
    private readonly _emailInput = "//input[@type='email']";
    private readonly _passwordInput = "//input[@type='password']";
    private readonly _bejelentkezesBtn = "//button[normalize-space()='Bejelentkezés']";
    private readonly _errorMessage = "//div[@matsnackbarlabel]"

    private readonly _cookieAcceptBtn = "//*[@id='CybotCookiebotDialogBodyLevelButtonLevelOptinAllowAll']"

    async OpenStartPage()
    {
        await this._browserservice.OpenPage(this._url);
    }

    async ClickOnSignInIcon()
    {
        await this._browserservice.Click(this._signinIcon);       
    }

    async FillInEmailForLogIn(user : string)
    {
        await this._browserservice.EnterText(this._emailInput, user);
    }

    async FillInPasswordForLogIn(password : string)
    {
        await this._browserservice.EnterText(this._passwordInput, password);
    }

    async ClickOnBejelentkezesButton()
    {
        await this._browserservice.Click(this._bejelentkezesBtn);
    }

    async LoginErrorCheck(msg : string)
    {
        await this._browserservice.HasText(this._errorMessage, msg)
    }

    async AccceptCookie()
    {
        await this._browserservice.Click(this._cookieAcceptBtn);
    }
}

