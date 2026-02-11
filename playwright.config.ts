import { defineConfig, devices } from '@playwright/test';
import { Configuration } from './core/Configuration';

const config = new Configuration();

export default defineConfig({
    testDir: './Tests',  
    testMatch: '*.tests.ts',
    timeout: 30_000,
    use: {
        headless : false,
        viewport: null,
        baseURL: 'https://aldi.endpoints.hu',
    },
    projects: [
        {
            name: 'ui-tests',   
            use: { browserName: Configuration.BrowserType }, 
            testMatch: '*.UI.tests.ts',
        },
        {   
            testMatch: '*.API.tests.ts',
        },
    ],
    reporter: [
        ['html', { outputFolder: './output' }],
        ['junit', { outputFile: './output/results.xml' }]
    ],
    
});
  