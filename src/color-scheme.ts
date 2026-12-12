/*
  The color scheme, without React. The choice is in localStorage under
  `theme` (absent means the system's), and the scheme in effect is on
  `<html>` as `data-theme` and `color-scheme`.
*/

export type ColorScheme = "light" | "dark";

export type ColorSchemePreference = ColorScheme | "auto";

export const COLOR_SCHEME_ATTRIBUTE = "data-theme";

/** The same key as our website's. */
export const COLOR_SCHEME_STORAGE_KEY = "theme";

const CHANGE_EVENT = "determinate-ui:color-scheme";

const DARK_QUERY = "(prefers-color-scheme: dark)";

/** For `<head>`: sets the scheme before the first paint. */
export const colorSchemeScript = `(function () {
  var root = document.documentElement;
  var media = matchMedia("(prefers-color-scheme: dark)");
  function apply() {
    var theme;
    try { theme = localStorage.getItem("theme"); } catch (e) {}
    if (theme !== "light" && theme !== "dark") theme = media.matches ? "dark" : "light";
    root.dataset.theme = theme;
  }
  apply();
  media.addEventListener("change", apply);
})();`;

// The choice on this page, in case storage refuses it.
let chosen: ColorSchemePreference | null = null;

export function readColorSchemePreference(): ColorSchemePreference {
  if (chosen !== null) return chosen;
  try {
    const stored = localStorage.getItem(COLOR_SCHEME_STORAGE_KEY);
    if (stored === "light" || stored === "dark") return stored;
  } catch {}
  return "auto";
}

function systemColorScheme(): ColorScheme {
  return window.matchMedia(DARK_QUERY).matches ? "dark" : "light";
}

function applyColorScheme() {
  const preference = readColorSchemePreference();
  const scheme = preference === "auto" ? systemColorScheme() : preference;
  const root = document.documentElement;
  root.setAttribute(COLOR_SCHEME_ATTRIBUTE, scheme);
}

export function setColorSchemePreference(preference: ColorSchemePreference) {
  chosen = preference;
  try {
    if (preference === "auto") {
      localStorage.removeItem(COLOR_SCHEME_STORAGE_KEY);
    } else {
      localStorage.setItem(COLOR_SCHEME_STORAGE_KEY, preference);
    }
  } catch {}
  applyColorScheme();
  window.dispatchEvent(new Event(CHANGE_EVENT));
}

/** For `useSyncExternalStore`: this page, other tabs, and the system. */
export function subscribeColorScheme(onChange: () => void): () => void {
  const media = window.matchMedia(DARK_QUERY);
  const update = () => {
    applyColorScheme();
    onChange();
  };
  const onStorage = (event: StorageEvent) => {
    if (event.key === COLOR_SCHEME_STORAGE_KEY || event.key === null) {
      chosen = null;
      update();
    }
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
