import { defineConfig } from "@playwright/test";

const port = 4173;

export default defineConfig({
  testDir: "tests/e2e",
  fullyParallel: true,
  workers: 4,
  timeout: 20000,
  use: { baseURL: `http://localhost:${port}/alorecs/` },
  webServer: { command: `node tests/e2e/serve.mjs ${port}`, port, reuseExistingServer: false },
});
