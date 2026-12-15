import * as stylex from "@stylexjs/stylex";

import { colors, motion, radii, sizes } from "./tokens.stylex";

/* Shared styles: put them first in `stylex.props(...)`, as later ones win. */

/** Not the outline: focus should show at once. */
export const transition = stylex.create({
  colors: {
    transitionProperty:
      "color, background-color, border-color, opacity, fill, stroke",
    transitionTimingFunction: motion.easing,
    transitionDuration: motion.duration,
  },
});

export const focusRing = stylex.create({
  offset: {
    outlineStyle: {
      default: "none",
      ":focus-visible": "solid",
    },
    outlineWidth: 2,
    outlineOffset: 2,
    outlineColor: colors.ring,
  },
  wide: {
    outlineOffset: 4,
  },
  inset: {
    outlineOffset: -2,
  },
});

/** A `<button>` that inherits its type, with or without the reset. */
export const control = stylex.create({
  reset: {
    appearance: "none",
    margin: 0,
    padding: 0,
    borderWidth: 0,
    backgroundColor: "transparent",
    color: "inherit",
    fontFamily: "inherit",
    fontSize: "inherit",
    fontWeight: "inherit",
    lineHeight: "inherit",
    letterSpacing: "inherit",
  },
});

/** A quiet, icon-only button in a header, such as `ColorSchemeToggle`, and its icon. */
export const iconButton = stylex.create({
  button: {
    display: "inline-flex",
    alignItems: "center",
    justifyContent: "center",
    flexShrink: 0,
    width: sizes.control,
    height: sizes.control,
    borderRadius: radii.md,
    color: {
      default: colors.mutedForeground,
      ":hover": colors.foreground,
    },
    backgroundColor: {
      default: "transparent",
      ":hover": colors.accent,
    },
  },
  icon: {
    width: sizes.iconMd,
    height: sizes.iconMd,
  },
});

export const a11y = stylex.create({
  visuallyHidden: {
    position: "absolute",
    width: 1,
    height: 1,
    margin: -1,
    overflow: "hidden",
    clipPath: "inset(50%)",
    whiteSpace: "nowrap",
  },
});

/** A card's frame: a thin border, a large radius, and the card color, or with `outline` the background it sits on. */
export const surface = stylex.create({
  card: {
    overflow: "hidden",
    borderWidth: 1,
    borderStyle: "solid",
    borderColor: colors.border,
    borderRadius: radii.xl,
    backgroundColor: colors.card,
    color: colors.foreground,
  },
  outline: {
    overflow: "hidden",
    borderWidth: 1,
    borderStyle: "solid",
    borderColor: colors.border,
    borderRadius: radii.xl,
  },
});
