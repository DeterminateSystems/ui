import * as stylex from "@stylexjs/stylex";

import type { ColorScheme } from "../color-scheme";

/* A scheme for one element and its contents, as Storybook needs. */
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

export function themeForScheme(scheme: ColorScheme): string {
  return classesFor(scheme).join(" ");
}

export function applyTheme(root: Element, scheme: ColorScheme): void {
  const next = classesFor(scheme);
  const previous = classesFor(scheme === "light" ? "dark" : "light");

  root.classList.remove(...previous.filter((name) => !next.includes(name)));
  root.classList.add(...next);
}
