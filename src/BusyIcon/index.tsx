import * as stylex from "@stylexjs/stylex";
import type { FC } from "react";

import { a11y } from "../theme/styles";
import { motion, sizes } from "../theme/tokens.stylex";

/*
  In the color of the text around it: lit facets are `currentColor`, dim
  ones a faint mix of it, so it shows on a filled button as on the page.
*/
const LIT = "currentColor";
const DIM = "color-mix(in srgb, currentColor 18%, transparent)";

const REDUCED_MOTION = "@media (prefers-reduced-motion: reduce)";

const pulse = stylex.keyframes({
  "0%": { fill: DIM },
  "25%": { fill: LIT },
  "50%": { fill: DIM },
  "100%": { fill: DIM },
});

const fillUp = stylex.keyframes({
  "0%": { fill: DIM },
  "100%": { fill: LIT },
});

// The wrapper, by size: `text` sits level with the text, as an icon in a line does.
const wrappers = stylex.create({
  text: { verticalAlign: "-0.125em" },
  sm: {},
  md: {},
  lg: {},
});

const styles = stylex.create({
  // Flex, so no line box adds space under the icon.
  root: {
    display: "inline-flex",
    flexShrink: 0,
  },
  icon: {
    display: "block",
    aspectRatio: "1",
    fillRule: "evenodd",
  },
  text: { width: "1em", height: "1em" },
  sm: { width: sizes.busySm, height: sizes.busySm },
  md: { width: sizes.busyMd, height: sizes.busyMd },
  lg: { width: sizes.busyLg, height: sizes.busyLg },

  lit: { fill: LIT },
  dim: { fill: DIM },

  // With reduced motion, `motion.loop` is 0s: every facet fades together,
  // slowly, so it still reads as busy without a wave.
  pulse: {
    fill: DIM,
    animationName: pulse,
    animationDuration: { default: motion.loop, [REDUCED_MOTION]: motion.calm },
    animationTimingFunction: "ease-in-out",
    animationIterationCount: "infinite",
  },
  // A quarter round apart, so the light moves round as a wave.
  pulse1: { animationDelay: `calc(${motion.loop} * -1)` },
  pulse2: { animationDelay: `calc(${motion.loop} * -0.75)` },
  pulse3: { animationDelay: `calc(${motion.loop} * -0.5)` },
  pulse4: { animationDelay: `calc(${motion.loop} * -0.25)` },

  fill: {
    fill: DIM,
    animationName: fillUp,
    animationDuration: `calc(${motion.loop} / 10)`,
    animationTimingFunction: "ease-out",
    animationFillMode: "forwards",
  },
  // Tenths of a round, so the facets fill in one after another.
  fill2: { animationDelay: `calc(${motion.loop} * 0.2)` },
  fill3: { animationDelay: `calc(${motion.loop} * 0.3)` },
  fill4: { animationDelay: `calc(${motion.loop} * 0.4)` },
  fill5: { animationDelay: `calc(${motion.loop} * 0.5)` },
});

/** Each facet: its shape, its styles while busy and once done. */
const FACETS = [
  {
    d: "M26.317,91L0,75.806L0,45.417L25.317,30.8L25.317,61.188L51.635,76.383L26.317,91Z",
    busy: [styles.lit],
    done: [styles.lit],
  },
  {
    d: "M53.635,74.074L53.635,47.152L76.951,60.613L53.635,74.074Z",
    busy: [styles.pulse, styles.pulse1],
    done: [styles.fill, styles.fill3],
  },
  {
    d: "M51.635,74.074L27.317,60.034L27.317,31.954L51.635,45.994L51.635,74.074Z",
    busy: [styles.pulse, styles.pulse2],
    done: [styles.fill, styles.fill2],
  },
  {
    d: "M51.633,43.683L28.317,30.221L51.633,16.761L51.633,43.683Z",
    busy: [styles.pulse, styles.pulse3],
    done: [styles.fill, styles.fill3],
  },
  {
    d: "M77.953,58.882L77.953,30.799L53.633,16.758L53.633,44.841L77.953,58.882Z",
    busy: [styles.pulse, styles.pulse4],
    done: [styles.fill, styles.fill4],
  },
  {
    d: "M104.269,15.606L78.951,0.989L54.635,15.027L79.953,29.644L79.953,58.879L104.269,44.841L104.269,15.606Z",
    busy: [styles.dim],
    done: [styles.fill, styles.fill5],
  },
] as const;

export interface BusyIconProps {
  /** `text` is 1em, the size of the text around it. Defaults to `md`. */
  size?: "text" | "sm" | "md" | "lg";

  complete?: boolean;

  /** Defaults to "Working". */
  label?: string;

  /** Defaults to "Done". */
  completeLabel?: string;
}

/** Determinate's hexagon loader. Screen readers hear its label as a status. */
const BusyIcon: FC<BusyIconProps> = ({
  size = "md",
  complete = false,
  label = "Working",
  completeLabel = "Done",
}) => (
  <span role="status" {...stylex.props(styles.root, wrappers[size])}>
    <svg
      viewBox="0 0 104 104"
      aria-hidden="true"
      {...stylex.props(styles.icon, styles[size])}
    >
      <g transform="translate(0.054 6.194)">
        {FACETS.map((facet) => (
          // A new animation's name starts it, so `complete` restarts them.
          <path
            key={facet.d}
            d={facet.d}
            {...stylex.props(complete ? facet.done : facet.busy)}
          />
        ))}
      </g>
    </svg>
    {/* Text, not an attribute: a status announces changed text. */}
    <span {...stylex.props(a11y.visuallyHidden)}>
      {complete ? completeLabel : label}
    </span>
  </span>
);

export default BusyIcon;
