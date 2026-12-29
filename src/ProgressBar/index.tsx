import { Progress } from "@base-ui/react/progress";
import * as stylex from "@stylexjs/stylex";
import type { FC } from "react";

import { bar, barTones } from "../theme/styles";
import { motion, radii } from "../theme/tokens.stylex";
import type { BarTone } from "../theme/tones";

const REDUCED_MOTION = "@media (prefers-reduced-motion: reduce)";

/** How much of the track the moving part covers. */
const MOVING = "40%";

const across = stylex.keyframes({
  from: { insetInlineStart: `-${MOVING}` },
  to: { insetInlineStart: "100%" },
});

const fade = stylex.keyframes({
  "0%": { opacity: 0.3 },
  "50%": { opacity: 0.8 },
  "100%": { opacity: 0.3 },
});

const styles = stylex.create({
  track: { position: "relative" },
  // Base UI sets its width.
  known: {
    height: "100%",
    borderRadius: radii.full,
    transitionProperty: "width",
    transitionTimingFunction: motion.easing,
    transitionDuration: motion.duration,
  },
  // With reduced motion, the whole track fades, slowly, rather than a part of it moving.
  unknown: {
    position: "absolute",
    insetBlock: 0,
    insetInlineStart: 0,
    width: { default: MOVING, [REDUCED_MOTION]: "100%" },
    borderRadius: radii.full,
    animationName: { default: across, [REDUCED_MOTION]: fade },
    animationDuration: {
      default: `calc(${motion.loop} * 3)`,
      [REDUCED_MOTION]: motion.calm,
    },
    animationTimingFunction: "ease-in-out",
    animationIterationCount: "infinite",
  },
});

export type ProgressBarSize = "sm" | "md";

export interface ProgressBarProps {
  /** What is under way: "Uploading". Screen readers hear it, so say it on the page too. */
  label: string;
  /** How far along it is, from 0 to `max`, or `null` when there's no telling. */
  value: number | null;
  /** What `value` is when it's done. Defaults to 100. */
  max?: number;
  /** How screen readers hear the value, such as "3 of 12 files". Defaults to a percentage. */
  valueText?: string;
  /** A status, as `Badge`'s, or a brand color. Defaults to `info`. */
  tone?: BarTone;
  /** `md` (the default), or `sm`, for a table's row. */
  size?: ProgressBarSize;
}

/** How far along one thing is. For the parts of a whole, there's `SegmentedBar`. */
const ProgressBar: FC<ProgressBarProps> = ({
  label,
  value,
  max = 100,
  valueText,
  tone = "info",
  size = "md",
}) => {
  const known = value === null ? null : Math.min(Math.max(value, 0), max);
  const percentage = known === null ? undefined : `${Math.round((known / max) * 100)}%`;

  return (
    <Progress.Root
      value={known}
      max={max}
      aria-label={label}
      // Base UI's own is right only for a `max` of 100.
      aria-valuetext={valueText ?? percentage}
    >
      <Progress.Track {...stylex.props(bar.track, bar[size], styles.track)}>
        <Progress.Indicator
          {...stylex.props(
            bar.fill,
            barTones[tone],
            known === null ? styles.unknown : styles.known,
          )}
        />
      </Progress.Track>
    </Progress.Root>
  );
};

export default ProgressBar;
