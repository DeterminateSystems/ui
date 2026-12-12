/** The global that picks a story's color scheme, here and in Chromatic's modes. */
export const COLOR_SCHEME_GLOBAL = "simulatedSystemColorScheme";

/**
 * Where the toolbar remembers its choice, between reloads: in
 * `localStorage`, which Storybook's frame and the story's frame share, so
 * each starts in it before they've heard from each other. The scripts in
 * manager-head.html and preview-head.html read it too, by this name.
 */
export const COLOR_SCHEME_STORAGE_KEY = "determinate-ui:color-scheme";

type Scheme = "light" | "dark";

/** The browser's own setting. */
export function systemColorScheme(): Scheme {
  return typeof window !== "undefined" &&
    window.matchMedia?.("(prefers-color-scheme: dark)").matches
    ? "dark"
    : "light";
}

/**
 * The scheme to start in, before the globals arrive: the URL's, else the
 * toolbar's last choice, else the browser's. Starting anywhere else would
 * flash the wrong one.
 */
export function startingColorScheme(): Scheme {
  if (typeof window === "undefined") return "light";
  const match = /simulatedSystemColorScheme:(light|dark)/.exec(
    window.location.search,
  );
  if (match) return match[1] as Scheme;
  try {
    const stored = window.localStorage.getItem(COLOR_SCHEME_STORAGE_KEY);
    if (stored === "light" || stored === "dark") return stored;
  } catch {
    // Storage blocked: fall through to the browser's.
  }
  return systemColorScheme();
}

/** Remember the toolbar's choice for the next load. */
export function rememberColorScheme(scheme: Scheme): void {
  try {
    window.localStorage.setItem(COLOR_SCHEME_STORAGE_KEY, scheme);
  } catch {
    // Storage blocked: the next load starts on the browser's.
  }
}
