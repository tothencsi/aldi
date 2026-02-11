import * as fs from 'fs';
import * as path from 'path';
import { BrowserType } from "./BrowserFactory";

export class Configuration
{
    static BrowserType : BrowserType;

    static filename: string = '../appsettings.json';

    constructor() {
        const fullPath = path.join(__dirname, Configuration.filename);
        const raw = fs.readFileSync(fullPath, 'utf-8');
        const json = JSON.parse(raw);

        let browserinJson = json.Browser;

        if (browserinJson in BrowserType) {
            Configuration.BrowserType = BrowserType[browserinJson as keyof typeof BrowserType];}
    }
}