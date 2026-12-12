// @ts-check

import fs from "node:fs";

import ts from "@rollup/plugin-typescript";
import stylex from "@stylexjs/rollup-plugin";
import { transform } from "lightningcss";
import { defineConfig } from "rollup";

/**
 * Empties the output directory before the first build, so a file from an
 * old entry point doesn't linger in it. Once only: a watch rebuild writes
 * every file again, and clearing then would leave `lib/` empty while it
 * builds.
 *
 * @param {string} dir
 * @returns {import("rollup").Plugin}
 */
function clean(dir) {
  let done = false;

  return {
    name: "clean",
    buildStart() {
      if (done) return;
      fs.rmSync(dir, { recursive: true, force: true });
      done = true;
    },
  };
}

/**
 * Emits the plain-CSS reset next to StyleX's stylesheet, minified. It's the
 * one stylesheet that isn't a component's: consumers import it once.
 *
 * @returns {import("rollup").Plugin}
 */
function reset() {
  const source = "src/styles/reset.css";

  return {
    name: "reset",
    buildStart() {
      this.addWatchFile(source);
    },
    generateBundle() {
      const { code } = transform({
        filename: source,
        code: fs.readFileSync(source),
        minify: true,
      });
      this.emitFile({
        type: "asset",
        fileName: "reset.min.css",
        source: code,
      });
    },
  };
}

export default defineConfig({
  // The library, and on their own, so a site can import them without React
  // or CSS: the code themes for Expressive Code, and the head scripts for
  // the install target and the color scheme.
  input: {
    index: "src/index.ts",
    "expressive-code": "src/expressive-code.ts",
    "install-target": "src/install-target.ts",
    "color-scheme": "src/color-scheme.ts",
    // A site's config: its helper, our own grammars for it, and the Vite
    // plugin and Next.js wrapper that read it.
    config: "src/config.ts",
    langs: "src/langs.ts",
    vite: "src/vite.ts",
    next: "src/next.ts",
    "empty-config": "src/empty-config.ts",
  },
  output: {
    dir: "lib",
    format: "esm",
    sourcemap: true,
  },
  jsx: {
    mode: "automatic",
  },
  // Dependencies stay imports, for the consumer's bundler to resolve once.
  // The site's config module, which the Vite plugin serves, and Node's
  // built-ins, which the plugin uses.
  external: (id) =>
    id === "virtual:determinate-ui/config" ||
    id.startsWith("node:") ||
    [
      "vite",
      "react",
      "react-dom",
      "react-icons",
      "@stylexjs/stylex",
      "@base-ui/react",
      "@shikijs/core",
      "@shikijs/engine-javascript",
      "@shikijs/langs",
      "expressive-code",
      "@expressive-code/plugin-collapsible-sections",
      "@expressive-code/plugin-line-numbers",
    ].some((dep) => id === dep || id.startsWith(`${dep}/`)),
  plugins: [
    clean("lib"),
    ts({
      declaration: true,
      declarationDir: "lib",
      exclude: [
        "lib/**/*",
        "**/*.stories.ts",
        "**/*.stories.tsx",
        "src/stories/**",
      ],
      noEmitOnError: true,
    }),
    // Compiles every `stylex.create` to class names, and collects their CSS
    // into one stylesheet for consumers to import.
    stylex({
      fileName: "index.min.css",
      unstable_moduleResolution: { type: "commonJS" },
      lightningcssOptions: { minify: true },
    }),
    reset(),
  ],
});
