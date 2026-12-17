import { createHighlighterCoreSync, type HighlighterCore } from "@shikijs/core";
import { createJavaScriptRegexEngine } from "@shikijs/engine-javascript";
import shellscript from "@shikijs/langs/shellscript";
import shellsession from "@shikijs/langs/shellsession";

import theme from "./theme";

/**
 * A language for `Highlight`: `shellscript` (or `shell`, `bash`, `sh`,
 * `zsh`), `shellsession` (or `console`) for a session with prompts and
 * output, or `text` for plain.
 */
export type HighlightLanguage =
  | "shellscript"
  | "shell"
  | "bash"
  | "sh"
  | "zsh"
  | "shellsession"
  | "console"
  | "text"
  | "plaintext"
  | "txt";

let highlighter: HighlighterCore | undefined;

/**
 * One highlighter for the page, made the first time it's needed: making
 * one compiles every grammar, so it's done once rather than per block. It's
 * synchronous, so code is highlighted as it renders: on the server too, and
 * with no flash of plain text. Shiki's JavaScript engine, rather than its
 * WebAssembly one, is what makes that possible.
 */
export function getHighlighter(): HighlighterCore {
  highlighter ??= createHighlighterCoreSync({
    themes: [theme],
    langs: [...shellscript, ...shellsession],
    engine: createJavaScriptRegexEngine({ forgiving: true }),
  });
  return highlighter;
}

/** The language to highlight `lang` as: itself if it's known, or else plain text. */
export function resolveLanguage(shiki: HighlighterCore, lang: string): string {
  if (["text", "plaintext", "txt", "plain"].includes(lang)) {
    return lang;
  }
  const name = shiki.resolveLangAlias(lang);
  return shiki.getLoadedLanguages().includes(name) ? lang : "text";
}
