import * as stylex from "@stylexjs/stylex";
import type { FC } from "react";

import { colors, motion, sizes } from "../theme/tokens.stylex";

/*
  Determinate's loader: six facets of the hexagon mark. While it works, a
  facet lights up in turn, round and round; once it's done, they fill in,
  in order, and stay lit. For a reader who has asked for less motion, it
  stands still (`motion.loop` is nothing), and only its name changes.
*/

/**
 * A facet brightening over a quarter of a round and dimming over the next,
 * then resting. Each starts a quarter after the last, so two are always
 * part lit: the light moves round as a wave, not a step at a time.
 */
const pulse = stylex.keyframes({
  "0%": { fill: colors.border },
  "25%": { fill: colors.foreground },
  "50%": { fill: colors.border },
  "100%": { fill: colors.border },
});

/** A facet filling in, and staying. */
const fillUp = stylex.keyframes({
  "0%": { fill: colors.border },
  "100%": { fill: colors.foreground },
});

const styles = stylex.create({
  icon: {
    display: "inline-block",
    flexShrink: 0,
    aspectRatio: "1",
    fillRule: "evenodd",
  },
  sm: { width: sizes.busySm, height: sizes.busySm },
  md: { width: sizes.busyMd, height: sizes.busyMd },
  lg: { width: sizes.busyLg, height: sizes.busyLg },

  // The first facet is always lit, the last only once it's done.
  lit: { fill: colors.foreground },
  dim: { fill: colors.border },

  // Working: each of the middle four lit a quarter of a round after the last.
  pulse: (step: number) => ({
    fill: colors.border,
    animationName: pulse,
    animationDuration: motion.loop,
    animationTimingFunction: "ease-in-out",
    animationIterationCount: "infinite",
    animationDelay: `calc(${motion.loop} * ${step / 4} - ${motion.loop})`,
  }),

  // Done: the rest fill in, one after another, over half a round: done is
  // news, so it's quicker than the work was.
  fill: (step: number) => ({
    fill: colors.border,
    animationName: fillUp,
    animationDuration: `calc(${motion.loop} / 10)`,
    animationTimingFunction: "ease-out",
    animationFillMode: "forwards",
    animationDelay: `calc(${motion.loop} * ${step / 10})`,
  }),
});

/** The facets, first to last, as the old loader drew them. */
const FACETS = [
  "M26.317,91L0,75.806L0,45.417L25.317,30.8L25.317,61.188L51.635,76.383L26.317,91Z",
  "M53.635,74.074L53.635,47.152L76.951,60.613L53.635,74.074Z",
  "M51.635,74.074L27.317,60.034L27.317,31.954L51.635,45.994L51.635,74.074Z",
  "M51.633,43.683L28.317,30.221L51.633,16.761L51.633,43.683Z",
  "M77.953,58.882L77.953,30.799L53.633,16.758L53.633,44.841L77.953,58.882Z",
  "M104.269,15.606L78.951,0.989L54.635,15.027L79.953,29.644L79.953,58.879L104.269,44.841L104.269,15.606Z",
] as const;

/** When each facet fills in, once it's done: in tenths of a round. */
const FILL_ORDER = [0, 3, 2, 3, 4, 5] as const;

export interface BusyIconProps {
  /** `sm` beside text, `md` in a form, `lg` on its own. */
  size?: "sm" | "md" | "lg";

  /** The work is done: the facets fill in, and it says so. */
  complete?: boolean;

  /** What a screen reader hears while it works. Defaults to "Working". */
  label?: string;

  /** What a screen reader hears once it's done. Defaults to "Done". */
  completeLabel?: string;
}

/**
 * Something under way, as a button saves or a page loads, and then that
 * it's done. A status: a screen reader hears its label as it changes.
 */
const BusyIcon: FC<BusyIconProps> = ({
  size = "md",
  complete = false,
  label = "Working",
  completeLabel = "Done",
}) => (
  <span role="status" aria-busy={!complete}>
    <svg
      viewBox="0 0 104 104"
      role="img"
      aria-label={complete ? completeLabel : label}
      {...stylex.props(styles.icon, styles[size])}
    >
      <g transform="translate(0.054 6.194)">
        {FACETS.map((d, index) => {
          const first = index === 0;
          const last = index === FACETS.length - 1;
          const style = complete
            ? first
              ? styles.lit
              : styles.fill(FILL_ORDER[index])
            : first
              ? styles.lit
              : last
                ? styles.dim
                : styles.pulse(index - 1);
          // Keyed on the state, so the animation starts over when it changes.
          return (
            <path key={`${complete}-${index}`} d={d} {...stylex.props(style)} />
          );
        })}
      </g>
    </svg>
  </span>
);

export default BusyIcon;
