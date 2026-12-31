"use client";

import * as stylex from "@stylexjs/stylex";
import { barY, defineChart, text } from "@tanstack/charts";
import { Chart } from "@tanstack/charts/react";
import { scaleBand } from "@tanstack/charts/scales/band";
import { scaleLinear } from "@tanstack/charts/scales/linear";
import { tooltip } from "@tanstack/charts/tooltip";
import { useMemo, type FC } from "react";

import { a11y } from "../theme/styles";
import { chart, colors, fontSizes, lineHeights, radii } from "../theme/tokens.stylex";

const styles = stylex.create({
  figure: {
    width: "100%",
    color: colors.foreground,
    "--ts-chart-tooltip-background": colors.background,
    "--ts-chart-tooltip-color": colors.foreground,
    "--ts-chart-tooltip-border": `1px solid ${colors.border}`,
    "--ts-chart-tooltip-border-radius": radii.md,
    "--ts-chart-tooltip-shadow": "none",
    "--ts-chart-tooltip-font": `${fontSizes.xs} / ${lineHeights.normal} inherit`,
  },
});

export interface BarDatum {
  /** Unique, for React and the chart's own keys. */
  key: string;
  /** Under the bar: "Same day". */
  label: string;
  /** A second, quieter line under the label: "0 days". */
  sublabel?: string;
  value: number;
  /** Its paint, in place of the chart's: a status's color, say. */
  color?: string;
}

export interface BarChartProps {
  /** One bar per datum, in the order given. */
  data: readonly BarDatum[];
  /** Names the chart for screen readers: "Fixes by days to fix". */
  "aria-label": string;
  /** Every bar's color: one measure, one color. Defaults to the first series'. */
  color?: string;
  /** The number over each bar, and in its tooltip: a count by default; a share with `formatShare`. */
  format?: (value: number) => string;
  /** What a bar counts, in its tooltip: "Fixes". Defaults to "Value". */
  unit?: string;
  /** In pixels. Defaults to 260. The width is its container's. */
  height?: number;
}

const count = (n: number) => new Intl.NumberFormat("en-US").format(n);

/** Room over the tallest bar for its number, and under the baseline for the labels. */
const MARGIN = { top: 22, right: 4, bottom: 40, left: 4 };

/**
 * One measure across a few categories, as columns: a number over each bar
 * and its name under it, and the values listed for screen readers, so
 * nothing depends on reading a bar's height.
 */
const BarChart: FC<BarChartProps> = ({
  data,
  "aria-label": label,
  color = chart.series1,
  format = count,
  unit = "Value",
  height = 260,
}) => {
  const definition = useMemo(
    () =>
      defineChart({
        marks: [
          barY(data, {
            x: "label",
            y: "value",
            key: "key",
            fill: (datum) => datum.color ?? color,
            // Rounded at its end, square on the baseline.
            radius: { end: 4 },
            maxThickness: 24,
            // The bar under the pointer, or keyboard focus, steps toward the page.
            states: [
              {
                when: { focus: "key" },
                style: {
                  fill: ({ datum }) =>
                    `color-mix(in srgb, ${datum.color ?? color} 75%, ${colors.background})`,
                },
              },
            ],
          }),
          text(data, {
            x: "label",
            y: "value",
            key: "key",
            text: (datum) => format(datum.value),
            anchor: "middle",
            dy: -10,
            fill: "currentColor",
            fontSize: 12,
            fontWeight: 500,
          }),
          text(data, {
            x: "label",
            y: () => 0,
            key: "key",
            text: (datum) => datum.label,
            anchor: "middle",
            dy: 16,
            fill: "currentColor",
            fontSize: 13,
            fontWeight: 500,
          }),
          text(data, {
            x: "label",
            y: () => 0,
            key: "key",
            text: (datum) => datum.sublabel ?? "",
            anchor: "middle",
            dy: 30,
            fill: colors.mutedForeground,
            fontSize: 11,
          }),
        ],
        scales: {
          x: { scale: () => scaleBand().paddingInner(0.4).paddingOuter(0.2), axis: false },
          y: { scale: scaleLinear, axis: false },
        },
        margin: MARGIN,
        focusRing: false,
        tooltip: {
          use: tooltip,
          content: ([point]) =>
            point
              ? {
                  title: point.datum.label,
                  color: point.datum.color ?? color,
                  rows: [{ label: unit, value: format(point.datum.value) }],
                }
              : { rows: [] },
        },
      }),
    [data, color, format, unit],
  );

  return (
    <div {...stylex.props(styles.figure)}>
      <Chart
        definition={definition}
        height={height}
        initialWidth={320}
        ariaLabel={label}
        ariaDescription="The list after the chart has each bar's value."
      />
      <ul {...stylex.props(a11y.visuallyHidden)}>
        {data.map((datum) => (
          <li key={datum.key}>
            {datum.label}
            {datum.sublabel === undefined ? "" : ` (${datum.sublabel})`}: {format(datum.value)}
          </li>
        ))}
      </ul>
    </div>
  );
};

export default BarChart;
