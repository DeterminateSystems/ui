import * as stylex from "@stylexjs/stylex";

import { colors, motion, radii } from "./tokens.stylex";

/*
  Styles every component shares, so a behaviour is written once: compose
  them with a component's own in `stylex.props(...)`. Later styles win, so
  put these first.
*/

/**
 * A card's look, security.determinate.systems': a large radius, a border,
 * no shadow. Its contents are clipped to the corners. `Card` is this with
 * padding; `Tabs` is this with its own.
 */
export const surface = stylex.create({
  card: {
    overflow: "hidden",
    borderWidth: 1,
    borderStyle: "solid",
    borderColor: colors.border,
    borderRadius: radii.lg,
    backgroundColor: colors.card,
    color: colors.foreground,
  },
});

/**
 * Colour changes ease in and out, at the theme's pace. Not the outline's:
 * a focus ring should be there the moment focus is.
 */
export const transition = stylex.create({
  colors: {
    transitionProperty:
      "color, background-color, border-color, opacity, fill, stroke",
    transitionTimingFunction: motion.easing,
    transitionDuration: motion.duration,
  },
});

/**
 * The keyboard focus outline, in the theme's ring colour. `offset` stands
 * clear of a control on the page; `inset` draws inside one that sits flush
 * against an edge.
 */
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

/**
 * A `<button>` as plain as a `<span>`: the browser's own font, border,
 * fill and spacing gone, so it takes its type from the text around it like
 * anything else, with or without the reset. Put it first; the component's
 * own styles add back what it wants.
 */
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

/** Read by a screen reader, not shown. */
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
