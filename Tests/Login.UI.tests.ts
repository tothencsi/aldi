import { test, expect } from '@playwright/test';
import { BrowserService } from "../Core/BrowserService";
import { StartPage } from "../Pages/StartPage";
import { Configuration } from '../core/Configuration';
import { MyAccount } from '../Pages/MyAccount';

import loginTestData from '../Testdata/LoginUI.test.json'; 

let browserservice: BrowserService;
let startpage: StartPage;
let myaccount : MyAccount

test.beforeAll(async () => {       
    browserservice = new BrowserService();
    startpage = new StartPage(browserservice);
    myaccount = new MyAccount(browserservice);
});

test.afterAll(async () => {
    await browserservice.CloseBrowser();
});

test('1 - Successful login', async () => {
    await browserservice.CreateBrowser(Configuration.BrowserType);
    await startpage.OpenStartPage();
    await startpage.AccceptCookie();
    await startpage.ClickOnSignInIcon();
    await startpage.FillInEmailForLogIn(loginTestData[0].User);
    await startpage.FillInPasswordForLogIn(loginTestData[0].Password);
    await startpage.ClickOnBejelentkezesButton();
    await myaccount.LoggedInIconVisible();

});

test('2 -Invalid password', async () => {
    await browserservice.CreateBrowser(Configuration.BrowserType);
    await startpage.OpenStartPage();
    await startpage.AccceptCookie(); 
    await startpage.ClickOnSignInIcon();
    await startpage.FillInEmailForLogIn(loginTestData[1].User);
    await startpage.FillInPasswordForLogIn(loginTestData[1].Password);
    await startpage.ClickOnBejelentkezesButton();
    await startpage.LoginErrorCheck('Hibás felhasználónév vagy jelszó')

});
