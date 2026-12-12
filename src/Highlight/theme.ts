import type { ThemeRegistration } from "@shikijs/core";

import { syntax } from "../theme/tokens.stylex";

/** A colour for each kind of token the theme tells apart. */
export type CodeColors = Record<
  | "plain"
  | "comment"
  | "argument"
  | "keyword"
  | "function"
  | "string"
  | "constant"
  | "variable"
  | "inserted"
  | "deleted",
  string
>;

/**
 * A Shiki (and VS Code) theme that maps TextMate scopes to `code`'s colours,
 * most general scope first; Shiki lets a more specific scope win. `colors`
 * are the editor's own, like its background.
 */
export function codeTheme(
  name: string,
  type: "light" | "dark",
  code: CodeColors,
  colors: Record<string, string>,
): ThemeRegistration {
  return {
    name,
    type,
    colors,
    tokenColors: tokenColors(code),
  };
}

function tokenColors(syntax: CodeColors): ThemeRegistration["tokenColors"] {
  return [
    {
      scope: ["comment", "punctuation.definition.comment"],
      settings: { foreground: syntax.comment, fontStyle: "italic" },
    },
    {
      scope: ["keyword", "storage", "keyword.operator", "keyword.control"],
      settings: { foreground: syntax.keyword },
    },
    {
      scope: [
        "entity.name.function",
        "entity.name.command",
        "support.function",
        "support.function.builtin",
        "meta.function-call",
        // Types and classes, which the programming languages mark.
        "entity.name.type",
        "entity.name.class",
        "support.type",
        "support.class",
        // Markdown's headings, and a shell session's prompt.
        "markup.heading",
        "entity.other.prompt-prefix",
        "punctuation.separator.prompt",
      ],
      settings: { foreground: syntax.function },
    },
    {
      scope: ["string", "string.quoted"],
      settings: { foreground: syntax.string },
    },
    {
      // A shell command's bare arguments (a URL, a subcommand): muted, a step
      // past comments, so the commands, flags and pipes stand out.
      scope: ["string.unquoted.argument"],
      settings: { foreground: syntax.argument },
    },
    {
      scope: [
        "constant",
        "constant.numeric",
        "constant.language",
        "constant.other.option",
        "support.constant",
      ],
      settings: { foreground: syntax.constant },
    },
    {
      scope: [
        "variable",
        "variable.parameter",
        "variable.other",
        "entity.other.attribute-name",
        "support.type.property-name",
        // YAML's keys.
        "entity.name.tag",
        "meta.object-literal.key",
      ],
      settings: { foreground: syntax.variable },
    },
    {
      scope: ["punctuation", "meta.brace"],
      settings: { foreground: syntax.plain },
    },
    // A diff's lines, after punctuation, so the + and - take the colour.
    {
      scope: ["markup.inserted", "punctuation.definition.inserted"],
      settings: { foreground: syntax.inserted },
    },
    {
      scope: ["markup.deleted", "punctuation.definition.deleted"],
      settings: { foreground: syntax.deleted },
    },
    {
      scope: ["markup.bold"],
      settings: { fontStyle: "bold" },
    },
    {
      scope: ["markup.italic"],
      settings: { fontStyle: "italic" },
    },
  ];
}

/**
 * `Highlight`'s theme. Its colours are the `syntax` variables, not hex
 * values: each is a `var(...)` that resolves per color scheme, so one theme
 * serves light and dark. The block around the code sets the background.
 */
const theme = codeTheme("determinate", "light", syntax, {
  "editor.foreground": syntax.plain,
  "editor.background": "transparent",
});

export default theme;
