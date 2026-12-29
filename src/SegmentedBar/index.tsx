import * as stylex from "@stylexjs/stylex";
import type { FC } from "react";

import Group from "../Group";
import { Anchor } from "../Link";
import { focusRing } from "../theme/styles";
import { colors, fontSizes, radii, sizes } from "../theme/tokens.stylex";
import type { BrandTone } from "../theme/tones";

/*
  A bar in parts: builds that passed, failed and wait, or how much of a disk
  each thing takes. The colors are brighter than text's, since they fill a
  shape, so they never stand alone: the legend, the tooltips and the bar's
  name for screen readers say what each part is.
*/
const styles = stylex.create({
  bar: {
    display: "flex",
    width: "100%",
    // A hairline between the parts, not space in a layout.
    gap: 2,
    overflow: "hidden",
    borderRadius: radii.full,
    backgroundColor: colors.muted,
  },
  sm: { height: sizes.barSm },
  md: { height: sizes.barMd },

  // A sliver still shows: three failures in 20,000 are worth seeing.
  part: (value: number) => ({
    flexGrow: value,
    flexShrink: 1,
    flexBasis: 0,
    minWidth: 3,
  }),
  rest: (value: number) => ({
    flexGrow: value,
    flexShrink: 1,
    flexBasis: 0,
  }),

  // A tone sets the color, and these fill with it.
  solid: { backgroundColor: "currentColor" },
  soft: {
    backgroundColor: `color-mix(in srgb, currentColor 35%, ${colors.background})`,
  },

  swatch: {
    flexShrink: 0,
    width: sizes.dot,
    height: sizes.dot,
    borderRadius: radii.xxs,
  },
  item: {
    fontSize: fontSizes.sm,
    fontVariantNumeric: "tabular-nums",
  },
  label: { color: colors.mutedForeground },
  link: {
    display: "block",
    borderRadius: radii.xs,
    color: "inherit",
    textDecoration: { default: "none", ":hover": "underline" },
    textDecorationColor: colors.mutedForeground,
  },
});

const tones = stylex.create({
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

export type SegmentedBarTone =
  | "neutral"
  | "info"
  | "success"
  | "highlight"
  | "warning"
  | "danger"
  | BrandTone;
tones satisfies Record<SegmentedBarTone, unknown>;

export type SegmentedBarSize = "sm" | "md";

export interface Segment {
  /** Unique, for React. */
  key: string;
  /** What it's a count of: "Running". */
  label: string;
  /** How much of the bar it takes, next to the others. At 0, it's left out. */
  value: number;
  /** A status, as `Badge`'s, or a brand color. Defaults to `neutral`. */
  tone?: SegmentedBarTone;
  /** A paler shade of its tone, for a second part of the same kind: cached, beside succeeded. */
  soft?: boolean;
  /** Where its entry in the legend goes: a list of just these, say. */
  href?: string;
}

interface SharedProps {
  /** In the order they show, from the start. */
  segments: readonly Segment[];
  /** How a value reads: a count by default. */
  format?: (value: number) => string;
}

// One locale, so a server and a browser write the same.
const count = new Intl.NumberFormat("en-US");
const formatCount = (value: number): string => count.format(value);

const shown = (segments: readonly Segment[]): Segment[] =>
  segments.filter((segment) => segment.value > 0);

const fill = ({ tone = "neutral", soft = false }: Segment) =>
  [tones[tone], soft ? styles.soft : styles.solid] as const;

export interface SegmentedBarProps extends SharedProps {
  /** What it measures: "Builds". Screen readers hear it, then the parts. */
  label: string;
  /** What a full bar comes to, to leave the rest empty. Defaults to the parts' sum. */
  total?: number;
  /** `md` (the default), or `sm`, for a table's row. */
  size?: SegmentedBarSize;
}

/** The parts of a whole, or how far along something is, in one bar. */
const SegmentedBar: FC<SegmentedBarProps> = ({
  segments,
  label,
  total,
  size = "md",
  format = formatCount,
}) => {
  const parts = shown(segments);
  const sum = parts.reduce((so, { value }) => so + value, 0);
  const rest = total === undefined ? 0 : Math.max(0, total - sum);
  const said = parts.map((part) => `${format(part.value)} ${part.label}`).join(", ");
  const of = total === undefined ? "" : ` of ${format(total)}`;

  return (
    <div
      role="img"
      aria-label={`${label}: ${said || format(0)}${of}`}
      {...stylex.props(styles.bar, styles[size])}
    >
      {parts.map((part) => (
        <span
          key={part.key}
          title={`${part.label}: ${format(part.value)}`}
          {...stylex.props(styles.part(part.value), fill(part))}
        />
      ))}
      {rest > 0 ? <span {...stylex.props(styles.rest(rest))} /> : null}
    </div>
  );
};

export type SegmentedBarLegendProps = SharedProps;

/** The bar's parts, named and counted, for under it. */
const Legend: FC<SegmentedBarLegendProps> = ({ segments, format = formatCount }) => (
  <Group as="ul" gap="md">
    {shown(segments).map((part) => {
      const entry = (
        <Group gap="xs" wrap={false}>
          <span aria-hidden="true" {...stylex.props(styles.swatch, fill(part))} />
          <span>{format(part.value)}</span>
          <span {...stylex.props(styles.label)}>{part.label}</span>
        </Group>
      );
      return (
        <li key={part.key} {...stylex.props(styles.item)}>
          {part.href === undefined ? (
            entry
          ) : (
            <Anchor href={part.href} {...stylex.props(focusRing.offset, styles.link)}>
              {entry}
            </Anchor>
          )}
        </li>
      );
    })}
  </Group>
);

export default Object.assign(SegmentedBar, { Legend });
