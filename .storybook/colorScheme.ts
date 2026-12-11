/** The global that picks a story's color scheme, here and in Chromatic's modes. */
export const COLOR_SCHEME_GLOBAL = "simulatedSystemColorScheme";

/** The browser's own setting, which Storybook opens on. */
export function systemColorScheme(): "light" | "dark" {
  return typeof window !== "undefined" &&
    window.matchMedia?.("(prefers-color-scheme: dark)").matches
    ? "dark"
    : "light";
}
