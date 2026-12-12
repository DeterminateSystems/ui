/*
  The color scheme, as `next-themes` keeps it: the choice in localStorage
  under `theme`, and the scheme in effect on `<html>` as `data-theme`.
  `index.min.css` turns `data-theme` into `color-scheme`.
*/

export type ColorScheme = "light" | "dark";

export type ColorSchemePreference = ColorScheme | "system";

/**
 * For the `<head>` of a page that isn't server-rendered, where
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
