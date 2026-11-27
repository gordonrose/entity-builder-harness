import { defineConfig } from "@playwright/test";
export default defineConfig({
  testDir: "./tests",
  outputDir: "./.cache/test-results",
  fullyParallel: true,
  // Startup shares a bounded CPU/memory scope with the dev server; individual
  // interaction assertions retain their own (usually much shorter) deadlines.
  timeout: 90000,
  workers: process.env.CI ? 2 : 1,
  reporter: "list",
  // Full DOM/network recording is opt-in with --trace for a targeted diagnosis.
  use: { baseURL: "http://127.0.0.1:5178", browserName: "chromium", viewport: {width:1440,height:1000}, trace:"off", actionTimeout:10000 },
  webServer: { command: "npm run dev -- --port 5178 --strictPort", url:"http://127.0.0.1:5178", reuseExistingServer:false, timeout:30000 },
});

