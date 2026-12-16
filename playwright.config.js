// Set CHROME_PATH to use a Chrome that is already installed; otherwise run: npx playwright install chromium
const { defineConfig } = require('@playwright/test');
module.exports = defineConfig({
  testDir: './tests',
  timeout: 60_000,
  workers: 2,
  use: {
    baseURL: 'http://localhost:3000/',
    viewport: { width: 1440, height: 900 },
    launchOptions: process.env.CHROME_PATH ? { executablePath: process.env.CHROME_PATH, args: ['--no-sandbox'] } : {},
  },
  webServer: { command: 'npm run dev', url: 'http://localhost:3000/', reuseExistingServer: true },
});
