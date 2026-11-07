import {defineConfig} from "@playwright/test";
import {fileURLToPath} from "node:url";
export default defineConfig({testDir:"./tests",outputDir:"./test-results",workers:1,reporter:"list",
 use:{baseURL:"http://127.0.0.1:5187",browserName:"chromium",viewport:{width:1440,height:1000},trace:"retain-on-failure"},
 webServer:{command:"npm run design:brochure:preview -- --port 5187 --strictPort",cwd:fileURLToPath(new URL("../../",import.meta.url)),url:"http://127.0.0.1:5187",reuseExistingServer:false,timeout:30000}});
