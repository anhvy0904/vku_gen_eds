import { defineConfig } from "@playwright/test";
export default defineConfig({
  testMatch: "**/*.spec.ts",
  workers: 1,
  timeout: 30000,
  expect: { timeout: 4500 },
  use: {
    baseURL: "http://127.0.0.1:4173",
    launchOptions: { executablePath: process.env.CHROMIUM },
  },
  webServer: {
    command: process.env.SLIDES_TEST
      ? "npx vite preview --host 127.0.0.1 --port 4173 --strictPort"
      : process.env.PACKAGED_TEST
        ? "npx vite preview --outDir private/preview-all --host 127.0.0.1 --port 4173 --strictPort"
        : "npm run dev -- --mode manual --host 127.0.0.1 --port 4173 --strictPort",
    port: 4173,
    reuseExistingServer: false,
  },
});
