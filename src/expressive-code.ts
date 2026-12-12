import { type CodeColors, codeTheme } from "./Highlight/theme";
import { brand, codeDark, codeLight } from "./theme/tokens.stylex";

/*
  The brand's code themes for Expressive Code, for sites that highlight
  with it rather than with `Highlight`. The token colours are `Highlight`'s,
  so code looks the same wherever it is; the frame (an editor's tab bar, a
  terminal's title bar) takes the code well's background and border.

  Its own entry point, `@determinate-systems/ui/expressive-code`, with no
  React and no CSS, so a site's config file can import it:

    import { determinateDark, determinateLight } from "@determinate-systems/ui/expressive-code";

    expressiveCode({ themes: [determinateDark, determinateLight] })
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
