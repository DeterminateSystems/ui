/*
  The page's color scheme, with no React and no provider. The reader's
  choice is in localStorage under `theme`: `light` or `dark`, and no entry
  for the system's. The scheme in effect is on `<html>`, as `data-theme`
  (for a site's own CSS) and as `color-scheme` (which switches every
  `light-dark()` token), and follows the system's setting while there's
  no choice.

  `colorSchemeScript` does this in `<head>`, before the first paint, and
  `ColorSchemeToggle` after that. Its own entry point,
  `@determinate-systems/ui/color-scheme`, with no React and no CSS, so a
  server-rendered layout can import it:

    import { colorSchemeScript } from "@determinate-systems/ui/color-scheme";

    <script dangerouslySetInnerHTML={{ __html: colorSchemeScript }} />
*/

/** A scheme: what the page is in. */
export type ColorScheme = "light" | "dark";

/** A reader's choice: a scheme, or `auto` for the system's. */
export type ColorSchemePreference = ColorScheme | "auto";

/** The attribute on `<html>` that holds the scheme: `light` or `dark`. */
export const COLOR_SCHEME_ATTRIBUTE = "data-theme";

/** The localStorage key for the reader's choice, as on our website. */
export const COLOR_SCHEME_STORAGE_KEY = "theme";

/** What a change of choice is announced as, to every toggle on the page. */
const CHANGE_EVENT = "determinate-ui:color-scheme";

const DARK_QUERY = "(prefers-color-scheme: dark)";

/** A `<head>` script that sets the scheme before the page paints. */
export const colorSchemeScript = `(function () {
  var root = document.documentElement;
  var media = matchMedia("${DARK_QUERY}");
  function apply() {
    var stored = null;
    try { stored = localStorage.getItem("${COLOR_SCHEME_STORAGE_KEY}"); } catch (e) {}
    var scheme = stored === "light" || stored === "dark" ? stored
      : media.matches ? "dark" : "light";
    root.setAttribute("${COLOR_SCHEME_ATTRIBUTE}", scheme);
    root.style.colorScheme = scheme;
  }
  apply();
  media.addEventListener("change", apply);
})();`;

/** The reader's choice, or `auto` without one (or without storage). */
export function readColorSchemePreference(): ColorSchemePreference {
  try {
    const stored = localStorage.getItem(COLOR_SCHEME_STORAGE_KEY);
    if (stored === "light" || stored === "dark") return stored;
  } catch {
    // No storage (a server, or a browser that refuses it): the system's.
  }
  return "auto";
}

function systemColorScheme(): ColorScheme {
  return window.matchMedia(DARK_QUERY).matches ? "dark" : "light";
}

/** Puts the scheme for the reader's choice on `<html>`. */
function applyColorScheme() {
  const preference = readColorSchemePreference();
  const scheme = preference === "auto" ? systemColorScheme() : preference;
  const root = document.documentElement;
  root.setAttribute(COLOR_SCHEME_ATTRIBUTE, scheme);
  // The scheme is only known as the page runs: the one inline style.
  root.style.colorScheme = scheme;
}

/** Saves the reader's choice, puts it on the page, and tells every toggle. */
export function setColorSchemePreference(preference: ColorSchemePreference) {
  try {
    if (preference === "auto") {
      localStorage.removeItem(COLOR_SCHEME_STORAGE_KEY);
    } else {
      localStorage.setItem(COLOR_SCHEME_STORAGE_KEY, preference);
    }
  } catch {
    // Not saved, but the page still changes.
  }
  applyColorScheme();
  window.dispatchEvent(new Event(CHANGE_EVENT));
}

/**
 * Calls `onChange` when the reader's choice changes: here, in another tab,
 * or (with no choice) in the system's setting, which it also puts on the
 * page. For `useSyncExternalStore`.
 */
export function subscribeColorScheme(onChange: () => void): () => void {
  const media = window.matchMedia(DARK_QUERY);
  const update = () => {
    applyColorScheme();
    onChange();
  };
  const onStorage = (event: StorageEvent) => {
    if (event.key === COLOR_SCHEME_STORAGE_KEY || event.key === null) update();
  };
  window.addEventListener(CHANGE_EVENT, onChange);
  window.addEventListener("storage", onStorage);
  media.addEventListener("change", update);
  return () => {
    window.removeEventListener(CHANGE_EVENT, onChange);
    window.removeEventListener("storage", onStorage);
    media.removeEventListener("change", update);
  };
}
