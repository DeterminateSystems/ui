import * as stylex from "@stylexjs/stylex";

import { colors, fontSizes, motion, radii, sizes, space } from "./tokens.stylex";
import type { BarTone } from "./tones";

/* Shared styles: put them first in `stylex.props(...)`, as later ones win. */

/** Not the outline: focus should show at once. */
export const transition = stylex.create({
  colors: {
    transitionProperty:
      "color, background-color, border-color, text-decoration-color, opacity, fill, stroke",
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

/** The current link: about a semibold's weight, at the same width, so nothing beside it moves. */
export const currentLink = stylex.create({
  text: {
    WebkitTextStroke: "0.03em currentColor",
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

/** A card's frame: a thin border and a large radius, on the background it sits on. */
export const surface = stylex.create({
  card: {
    overflow: "hidden",
    borderWidth: 1,
    borderStyle: "solid",
    borderColor: colors.border,
    borderRadius: radii.xl,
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

/**
 * A row in a list of links, as a navbar's menus and a docs sidebar have:
 * quiet until it's pointed at, then a thin border and a faint fill. The
 * current page's row (`aria-current="page"`) is in the text's color.
 */
export const navRow = stylex.create({
  base: {
    display: "flex",
    alignItems: "center",
    minHeight: sizes.controlSm,
    paddingBlock: space.xs,
    paddingInline: space.sm,
    boxSizing: "border-box",
    borderRadius: radii.md,
    fontSize: fontSizes.sm,
    textDecoration: "none",
    color: {
      default: colors.mutedForeground,
      ":hover": colors.foreground,
      ":is([aria-current=page])": colors.foreground,
    },
    borderWidth: 1,
    borderStyle: "solid",
    borderColor: {
      default: "transparent",
      ":hover": colors.border,
    },
    backgroundColor: {
      default: "transparent",
      ":hover": colors.accent,
    },
  },
});

/** A thin bar that fills up: `ProgressBar`'s, and `SegmentedBar`'s in parts. */
export const bar = stylex.create({
  track: {
    width: "100%",
    overflow: "hidden",
    borderRadius: radii.full,
    backgroundColor: colors.muted,
  },
  sm: { height: sizes.barSm },
  md: { height: sizes.barMd },
  /** In the color that a tone from `barTones` sets. */
  fill: { backgroundColor: "currentColor" },
});

/** Brighter than text's colors, since they fill a shape. So say in words what they mean, too. */
export const barTones = stylex.create({
  neutral: {
    color: `color-mix(in srgb, ${colors.mutedForeground} 38%, ${colors.background})`,
  },
  info: { color: colors.skyBlueSolid },
  success: { color: colors.success },
  highlight: { color: colors.violet },
  warning: { color: colors.yellowSolid },
  danger: { color: colors.redSolid },
  red: { color: colors.redSolid },
  yellow: { color: colors.yellowSolid },
  orange: { color: colors.orangeSolid },
  magenta: { color: colors.magenta },
  violet: { color: colors.violet },
  skyBlue: { color: colors.skyBlueSolid },
  oceanBlue: { color: colors.oceanBlue },
});
barTones satisfies Record<BarTone, unknown>;
