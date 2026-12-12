import path from "node:path";
import { fileURLToPath } from "node:url";

import { playwright } from "@vitest/browser-playwright";
import { defineConfig } from "vitest/config";

import { storybookTest } from "@storybook/addon-vitest/vitest-plugin";

const dirname =
  typeof __dirname !== "undefined"
    ? __dirname
    : path.dirname(fileURLToPath(import.meta.url));

export default defineConfig({
  test: {
    projects: [
      {
        extends: true,
        plugins: [
          storybookTest({ configDir: path.join(dirname, ".storybook") }),
        ],
        test: {
          name: "storybook",
          browser: {
            enabled: true,
            headless: true,
            // The dev shell's Chromium, or PLAYWRIGHT_CHANNEL=chrome.
            provider: playwright({
              launchOptions: { channel: process.env.PLAYWRIGHT_CHANNEL },
            }),
            instances: [{ browser: "chromium" }],
          },
        },
      },
    ],
  },
});
