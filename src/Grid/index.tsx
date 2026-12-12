import * as stylex from "@stylexjs/stylex";
import type { FC } from "react";

import { gaps, type Gap, type LayoutProps, listProps } from "../theme/layout";

const styles = stylex.create({
  grid: {
    display: "grid",
  },
  // As many columns as fit, each at least `min` wide, none wider than the
  // grid: one column, on a screen narrower than `min`.
  fit: (min: string) => ({
    gridTemplateColumns: `repeat(auto-fill, minmax(min(${min}, 100%), 1fr))`,
  }),
  fixed: (columns: number) => ({
    gridTemplateColumns: `repeat(${columns}, minmax(0, 1fr))`,
  }),
});

export interface GridProps extends LayoutProps {
  /** The space between cells, from the space scale: `md` by default. */
  gap?: Gap;
  /**
   * How narrow a column may get before the grid drops one: a length, like
   * `16rem` (the default). The grid fits as many columns as there's room
   * for, so it needs no breakpoints.
   */
  minChildWidth?: string;
  /** A fixed number of equal columns, in place of `minChildWidth`. */
  columns?: number;
}

/** Equal columns, as many as fit, cells evenly spaced. */
const Grid: FC<GridProps> = ({
  as: Element = "div",
  xstyle,
  gap = "md",
  minChildWidth = "16rem",
  columns,
  ...rest
}) => {
  const list = listProps(Element);
  return (
    <Element
      role={list.role}
      {...rest}
      {...stylex.props(
        styles.grid,
        gaps[gap],
        columns === undefined
          ? styles.fit(minChildWidth)
          : styles.fixed(columns),
        xstyle,
      )}
    />
  );
};

export default Grid;
