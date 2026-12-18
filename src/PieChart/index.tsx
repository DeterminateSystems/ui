"use client";

import * as stylex from "@stylexjs/stylex";
import { defineChart } from "@tanstack/charts";
import { pie, polar, radialArc } from "@tanstack/charts/polar";
import { Chart } from "@tanstack/charts/react";
import { tooltip } from "@tanstack/charts/tooltip";
import { useMemo, type FC, type ReactNode } from "react";

import Stack from "../Stack";
import { gaps } from "../theme/layout";
import {
  chart,
  colors,
  fontSizes,
  fontWeights,
  lineHeights,
  radii,
  space,
} from "../theme/tokens.stylex";

const styles = stylex.create({
  figure: {
    position: "relative",
    flexShrink: 0,
    // The tooltip's look, through the chart's own custom properties.
    "--ts-chart-tooltip-background": colors.background,
    "--ts-chart-tooltip-color": colors.foreground,
    "--ts-chart-tooltip-border": `1px solid ${colors.border}`,
    "--ts-chart-tooltip-border-radius": radii.md,
    "--ts-chart-tooltip-shadow": "none",
    "--ts-chart-tooltip-font": `${fontSizes.xs} / ${lineHeights.normal} inherit`,
  },
  size: (size: number) => ({ width: size, height: size }),
  // The total, in the hole: HTML, so it's set as the page's text is.
  center: {
    position: "absolute",
    inset: 0,
    display: "flex",
    flexDirection: "column",
    alignItems: "center",
    justifyContent: "center",
    pointerEvents: "none",
  },
  total: {
    fontSize: fontSizes.display,
    fontWeight: fontWeights.semibold,
    lineHeight: 1,
    letterSpacing: "-0.02em",
    color: colors.foreground,
  },
  totalLabel: {
    marginBlockStart: space.xxs,
    fontSize: fontSizes.xs,
    color: colors.mutedForeground,
  },
  legend: {
    width: "100%",
    margin: 0,
    padding: 0,
    listStyle: "none",
    fontSize: fontSizes.sm,
    lineHeight: lineHeights.normal,
  },
  row: {
    display: "grid",
    gridTemplateColumns: "minmax(0, 1fr) auto 3.5rem",
    alignItems: "center",
    columnGap: space.sm,
    paddingBlock: space.xs,
    borderBlockStartWidth: {
      default: 1,
      ":first-child": 0,
    },
    borderBlockStartStyle: "solid",
    borderBlockStartColor: colors.border,
    color: colors.foreground,
  },
  name: {
    display: "flex",
    alignItems: "center",
    minWidth: 0,
  },
  swatch: {
    flexShrink: 0,
    width: "0.75rem",
    height: "0.75rem",
    borderRadius: radii.xs,
  },
  number: {
    textAlign: "end",
    fontVariantNumeric: "tabular-nums",
  },
  share: {
    textAlign: "end",
    fontVariantNumeric: "tabular-nums",
    color: colors.mutedForeground,
  },
  fill: (color: string) => ({ backgroundColor: color }),
});

/** The series' colors, in order: a slot per part, never cycled. */
export const SERIES = [
  chart.series1,
  chart.series2,
  chart.series3,
  chart.series4,
  chart.series5,
  chart.series6,
] as const;

export interface ChartDatum {
  /** Unique, for React and the chart's own keys. */
  key: string;
  label: string;
  value: number;
  /** Its paint, in place of its slot's: a status's color, say. */
  color?: string;
}

/** A share as a person reads it: "46%", "0.4%", "<0.1%". */
export function formatShare(fraction: number): string {
  if (fraction === 0) {
    return "0%";
  }
  if (fraction < 0.001) {
    return "<0.1%";
  }
  return `${new Intl.NumberFormat("en-US", { maximumFractionDigits: fraction < 0.1 ? 1 : 0 }).format(fraction * 100)}%`;
}

export interface PieChartProps {
  /** The parts, in the order to draw and list them: at most six; fold the rest into "Other". */
  data: readonly ChartDatum[];
  /** Names the chart for screen readers: "Tracked CVEs by status". */
  "aria-label": string;
  /** Under the total, in the hole: "tracked". Leave it out for no total. */
  totalLabel?: ReactNode;
  /** What a part counts, in its tooltip: "CVEs". Defaults to "Count". */
  unit?: string;
  /** The ring's width and height, in pixels. Defaults to 200. */
  size?: number;
  /** The hole, as a share of the radius: 0 for a pie. Defaults to 0.68. */
  hole?: number;
  /** The list of parts under it, each with its count and share. Defaults to `true`. */
  legend?: boolean;
}

const number = (n: number) => new Intl.NumberFormat("en-US").format(n);

/**
 * How one whole splits into a few parts, as a ring: the total in the
 * middle, and every part's count and share listed under it, so nothing
 * depends on reading an angle or telling two colors apart.
 */
const PieChart: FC<PieChartProps> = ({
  data,
  "aria-label": label,
  totalLabel,
  unit = "Count",
  size = 200,
  hole = 0.68,
  legend = true,
}) => {
  const total = data.reduce((sum, part) => sum + part.value, 0);
  const parts = data.map((part, i) => ({
    ...part,
    fill: part.color ?? SERIES[i % SERIES.length],
    fraction: total === 0 ? 0 : part.value / total,
  }));

  const definition = useMemo(() => {
    // An empty part would still cost a gap: it stays in the list, not the ring.
    const drawn = parts.filter((part) => part.value > 0);
    return defineChart({
      marks: [
        polar({
          marks: [
            // Gaps between the parts. A ring's are angles; a pie's are padded
            // to an even width, so they run parallel to the middle rather
            // than closing to a point there.
            radialArc(pie(drawn, { value: "value", gapAngle: hole > 0 ? 0.03 : 0 }), {
              innerRadius: ({ radius }: { radius: number }) => radius * hole,
              cornerRadius: 4,
              color: "key",
              key: "key",
              ...(hole > 0
                ? {}
                : { padAngle: () => 0.03, padRadius: ({ radius }: { radius: number }) => radius }),
            }),
          ],
          scales: { angle: null, radius: null },
        }),
      ],
      scales: { x: null, y: null },
      margin: 2,
      color: { domain: drawn.map((part) => part.key), range: drawn.map((part) => part.fill) },
      tooltip: {
        use: tooltip,
        content: ([point]) =>
          point
            ? {
                title: point.datum.label,
                color: point.color,
                rows: [
                  { label: unit, value: number(point.datum.value) },
                  { label: "Share", value: formatShare(point.datum.fraction) },
                ],
              }
            : { rows: [] },
      },
    });
  }, [parts, hole, unit]);

  return (
    <Stack gap="lg" align="center">
      <div {...stylex.props(styles.figure, styles.size(size))}>
        <Chart
          definition={definition}
          width={size}
          height={size}
          ariaLabel={label}
          ariaDescription={
            legend ? "The list under the chart has each part's count and share." : undefined
          }
        />
        {totalLabel === undefined || hole === 0 ? null : (
          <div aria-hidden="true" {...stylex.props(styles.center)}>
            <span {...stylex.props(styles.total)}>{number(total)}</span>
            <span {...stylex.props(styles.totalLabel)}>{totalLabel}</span>
          </div>
        )}
      </div>
      {legend ? (
        <ul role="list" aria-label={`${label}: count and share`} {...stylex.props(styles.legend)}>
          {parts.map((part) => (
            <li key={part.key} {...stylex.props(styles.row)}>
              <span {...stylex.props(styles.name, gaps.xs)}>
                <span aria-hidden="true" {...stylex.props(styles.swatch, styles.fill(part.fill))} />
                {part.label}
              </span>
              <span {...stylex.props(styles.number)}>{number(part.value)}</span>
              <span {...stylex.props(styles.share)}>{formatShare(part.fraction)}</span>
            </li>
          ))}
        </ul>
      ) : null}
    </Stack>
  );
};

export default PieChart;
