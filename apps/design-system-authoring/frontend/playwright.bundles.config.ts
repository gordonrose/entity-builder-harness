import {defineConfig} from '@playwright/test';
export default defineConfig({testDir:'./tests',testMatch:'bundles.spec.ts',outputDir:'./test-results/bundles',timeout:60000,workers:1,reporter:'list',use:{baseURL:'http://127.0.0.1:5193',browserName:'chromium',viewport:{width:1440,height:1000},trace:'retain-on-failure',actionTimeout:15000},webServer:[
 {command:'npm run design:dev -- --port 5193 --strictPort',url:'http://127.0.0.1:5193',cwd:'../..',reuseExistingServer:false,timeout:30000},
 {command:'npm run design:brochure:dev -- --port 5194 --strictPort',url:'http://127.0.0.1:5194',cwd:'../..',reuseExistingServer:false,timeout:30000},
]});
