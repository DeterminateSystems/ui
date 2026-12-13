import { createHighlighterCoreSync, type HighlighterCore } from "@shikijs/core";
import { createJavaScriptRegexEngine } from "@shikijs/engine-javascript";
import diff from "@shikijs/langs/diff";
import json from "@shikijs/langs/json";
import jsonc from "@shikijs/langs/jsonc";
import nix from "@shikijs/langs/nix";
import shellscript from "@shikijs/langs/shellscript";
import shellsession from "@shikijs/langs/shellsession";
import toml from "@shikijs/langs/toml";
import yaml from "@shikijs/langs/yaml";
import config from "@determinate-systems/ui/site-config";

import theme from "./theme";

/*
  What every site needs, and so what every bundle that highlights carries:
  shell, Nix and configuration. A site lists the rest in its config,
  `determinate-ui.config.ts`, and pays only for what it lists.
*/
const defaults = [
  shellscript,
  shellsession,
  nix,
  json,
  jsonc,
  yaml,
  toml,
  diff,
];

/**
 * Names that borrow another language's grammar, once a site lists it:
 * TSX and JSX are TypeScript's and JavaScript's, C++ is C's (C++'s own is
 * half a megabyte). `output` is plain text. A site that lists a name's own
 * grammar gets that instead.
 */
const borrowed: Record<string, string> = {
  tsx: "typescript",
  jsx: "javascript",
  cpp: "c",
  "c++": "c",
  output: "text",
};

/**
 * A language for `Highlight`, by name or a code fence's alias. These are
 * built in: `shell` (and `sh`, `bash`, `zsh`), `console` for a session with
 * prompts and output, `nix`, `json`, `jsonc`, `yaml`, `toml`, `diff`, and
 * `text` for plain. Any other is one the site's config lists; one it
 * doesn't shows as plain text.
 */
export type HighlightLanguage =
  | "shellscript"
  | "shell"
  | "bash"
  | "sh"
  | "zsh"
  | "shellsession"
  | "console"
  | "nix"
  | "json"
  | "jsonc"
  | "yaml"
  | "yml"
  | "toml"
  | "diff"
  | "text"
  | "plaintext"
  | "txt"
  | "output"
  // A language from the site's config, by any name; keeps the names above
  // suggested.
  | (string & {});

let highlighter: HighlighterCore | undefined;

/**
 * One highlighter for the page, made the first time it's needed: making
 * one compiles every grammar, so it's done once rather than per block. It's
 * synchronous, so code is highlighted as it renders: on the server too, and
 * with no flash of plain text. Shiki's JavaScript engine, rather than its
 * WebAssembly one, is what makes that possible.
 */
export function getHighlighter(): HighlighterCore {
  if (highlighter) return highlighter;
  const langs = [...defaults, ...(config.languages ?? [])].flat();
  const names = new Set(
    langs.flatMap((lang) => [lang.name, ...(lang.aliases ?? [])]),
  );
  const langAlias = Object.fromEntries(
    Object.entries(borrowed).filter(([name]) => !names.has(name)),
  );
  highlighter = createHighlighterCoreSync({
    themes: [theme],
    langs,
    langAlias,
    // Forgiving: a grammar pattern the engine can't take is skipped rather
    // than failing the language.
    engine: createJavaScriptRegexEngine({ forgiving: true }),
  });
  return highlighter;
}

/**
 * The language to highlight `lang` as: itself, if it's known, and plain
 * text if not, so a block in a language the site's config doesn't list
 * still shows.
 */
export function resolveLanguage(shiki: HighlighterCore, lang: string): string {
  if (["text", "plaintext", "txt", "plain"].includes(lang)) return lang;
  const name = shiki.resolveLangAlias(lang);
  return shiki.getLoadedLanguages().includes(name) ? lang : "text";
}
