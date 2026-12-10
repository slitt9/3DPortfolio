import { defineConfig } from "@playwright/test";

export default defineConfig({
  testDir: "./tests",
  fullyParallel: false,
  use: { baseURL: "http://127.0.0.1:5174", channel: process.platform === "win32" ? "msedge" : undefined },
  webServer: {
    command: "npm run dev -- --host 127.0.0.1 --port 5174 --strictPort",
    url: "http://127.0.0.1:5174",
    reuseExistingServer: false,
    env: {
      VITE_APP_EMAILJS_PUBLIC_KEY: "test-public",
      VITE_APP_EMAILJS_SERVICE_ID: "test-service",
      VITE_APP_EMAILJS_TEMPLATE_ID: "test-template",
    },
  },
});
