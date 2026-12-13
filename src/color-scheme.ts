/*
  The color scheme, as `next-themes` keeps it: the choice in localStorage
  under `theme`, and the scheme in effect on `<html>` as `data-theme`.
  `global.min.css` turns `data-theme` into `color-scheme`.
*/

export { ThemeProvider, useTheme } from "next-themes";

export type ColorScheme = "light" | "dark";

export type ColorSchemePreference = ColorScheme | "system";

/**
 * For the `<head>` of a site that renders in the browser, where
 * `ThemeProvider`'s own script never runs: sets the scheme before the
 * first paint.
 */
export const colorSchemeScript = `(function () {
  var theme;
  try { theme = localStorage.getItem("theme"); } catch (e) {}
  if (theme !== "light" && theme !== "dark")
    theme = matchMedia("(prefers-color-scheme: dark)").matches ? "dark" : "light";
  document.documentElement.dataset.theme = theme;
})();`;
