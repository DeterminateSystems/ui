import type { StorybookConfig } from "@storybook/react-vite";
import { fileURLToPath } from "node:url";

import type { InlineConfig } from "vite";

const config: StorybookConfig = {
  stories: [
    // The accessory pages, like the colour palette: Docs pages, not stories,
    // so Chromatic doesn't snapshot them.
    "./*.mdx",
    "../src/**/*.mdx",
    "../src/**/*.stories.@(js|jsx|mjs|ts|tsx)",
  ],
  features: {
    // Storybook's own "Get started" checklist, atop the sidebar.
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
      // Compiles StyleX in the stories and the components, as the Rollup
      // build does for the package, so Storybook needs no build of `lib/`.
      plugins: [
        stylex.vite(),
        // The library's config, as a site's: the languages the samples use.
        determinateUI({
          configFile: fileURLToPath(
            new URL("./determinate-ui.config.ts", import.meta.url),
          ),
        }),
      ],
      server: {
        // StyleX's dev stylesheet is built from the files compiled so far.
        // Compile the tokens first, or a component's `media.sm` can be
        // asked for before its constant is known, and the whole sheet fails.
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
    // No "what's new" pop-up after each Storybook release.
    disableWhatsNewNotifications: true,
  },
};

export default config;
