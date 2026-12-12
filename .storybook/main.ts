import type { StorybookConfig } from "@storybook/react-vite";
import { readdirSync, readFileSync } from "node:fs";
import { fileURLToPath } from "node:url";

import type { InlineConfig } from "vite";

const siteConfig = fileURLToPath(
  new URL("./determinate-ui.config.ts", import.meta.url),
);

// The Shiki grammars the config imports. Vite only meets them once a story
// loads, then bundles them and reloads the page, which fails any test file
// loading at that moment. Bundled up front, they're there from the start.
const shikiLangs = [
  ...readFileSync(siteConfig, "utf8").matchAll(
    /from "(@shikijs\/langs\/[\w-]+)"/g,
  ),
].map((match) => match[1]);

// So too Base UI's parts: the components import each on its own entry
// (`@base-ui/react/field`), and a part only one story uses is otherwise met
// late, with the same reload, and two copies of React after it.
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
    // The accessory pages, like the color palette: Docs pages, not stories,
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
        determinateUI({ configFile: siteConfig }),
      ],
      optimizeDeps: {
        // And Expressive Code, which only its stories import.
        include: [
          ...shikiLangs,
          ...baseUIParts,
          "expressive-code",
          "hast-util-to-html",
        ],
      },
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
