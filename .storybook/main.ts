import type { StorybookConfig } from "@storybook/react-vite";
import { readdirSync, readFileSync } from "node:fs";
import { fileURLToPath } from "node:url";

import type { InlineConfig } from "vite";

import remarkCodeBlocks from "../src/mdx";

// Storybook's highlighter config, as a site's.
const siteConfig = fileURLToPath(
  new URL("./determinate-ui.config.ts", import.meta.url),
);

// The grammars the highlighter and the config import.
const shikiLangs = [
  ...new Set(
    [
      siteConfig,
      fileURLToPath(
        new URL("../src/Highlight/highlighter.ts", import.meta.url),
      ),
    ]
      .flatMap((file) => [
        ...readFileSync(file, "utf8").matchAll(
          /from "(@shikijs\/langs\/[\w-]+)"/g,
        ),
      ])
      .map((match) => match[1]!),
  ),
];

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
  // The tokens, then the levels smallest first, as their names sort.
  storySorts: [
    {
      order: [
        "Tokens",
        "Atoms",
        "Layout",
        "Molecules",
        "Organisms",
        "Templates",
      ],
    },
  ],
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
    const { default: mdx } = await import("@mdx-js/rollup");

    return mergeConfig<InlineConfig, InlineConfig>(config, {
      plugins: [
        stylex.vite(),
        determinateUI({ configFile: siteConfig }),
        // `MdxCodeBlock`'s samples, compiled as a Vite site compiles MDX.
        {
          enforce: "pre",
          ...mdx({
            include: "**/MdxCodeBlock/fences/*.md",
            remarkPlugins: [remarkCodeBlocks],
          }),
        },
      ],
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
