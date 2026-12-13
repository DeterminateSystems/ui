import { existsSync } from "node:fs";
import path from "node:path";

import type { Plugin } from "vite";

/*
  The Vite plugin that gives the library a site's config. It points the
  library's config import at `determinate-ui.config.ts`, from the
  project's root: the languages `Highlight` knows are settled when the site
  builds, and nothing is registered as a page runs. Without the plugin or a
  config file, the import is the package's empty config, and the built-in
  languages are all there is.

    // vite.config.ts
    import determinateUI from "@determinate-systems/ui/vite";
    export default defineConfig({ plugins: [determinateUI()] });
*/

const MODULE = "@determinate-systems/ui/site-config";
const PACKAGE = "@determinate-systems/ui";

const CONFIG_FILES = [
  "determinate-ui.config.ts",
  "determinate-ui.config.mts",
  "determinate-ui.config.js",
  "determinate-ui.config.mjs",
];

export interface DeterminateUIOptions {
  /** The config file, if not `determinate-ui.config.ts` at the root. */
  configFile?: string;
}

export default function determinateUI(
  options: DeterminateUIOptions = {},
): Plugin {
  let file: string | undefined;

  return {
    name: PACKAGE,
    enforce: "pre",

    // Vite compiles the library, rather than pre-bundling it in the browser
    // or leaving it to Node on the server, so the config import reaches
    // this plugin.
    config: () => ({
      optimizeDeps: { exclude: [PACKAGE] },
      ssr: { noExternal: [PACKAGE] },
    }),

    configResolved({ root }) {
      file = options.configFile
        ? path.resolve(root, options.configFile)
        : CONFIG_FILES.map((name) => path.join(root, name)).find((candidate) =>
            existsSync(candidate),
          );
    },

    resolveId(id) {
      return id === MODULE ? file : undefined;
    },
  };
}
