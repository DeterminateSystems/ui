import { createHighlighterCoreSync, type HighlighterCore } from "@shikijs/core";
import { createJavaScriptRegexEngine } from "@shikijs/engine-javascript";
import json from "@shikijs/langs/json";
import nix from "@shikijs/langs/nix";
import shellscript from "@shikijs/langs/shellscript";
import toml from "@shikijs/langs/toml";
import yaml from "@shikijs/langs/yaml";

import theme from "./theme";

/**
 * The languages `Highlight` knows, by name or alias. Adding one is an import
 * here, and its weight in every bundle that highlights.
 */
export type HighlightLanguage =
  | "shellscript"
  | "bash"
  | "sh"
  | "shell"
  | "nix"
  | "json"
  | "yaml"
  | "toml";

let highlighter: HighlighterCore | undefined;

/**
 * One highlighter for the page, made the first time it's needed. It's
 * synchronous, so code is highlighted as it renders: on the server too, and
 * with no flash of plain text. Shiki's JavaScript engine, rather than its
 * WebAssembly one, is what makes that possible.
 */
export function getHighlighter(): HighlighterCore {
  highlighter ??= createHighlighterCoreSync({
    themes: [theme],
    langs: [shellscript, nix, json, yaml, toml],
    // Forgiving: a grammar pattern the engine can't take is skipped rather
    // than failing the language.
    engine: createJavaScriptRegexEngine({ forgiving: true }),
  });
  return highlighter;
}
