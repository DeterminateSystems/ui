import * as stylex from "@stylexjs/stylex";
import type { FC } from "react";

import {
  type Breakpoint,
  columnGaps,
  gaps,
  type Gap,
  type LayoutProps,
  listProps,
  type Responsive,
  rowGaps,
} from "../theme/layout";
import { mediaSteps } from "../theme/tokens.stylex";

const repeat = (columns: number) => `repeat(${columns}, minmax(0, 1fr))`;

const styles = stylex.create({
  grid: {
    display: "grid",
  },
  start: { alignItems: "start" },
  center: { alignItems: "center" },
  stretch: { alignItems: "stretch" },
  fit: (min: string) => ({
    gridTemplateColumns: `repeat(auto-fill, minmax(min(${min}, 100%), 1fr))`,
  }),
  fixed: (base: string, sm: string, md: string, lg: string, xl: string) => ({
    gridTemplateColumns: {
      default: base,
      [mediaSteps.sm]: sm,
      [mediaSteps.md]: md,
      [mediaSteps.lg]: lg,
      [mediaSteps.xl]: xl,
    },
  }),
});

const BREAKPOINTS: readonly Breakpoint[] = ["sm", "md", "lg", "xl"];

/** Each breakpoint's column count, carried up from the last one set. */
function columnsAt(columns: Responsive<number>): string[] {
  if (typeof columns === "number") {
    return Array.from({ length: 5 }, () => repeat(columns));
  }
  let current = columns.base;
  return [
    repeat(current),
    ...BREAKPOINTS.map((breakpoint) => {
      current = columns[breakpoint] ?? current;
      return repeat(current);
    }),
  ];
}

export interface GridProps extends LayoutProps {
  /** Defaults to `md`. */
  gap?: Gap;
  /** The gap between rows, in place of `gap`'s. */
  rowGap?: Gap;
  /** The gap between columns, in place of `gap`'s. */
  columnGap?: Gap;
  /** A column's minimum width. Defaults to `16rem`. */
  minChildWidth?: string;
  /**
   * A fixed column count, instead of `minChildWidth`: one for every width, or
   * `{ base: 1, sm: 2, lg: 3 }` for a count from each breakpoint up.
   */
  columns?: Responsive<number>;
  /** How a row's items line up. Defaults to `stretch`. */
  align?: "stretch" | "start" | "center";
}

/** Equal columns, as many as fit, or as many as `columns` says. */
const Grid: FC<GridProps> = ({
  as: Element = "div",
  gap = "md",
  rowGap,
  columnGap,
  minChildWidth = "16rem",
  columns,
  align = "stretch",
  ...rest
}) => {
  const list = listProps(Element);
  const [base, sm, md, lg, xl] = columns === undefined ? [] : columnsAt(columns);
  return (
    <Element
      role={list.role}
      {...rest}
      {...stylex.props(
        list.style,
        styles.grid,
        styles[align],
        gaps[gap],
        rowGap !== undefined && rowGaps[rowGap],
        columnGap !== undefined && columnGaps[columnGap],
        columns === undefined ? styles.fit(minChildWidth) : styles.fixed(base, sm, md, lg, xl),
      )}
    />
  );
};

export default Grid;
