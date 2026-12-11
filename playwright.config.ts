import { defineConfig } from '@playwright/test';

const baseURL = 'http://127.0.0.1:4200';

export default defineConfig({
  testDir: './e2e',
  use: { baseURL, channel: process.env.PLAYWRIGHT_CHROMIUM_CHANNEL },
  webServer: {
    command: 'npm start -- --host 127.0.0.1',
    url: baseURL,
  },
});
