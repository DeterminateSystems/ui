import determinateUI, { type DeterminateUIOptions } from "./vite";

/*
  The Astro integration: the Vite plugin, added to Astro's Vite config, as
  `astro-expressive-code` adds Expressive Code's.

    // astro.config.mjs
    import determinateUI from "@determinate-systems/ui/astro";
    export default defineConfig({ integrations: [determinateUI()] });
*/

/** The part of Astro's setup hook this uses: typed here, so Astro isn't a dependency. */
interface SetupHook {
  updateConfig: (config: { vite: { plugins: unknown[] } }) => void;
}

export default function determinateUIAstro(options: DeterminateUIOptions = {}) {
  return {
    name: "@determinate-systems/ui",
    hooks: {
      "astro:config:setup": ({ updateConfig }: SetupHook) => {
        updateConfig({ vite: { plugins: [determinateUI(options)] } });
      },
    },
  };
}

export type { DeterminateUIOptions };
