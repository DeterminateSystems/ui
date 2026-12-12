import * as stylex from "@stylexjs/stylex";
import type { FC } from "react";

import { colors, motion, sizes } from "../theme/tokens.stylex";

// Facets start a quarter round apart, so the light moves as a wave.
const pulse = stylex.keyframes({
  "0%": { fill: colors.border },
  "25%": { fill: colors.foreground },
  "50%": { fill: colors.border },
  "100%": { fill: colors.border },
});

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

  lit: { fill: colors.foreground },
  dim: { fill: colors.border },

  pulse: (step: number) => ({
    fill: colors.border,
    animationName: pulse,
    animationDuration: motion.loop,
    animationTimingFunction: "ease-in-out",
    animationIterationCount: "infinite",
    animationDelay: `calc(${motion.loop} * ${step / 4} - ${motion.loop})`,
  }),

  fill: (step: number) => ({
    fill: colors.border,
    animationName: fillUp,
    animationDuration: `calc(${motion.loop} / 10)`,
    animationTimingFunction: "ease-out",
    animationFillMode: "forwards",
    animationDelay: `calc(${motion.loop} * ${step / 10})`,
  }),
});

const FACETS = [
  "M26.317,91L0,75.806L0,45.417L25.317,30.8L25.317,61.188L51.635,76.383L26.317,91Z",
  "M53.635,74.074L53.635,47.152L76.951,60.613L53.635,74.074Z",
  "M51.635,74.074L27.317,60.034L27.317,31.954L51.635,45.994L51.635,74.074Z",
  "M51.633,43.683L28.317,30.221L51.633,16.761L51.633,43.683Z",
  "M77.953,58.882L77.953,30.799L53.633,16.758L53.633,44.841L77.953,58.882Z",
  "M104.269,15.606L78.951,0.989L54.635,15.027L79.953,29.644L79.953,58.879L104.269,44.841L104.269,15.606Z",
] as const;

/** Each facet's fill delay, in tenths of a round. */
const FILL_ORDER = [0, 3, 2, 3, 4, 5] as const;

export interface BusyIconProps {
  size?: "sm" | "md" | "lg";

  complete?: boolean;

  /** Defaults to "Working". */
  label?: string;

  /** Defaults to "Done". */
  completeLabel?: string;
}

/** Determinate's hexagon loader, announced as a status. */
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
          // Restarts the animation when `complete` changes.
          return (
            <path key={`${complete}-${index}`} d={d} {...stylex.props(style)} />
          );
        })}
      </g>
    </svg>
  </span>
);

export default BusyIcon;
