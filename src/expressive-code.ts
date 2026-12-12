import { pluginCollapsibleSections } from "@expressive-code/plugin-collapsible-sections";
import { pluginLineNumbers } from "@expressive-code/plugin-line-numbers";
import {
  type ExpressiveCodeConfig,
  ExpressiveCodeTheme,
} from "expressive-code";

import type { Grammar } from "./config";
import { type CodeColors, codeTheme } from "./Highlight/theme";
import { COLOR_SCHEME_ATTRIBUTE } from "./color-scheme";
import { brand, codeDark, codeLight } from "./theme/tokens.stylex";

/*
  Expressive Code, our way, for sites that render code at build time
  rather than with `CodeBlock`: the brand's themes, the code well's frame,
  and every directive Expressive Code ships. The token colors are
  `Highlight`'s, so code looks the same wherever it is.

  Its own entry point, `@determinate-systems/ui/expressive-code`, with no
  React and no CSS, so a site's config file can import it:

    // ec.config.mjs, for Astro; or the options of rehype-expressive-code
    import { expressiveCode } from "@determinate-systems/ui/expressive-code";
    import rust from "@shikijs/langs/rust";

    export default expressiveCode({ languages: [rust] });
*/

type Code = CodeColors & { background: string; border: string };

function frame(code: Code): Record<string, string> {
  return {
    "editor.background": code.background,
    "editor.foreground": code.plain,
    "editorLineNumber.foreground": code.comment,
    focusBorder: brand.oceanBlue,

    // An editor frame's tab bar, and its file's tab.
    "editorGroupHeader.tabsBackground": code.background,
    "editorGroupHeader.tabsBorder": code.border,
    "tab.activeBackground": code.background,
    "tab.activeForeground": code.plain,
    "tab.inactiveForeground": code.comment,
    "tab.activeBorderTop": "#00000000",
    "tab.border": code.border,

    // A terminal frame's title bar.
    "titleBar.activeBackground": code.background,
    "titleBar.activeForeground": code.plain,
    "titleBar.border": code.border,
    "terminal.background": code.background,
    "terminal.foreground": code.plain,
  };
}

/*
  Expressive Code reads these from a theme, so the house look comes with
  it: no shadow, and a code well's radius (`radii.lg`).
*/
const styleOverrides = {
  borderRadius: "0.75rem",
  frames: { frameBoxShadowCssValue: "none" },
};

/** The light-scheme theme, `determinate-light`. */
export const determinateLight = {
  ...codeTheme("determinate-light", "light", codeLight, {
    ...frame(codeLight),
    "editor.selectionBackground": "#086bb533",
  }),
  styleOverrides,
};

/** The dark-scheme theme, `determinate-dark`. */
export const determinateDark = {
  ...codeTheme("determinate-dark", "dark", codeDark, {
    ...frame(codeDark),
    "editor.selectionBackground": "#1e9fd944",
  }),
  styleOverrides,
};

/**
 * `fonts.mono`'s stack. Not the token itself: that's a CSS variable, which
 * a page without the library's stylesheet wouldn't have.
 */
const MONO =
  '"Fira Code Variable", "Fira Code", "Fira Mono", ui-monospace, SFMono-Regular, Menlo, monospace';

/** A marker's colors, after `CodeBlock`'s highlighted lines: ocean blue. */
const MARK = { light: brand.oceanBlue, dark: "#438fc7" };

export interface ExpressiveCodeOptions extends ExpressiveCodeConfig {
  /**
   * Languages Shiki doesn't ship, or your own takes on ones it does, as
   * in `determinate-ui.config.ts`: Rego and netrc are in
   * `@determinate-systems/ui/langs`. Shiki's own languages need no entry.
   */
  languages?: Grammar[];
}

/**
 * Expressive Code's options, with the house look: the brand's themes, which
 * follow `data-theme` on `<html>` (as `ColorProvider` and the color scheme
 * head script set it) and else the system's setting; the code well's
 * radius, border and no shadow; and the line numbers and collapsible
 * sections plugins, besides frames and text markers.
 *
 * So every directive Expressive Code ships works in a code fence's meta:
 * `title="flake.nix"`, `frame="terminal"`, `{2, 4-6}`, `ins={3}`,
 * `del={4}`, `"text"`, `/regex/`, `wrap`, `showLineNumbers`,
 * `startLineNumber=42` and `collapse={10-20}`. Another plugin, for another
 * directive, goes in `plugins`, after these; every other option is
 * Expressive Code's own, and wins over these.
 */
export function expressiveCode({
  languages = [],
  plugins = [],
  shiki,
  styleOverrides,
  defaultProps,
  ...options
}: ExpressiveCodeOptions = {}): ExpressiveCodeConfig {
  return {
    themes: [
      new ExpressiveCodeTheme(determinateLight),
      new ExpressiveCodeTheme(determinateDark),
    ],
    useDarkModeMediaQuery: true,
    themeCssSelector: (theme) => `[${COLOR_SCHEME_ATTRIBUTE}='${theme.type}']`,
    // The themes' colors are 4.5:1 already, as `Highlight`'s are: left alone.
    minSyntaxHighlightingColorContrast: 4.5,
    ...options,

    // Shiki's JavaScript engine, as `Highlight` uses: no WebAssembly, and
    // the same tokens.
    shiki:
      shiki === false
        ? false
        : {
            engine: "javascript",
            ...(typeof shiki === "object" ? shiki : {}),
            langs: [
              ...languages,
              ...(typeof shiki === "object" ? (shiki.langs ?? []) : []),
            ],
          },

    styleOverrides: {
      borderRadius: "0.75rem",
      codeFontFamily: MONO,
      // The page's font, for titles and buttons, as the components inherit it.
      uiFontFamily: "inherit",
      ...styleOverrides,
      frames: {
        frameBoxShadowCssValue: "none",
        ...styleOverrides?.frames,
      },
      // The comment color, as `CodeBlock`'s are: 4.5:1. Expressive Code's
      // own default fades them to 3.5:1.
      lineNumbers: {
        foreground: ({ theme }) =>
          theme.type === "dark" ? codeDark.comment : codeLight.comment,
        ...styleOverrides?.lineNumbers,
      },
      textMarkers: {
        markBackground: ({ theme }) => `${MARK[theme.type]}24`,
        markBorderColor: ({ theme }) => MARK[theme.type],
        ...styleOverrides?.textMarkers,
      },
    },

    defaultProps: { showLineNumbers: false, ...defaultProps },

    plugins: [pluginLineNumbers(), pluginCollapsibleSections(), ...plugins],
  };
}
