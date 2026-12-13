import type { StorybookConfig } from "@storybook/react-vite";
import { readdirSync, readFileSync } from "node:fs";
import { fileURLToPath } from "node:url";

import type { InlineConfig } from "vite";

// Storybook's `determinate-ui.config.ts`, as a site's, and the Shiki
// grammars it imports.
const siteConfig = fileURLToPath(
  new URL("./determinate-ui.config.ts", import.meta.url),
);
const shikiLangs = [
  ...readFileSync(siteConfig, "utf8").matchAll(
    /from "(@shikijs\/langs\/[\w-]+)"/g,
  ),
].map((match) => match[1]!);

// Pre-bundle every Base UI part, the grammars, and next-themes. Bundling one late reloads the page, which
// fails tests and loads React twice.
const src = fileURLToPath(new URL("../src", import.meta.url));
const baseUIParts = [
  ...new Set(
    readdirSync(src, { recursive: true, encoding: "utf8" })
      .filter((file) => /\.tsx?$/.test(file))
      .flatMap((file) => [
        ...readFileSync(`${src}/${file}`, "utf8").matchAll(
          /from "(@base-ui\/react\/[\w-]+)"/g,
        ),
      ])
      .map((match) => match[1]!),
  ),
];

const config: StorybookConfig = {
  stories: [
    "./*.mdx",
    "../src/**/*.mdx",
    "../src/**/*.stories.@(js|jsx|mjs|ts|tsx)",
  ],
  features: {
    sidebarOnboardingChecklist: false,
  },
  // Files served as they are: the logo, for the sidebar's brand.
  staticDirs: ["./public"],
  addons: [
    "@storybook/addon-a11y",
    "@storybook/addon-docs",
    "@storybook/addon-vitest",
  ],
  framework: {
    name: "@storybook/react-vite",
    options: {
      strictMode: true,
    },
  },
  viteFinal: async (config) => {
    const { mergeConfig } = await import("vite");
    const { default: stylex } = await import("@stylexjs/unplugin");
    const { default: determinateUI } = await import("../src/vite");

    return mergeConfig<InlineConfig, InlineConfig>(config, {
      plugins: [stylex.vite(), determinateUI({ configFile: siteConfig })],
      optimizeDeps: {
        include: [...shikiLangs, ...baseUIParts, "next-themes"],
      },
      server: {
        // Tokens first, or a constant like `media.sm` can be read too early.
        warmup: {
          clientFiles: ["./src/theme/*.stylex.ts"],
        },
        watch: {
          ignored: ["**/.direnv/**/*", "**/.jj/**/*", "**/node_modules/**/*"],
        },
      },
    });
  },
  core: {
    builder: "@storybook/builder-vite",
    disableWhatsNewNotifications: true,
  },
};

export default config;
