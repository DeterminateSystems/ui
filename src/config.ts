import type { LanguageRegistration } from "@shikijs/core";

/*
  A site's settings for the library, in one file at its root,
  `determinate-ui.config.ts`, as Expressive Code's are in `ec.config.mjs`.
  The Vite plugin (`@determinate-systems/ui/vite`) or the Astro integration
  (`@determinate-systems/ui/astro`) reads it at build time.

    import { defineConfig } from "@determinate-systems/ui/config";
    import { rego } from "@determinate-systems/ui/langs";
    import rust from "@shikijs/langs/rust";

    export default defineConfig({ languages: [rust, rego] });
*/

/** A grammar: a Shiki language module's default export. */
export type Grammar = LanguageRegistration | LanguageRegistration[];

export interface UIConfig {
  /**
   * Languages for `Highlight` and `CodeBlock`, past the built-in shell,
   * `console`, Nix, JSON, YAML, TOML and diff. Shiki's are in
   * `@shikijs/langs`; Rego and netrc are in `@determinate-systems/ui/langs`.
   * A site's bundles carry only those listed here.
   */
  languages?: Grammar[];
}

/** The site's config, typed: the default export of `determinate-ui.config.ts`. */
export function defineConfig(config: UIConfig): UIConfig {
  return config;
}
