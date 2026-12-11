import * as stylex from "@stylexjs/stylex";

import type { ColorScheme } from "../ColorContext";
import { colors } from "./tokens.stylex";

/*
  What `ColorProvider` puts on its root element: the page's colours and the
  `color-scheme` that decides which half of every
  `light-dark()` token applies to everything inside.
*/
const styles = stylex.create({
  root: {
    backgroundColor: colors.background,
    color: colors.foreground,
  },
  // No font: the site's own reaches everything inside, as it does the
  // components.
  light: {
    colorScheme: "light",
  },
  dark: {
    colorScheme: "dark",
  },
});

function classesFor(scheme: ColorScheme): string[] {
  const { className = "" } = stylex.props(styles.root, styles[scheme]);
  return className.split(" ").filter(Boolean);
}

/**
 * The class names to put on a root element for a color scheme, for server
 * rendering where `ColorProvider` hasn't run yet: `<body class={...}>`.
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
