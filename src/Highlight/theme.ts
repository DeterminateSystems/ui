import type { ThemeRegistration } from "@shikijs/core";

import { syntax } from "../theme/tokens.stylex";

/*
  A Shiki theme whose colours are the theme's `syntax` variables, not hex
  values: each is a `var(...)` that resolves per color scheme, so one
  theme serves light and dark. TextMate scopes, most general first; Shiki
  lets a more specific scope win.
*/
const theme: ThemeRegistration = {
  name: "determinate",
  type: "light",
  colors: {
    "editor.foreground": syntax.plain,
    "editor.background": "transparent",
  },
  tokenColors: [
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
      ],
      settings: { foreground: syntax.function },
    },
    {
      scope: ["string", "string.quoted"],
      settings: { foreground: syntax.string },
    },
    {
      // A shell command's bare arguments (a URL, a subcommand): plain, so the
      // commands, flags and pipes stand out.
      scope: ["string.unquoted.argument"],
      settings: { foreground: syntax.plain },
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
  ],
};

export default theme;
