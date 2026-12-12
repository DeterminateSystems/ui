// @ts-check

import fs from "node:fs";

import ts from "@rollup/plugin-typescript";
import stylex from "@stylexjs/rollup-plugin";
import { transform } from "lightningcss";
import { defineConfig } from "rollup";

/**
 * Empties `dir` before the first build only, so watch rebuilds don't leave
 * it empty.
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
 * Emits the reset, minified, as `reset.min.css`.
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
  // `color-scheme` stands alone, free of React, for a site's <head>.
  input: {
    index: "src/index.ts",
    "color-scheme": "src/color-scheme.ts",
  },
  output: {
    dir: "lib",
    format: "esm",
    sourcemap: true,
  },
  jsx: {
    mode: "automatic",
  },
  external: (id) =>
    [
      "react",
      "react-dom",
      "react-icons",
      "@stylexjs/stylex",
      "@base-ui/react",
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
    stylex({
      fileName: "index.min.css",
      unstable_moduleResolution: { type: "commonJS" },
      lightningcssOptions: { minify: true },
    }),
    reset(),
  ],
});
