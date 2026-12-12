import { create } from "storybook/theming";

/* Storybook's own theme. Plain values: it doesn't take CSS variables. */

const shared = {
  // HTML title, as `brandImage` would replace the name.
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
    // Foreground, not brand blue, as on Vercel and Linear.
    colorSecondary: "#13131a",
    appBg: "#ffffff", // background: the sidebar white, its hover and selection gray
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
    // Sky blue is too light under white text.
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
