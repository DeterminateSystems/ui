/*
  The color scheme, as `next-themes` keeps it: the choice in localStorage
  under `theme`, and the scheme in effect on `<html>` as `data-theme`.
  `global.min.css` turns `data-theme` into `color-scheme`.
*/

export { ThemeProvider, useTheme } from "next-themes";

export type ColorScheme = "light" | "dark";

export type ColorSchemePreference = ColorScheme | "system";

/**
 * For every site's `<head>`: sets the scheme before the first paint, as
 * `data-theme` on `<html>`, and the reader's choice, as
 * `data-theme-preference`. `ColorSchemeToggle` shows the icon for that choice
 * from the attribute, so a page rendered ahead of time (where the choice
 * isn't known) shows the right one from the start.
 */
export const colorSchemeScript = `(function () {
  var preference;
  try { preference = localStorage.getItem("theme"); } catch (e) {}
  if (preference !== "light" && preference !== "dark") preference = "system";
  var root = document.documentElement;
  root.dataset.themePreference = preference;
  root.dataset.theme =
    preference === "system"
      ? matchMedia("(prefers-color-scheme: dark)").matches ? "dark" : "light"
      : preference;
})();`;
