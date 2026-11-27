import { defineConfig } from "@playwright/test";
export default defineConfig({
  testIgnore:'**/bundles.spec.ts',
  testDir: "./tests",
  outputDir: "./test-results",
  fullyParallel: true,
  workers: process.env.CI ? 2 : 1,
  reporter: "list",
  use: { baseURL: "http://127.0.0.1:5178", browserName: "chromium", viewport: {width:1440,height:1000}, trace:"retain-on-failure" },
  webServer: { command: "npm run dev -- --port 5178 --strictPort", url:"http://127.0.0.1:5178", reuseExistingServer:false, timeout:30000 },
});

