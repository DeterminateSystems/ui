import * as stylex from "@stylexjs/stylex";

import type { ColorScheme } from "../color-scheme";

/*
  A scheme for one element and everything inside it: the `color-scheme`
  that decides which half of every `light-dark()` token applies. A page's
  scheme is on `<html>` (`../color-scheme`); this is for less than a page,
  as Storybook shows a story in the toolbar's scheme.
*/
const styles = stylex.create({
  light: {
    colorScheme: "light",
  },
  dark: {
    colorScheme: "dark",
  },
});

function classesFor(scheme: ColorScheme): string[] {
  const { className = "" } = stylex.props(styles[scheme]);
  return className.split(" ").filter(Boolean);
}

/**
 * The class names to put on an element for a color scheme, as
 * `class={...}` where it's rendered.
 */
export function themeForScheme(scheme: ColorScheme): string {
  return classesFor(scheme).join(" ");
}

/** Switches `root`, and everything inside it, to `scheme`. */
export function applyTheme(root: Element, scheme: ColorScheme) {
  const next = classesFor(scheme);
  const previous = classesFor(scheme === "light" ? "dark" : "light");

  // The two share the root's classes; only take away what `next` doesn't keep.
  root.classList.remove(...previous.filter((name) => !next.includes(name)));
  root.classList.add(...next);
}
