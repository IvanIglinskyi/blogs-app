import { defineConfig } from "@playwright/test"
import dotenv from "dotenv"

// Load .env.test in CI, otherwise .env.local
dotenv.config({ path: process.env.CI ? ".env.test" : ".env.local", quiet: true })

const baseURL = process.env.BASE_URL ?? "http://localhost:3000"

export default defineConfig({
  testDir: "./tests",
  // tests share the same database, so they can not be run in parallel
  workers: 1,
  forbidOnly: !!process.env.CI,
  reporter: process.env.CI ? "html" : "list",
  use: {
    baseURL,
    trace: "retain-on-failure",
  },
  webServer: {
    // У CI тестуємо зібраний застосунок: next dev нестабільний для e2e (ліниві компіляції, dev-валідація)
    command: process.env.CI ? "npm run build && npm run start" : "npm run dev",
    url: baseURL,
    reuseExistingServer: !process.env.CI,
    timeout: 300_000,
    env: {
      ...(process.env as Record<string, string>),
      // тестові ендпоінти (/api/testing/*) вимкнені в production без цього прапорця
      ENABLE_TEST_API: "true",
      // Auth.js у production не довіряє localhost без цього
      AUTH_TRUST_HOST: "true",
    },
  },
})