// @ts-check

import fs from "node:fs";

import ts from "@rollup/plugin-typescript";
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
      if (done) {
        return;
      }
      fs.rmSync(dir, { recursive: true, force: true });
      done = true;
    },
  };
}

/**
 * Emits `sources`, joined and minified, as `fileName`.
 *
 * @param {string[]} sources
 * @param {string} fileName
 * @returns {import("rollup").Plugin}
 */
function stylesheet(sources, fileName) {
  return {
    name: `stylesheet:${fileName}`,
    buildStart() {
      for (const source of sources) {
        this.addWatchFile(source);
      }
    },
    generateBundle() {
      const { code } = transform({
        filename: fileName,
        code: Buffer.concat(sources.map((source) => fs.readFileSync(source))),
        minify: true,
      });
      this.emitFile({ type: "asset", fileName, source: code });
    },
  };
}

/**
 * Keeps `"use client"` atop the modules that start with it, where Rollup
 * would drop it.
 *
 * @returns {import("rollup").Plugin}
 */
function useClient() {
  const ids = new Set();

  return {
    name: "use-client",
    transform(code, id) {
      const directive = /^\s*["']use client["'];?/;
      if (!directive.test(code)) {
        return null;
      }
      ids.add(id);
      // Kept as a statement without tree-shaking, below the imports.
      return { code: code.replace(directive, ""), map: null };
    },
    banner(chunk) {
      return ids.has(chunk.facadeModuleId) ? '"use client";' : "";
    },
  };
}

export default defineConfig({
  // `color-scheme` stands alone, free of React, for a site's <head>.
  input: {
    index: "src/index.ts",
    // The head script, and `ThemeProvider` without every component.
    "color-scheme": "src/color-scheme.ts",
    // The dismissals' head script, free of React too.
    "dismissed-steps": "src/dismissed-steps.ts",
    "theme/tokens.stylex": "src/theme/tokens.stylex.ts",
    // The install target's head script, free of React too.
    "install-target": "src/install-target.ts",
    // A site's highlighter config, and the plugins that read it at build
    // time: free of React, for a config file to import.
    config: "src/config.ts",
    "empty-config": "src/empty-config.ts",
    langs: "src/langs.ts",
    mdx: "src/mdx.ts",
    vite: "src/vite.ts",
    next: "src/next.ts",
  },
  // The site's bundler tree-shakes. Ours would leave StyleX calls unbound.
  treeshake: false,
  output: {
    dir: "lib",
    format: "esm",
    sourcemap: true,
    // StyleX stays uncompiled, for each site to compile. It needs
    // `defineVars` in a `.stylex.js` file of its own, so keep every module.
    preserveModules: true,
    preserveModulesRoot: "src",
  },
  jsx: {
    mode: "automatic",
  },
  // The site's config, which its bundler serves, and Node's built-ins,
  // which the plugins use.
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
      "next-themes",
      "@shikijs/core",
      "@shikijs/engine-javascript",
      "@shikijs/langs",
    ].some((dep) => id === dep || id.startsWith(`${dep}/`)),
  onwarn(warning, warn) {
    if (warning.code !== "MODULE_LEVEL_DIRECTIVE") {
      warn(warning);
    }
  },
  plugins: [
    clean("lib"),
    useClient(),
    ts({
      declaration: true,
      declarationDir: "lib",
      // Declarations as `lib/index.d.ts`, not `lib/src/`, with config files at the repo's root.
      rootDir: "src",
      exclude: ["lib/**/*", "**/*.stories.ts", "**/*.stories.tsx", "src/stories/**"],
      noEmitOnError: true,
    }),
    // What every page needs, whatever components it uses. The color scheme
    // rules are here, as StyleX can't select `:root[data-theme]`.
    stylesheet(["src/styles/reset.css", "src/styles/color-scheme.css"], "global.min.css"),
  ],
});
