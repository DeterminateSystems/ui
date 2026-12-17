import { existsSync } from "node:fs";
import path from "node:path";

import type { Plugin } from "vite";

/*
  The Vite plugin that gives the library a site's config. It serves
  `determinate-ui.config.ts`, from the project's root, as a module the
  library imports: the languages `Highlight` knows are settled when the
  site builds, and nothing is registered as a page runs. With no config
  file, the module is empty, and the built-in languages are all there is.

    // vite.config.ts
    import determinateUI from "@determinate-systems/ui/vite";
    export default defineConfig({ plugins: [determinateUI()] });
*/

const MODULE = "virtual:determinate-ui/config";
const RESOLVED = `\0${MODULE}`;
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

export default function determinateUI(options: DeterminateUIOptions = {}): Plugin {
  let file: string | undefined;

  return {
    name: PACKAGE,
    enforce: "pre",

    // The library imports the config module, which only this plugin can
    // resolve: so Vite compiles the library, rather than pre-bundling it
    // in the browser or leaving it to Node on the server, where the import
    // would go unresolved.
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
      return id === MODULE ? RESOLVED : undefined;
    },

    load(id) {
      if (id !== RESOLVED) {
        return undefined;
      }
      if (file === undefined) {
        return "export default {};";
      }
      return `export { default } from ${JSON.stringify(file)};`;
    },
  };
}
