import { createHighlighterCoreSync, type HighlighterCore } from "@shikijs/core";
import { createJavaScriptRegexEngine } from "@shikijs/engine-javascript";
import c from "@shikijs/langs/c";
import css from "@shikijs/langs/css";
import diff from "@shikijs/langs/diff";
import docker from "@shikijs/langs/docker";
import hcl from "@shikijs/langs/hcl";
import html from "@shikijs/langs/html";
import ini from "@shikijs/langs/ini";
import javascript from "@shikijs/langs/javascript";
import json from "@shikijs/langs/json";
import jsonc from "@shikijs/langs/jsonc";
import log from "@shikijs/langs/log";
import make from "@shikijs/langs/make";
import markdown from "@shikijs/langs/markdown";
import nix from "@shikijs/langs/nix";
import nushell from "@shikijs/langs/nushell";
import powershell from "@shikijs/langs/powershell";
import python from "@shikijs/langs/python";
import rust from "@shikijs/langs/rust";
import shellscript from "@shikijs/langs/shellscript";
import shellsession from "@shikijs/langs/shellsession";
import sql from "@shikijs/langs/sql";
import terraform from "@shikijs/langs/terraform";
import toml from "@shikijs/langs/toml";
import typescript from "@shikijs/langs/typescript";
import xml from "@shikijs/langs/xml";
import yaml from "@shikijs/langs/yaml";

import netrc from "./langs/netrc";
import rego from "./langs/rego";
import theme from "./theme";

/*
  Shiki's grammars, and two of our own (in ./langs): Rego, from OPA, and
  netrc, which no editor ships.

  The languages our sites use (determinate.systems, its docs and
  security.determinate.systems), and a few that might turn up. Each is an import here, and its
  weight in every bundle that highlights, so a heavy grammar stands in for
  its neighbours: TSX and JSX use TypeScript's and JavaScript's, C++ uses
  C's (C++'s own is half a megabyte).
*/
const langs = [
  // Shell and Nix: most of every page.
  shellscript,
  shellsession,
  nix,
  // Configuration.
  json,
  jsonc,
  yaml,
  toml,
  ini,
  hcl,
  terraform,
  docker,
  make,
  netrc,
  // Policy, as the docs' FlakeHub examples write it.
  rego,
  // Output.
  diff,
  log,
  // Programming languages.
  rust,
  python,
  c,
  javascript,
  typescript,
  sql,
  nushell,
  powershell,
  // The web, and prose.
  html,
  css,
  xml,
  markdown,
];

/** Names that borrow another language's grammar. */
const langAlias = {
  tsx: "typescript",
  jsx: "javascript",
  cpp: "c",
  "c++": "c",
  // Text, highlighted as nothing.
  output: "text",
};

/**
 * The languages `Highlight` knows, by name or by an alias, like a code
 * fence's: `shell`, `sh` and `bash` are all `shellscript`. `text` is
 * plain, for output and anything without a grammar here.
 */
export type HighlightLanguage =
  // Shell, and a session with its prompts and output.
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
  | "ini"
  | "hcl"
  | "terraform"
  | "tf"
  | "netrc"
  | "rego"
  | "docker"
  | "dockerfile"
  | "make"
  | "makefile"
  | "diff"
  | "log"
  | "rust"
  | "rs"
  | "python"
  | "py"
  | "c"
  | "cpp"
  | "c++"
  | "javascript"
  | "js"
  | "jsx"
  | "typescript"
  | "ts"
  | "tsx"
  | "sql"
  | "nushell"
  | "nu"
  | "powershell"
  | "ps1"
  | "pwsh"
  | "html"
  | "css"
  | "xml"
  | "markdown"
  | "md"
  | "text"
  | "plaintext"
  | "txt"
  | "output";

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
    langs,
    langAlias,
    // Forgiving: a grammar pattern the engine can't take is skipped rather
    // than failing the language.
    engine: createJavaScriptRegexEngine({ forgiving: true }),
  });
  return highlighter;
}
