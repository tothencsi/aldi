import { BrowserService } from "../Core/BrowserService";
import { BasePage } from "./BasePage";

export class MyAccount extends BasePage
{
    private readonly _accountIcon = "//img[@alt='Bejelentkezett felhasználó']";

    async LoggedInIconVisible()
    {
        await this._browserservice.IsVisible(this._accountIcon);
    }
}