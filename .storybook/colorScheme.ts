/** Also set by Chromatic's modes. */
export const COLOR_SCHEME_GLOBAL = "simulatedSystemColorScheme";

/** Shared by both frames and the head scripts. */
const COLOR_SCHEME_STORAGE_KEY = "determinate-ui:color-scheme";

type Scheme = "light" | "dark";

export function systemColorScheme(): Scheme {
  return typeof window !== "undefined" &&
    window.matchMedia?.("(prefers-color-scheme: dark)").matches
    ? "dark"
    : "light";
}

/** The URL's, else the last choice, else the browser's. */
export function startingColorScheme(): Scheme {
  if (typeof window === "undefined") {
    return "light";
  }
  const match = /simulatedSystemColorScheme:(light|dark)/.exec(window.location.search);
  if (match) {
    return match[1] === "dark" ? "dark" : "light";
  }
  try {
    const stored = window.localStorage.getItem(COLOR_SCHEME_STORAGE_KEY);
    if (stored === "light" || stored === "dark") {
      return stored;
    }
  } catch {
    // Storage blocked.
  }
  return systemColorScheme();
}

export function rememberColorScheme(scheme: Scheme): void {
  try {
    window.localStorage.setItem(COLOR_SCHEME_STORAGE_KEY, scheme);
  } catch {
    // Storage blocked.
  }
}
