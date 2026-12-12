/*
  The page's color scheme, before React runs. `ColorProvider` (and the
  `ColorSchemeToggle` in it) keep the scheme on `<html>` as `data-theme`,
  and the reader's choice in localStorage under `theme`: `light` or
  `dark`, and no entry for the system's. The script below reads it back in
  `<head>`, so the first paint is already in the right scheme.

  Its own entry point, `@determinate-systems/ui/color-scheme`, with no
  React and no CSS, so a server-rendered layout can import it:

    import { colorSchemeScript } from "@determinate-systems/ui/color-scheme";

    <script dangerouslySetInnerHTML={{ __html: colorSchemeScript }} />
*/

/** The attribute on `<html>` that holds the scheme: `light` or `dark`. */
export const COLOR_SCHEME_ATTRIBUTE = "data-theme";

/** The localStorage key for the reader's choice, as on our website. */
export const COLOR_SCHEME_STORAGE_KEY = "theme";

/** A `<head>` script that sets `data-theme` before the page paints. */
export const colorSchemeScript = `(function () {
  var stored = null;
  try { stored = localStorage.getItem("theme"); } catch (e) {}
  var scheme = stored === "light" || stored === "dark" ? stored
    : matchMedia("(prefers-color-scheme: dark)").matches ? "dark" : "light";
  document.documentElement.setAttribute("data-theme", scheme);
})();`;
