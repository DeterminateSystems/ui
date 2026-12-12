import { create } from "storybook/theming";

/*
  Storybook's own look, in each scheme: its sidebar, toolbar and panels,
  and the Docs pages. From the theme's palette (src/theme/tokens.stylex.ts),
  as fixed values: Storybook's theme takes colours, not CSS variables.
*/

const shared = {
  // The logo beside the name. Storybook takes the title as HTML when there's
  // no `brandImage`, which would replace the name rather than sit beside it.
  // Inline styles, as this is Storybook's own page, without StyleX.
  brandTitle: [
    '<span style="display: inline-flex; align-items: center; gap: 10px;">',
    '<img src="./detsys-brandmark.svg" alt="" height="22" style="height: 22px; width: auto;" />',
    "Determinate UI",
    "</span>",
  ].join(""),
  fontBase:
    '"Work Sans Variable", "Work Sans", ui-sans-serif, system-ui, sans-serif',
  fontCode: '"Fira Code Variable", "Fira Code", ui-monospace, monospace',
  appBorderRadius: 8,
  inputBorderRadius: 6,
} as const;

export const themes = {
  light: create({
    ...shared,
    base: "light",
    colorPrimary: "#0d4d9c", // primary
    // The selected story's fill, and a tint of it on hover: the foreground,
    // as Vercel's and Linear's sidebars are, not brand blue, which made the
    // sidebar the loudest thing on the page.
    colorSecondary: "#13131a",
    appBg: "#ffffff", // background: the sidebar white, its hover and selection grey
    appContentBg: "#ffffff", // background
    appPreviewBg: "#ffffff",
    appBorderColor: "#e4e4ea", // border
    textColor: "#13131a", // foreground
    textMutedColor: "#55556a", // mutedForeground
    barBg: "#ffffff",
    barTextColor: "#55556a",
    barSelectedColor: "#13131a",
    inputBg: "#ffffff",
    inputBorder: "#e4e4ea",
    inputTextColor: "#13131a",
  }),
  dark: create({
    ...shared,
    base: "dark",
    colorPrimary: "#1e9fd9", // link, in the dark
    // The selected story's fill, under white text: ocean blue, as sky blue
    // is too light for it.
    colorSecondary: "#086bb5",
    appBg: "#13131a", // card
    appContentBg: "#0b0b10", // background
    appPreviewBg: "#0b0b10",
    appBorderColor: "#2c2c3e", // border
    textColor: "#ffffff", // foreground
    textMutedColor: "#b5b5c4", // mutedForeground
    barBg: "#13131a",
    barTextColor: "#b5b5c4",
    barSelectedColor: "#1e9fd9",
    inputBg: "#1c1c27", // muted
    inputBorder: "#2c2c3e",
    inputTextColor: "#ffffff",
  }),
};
