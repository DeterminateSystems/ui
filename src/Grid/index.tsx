import * as stylex from "@stylexjs/stylex";
import type { FC } from "react";

import { gaps, type Gap, type LayoutProps, listProps } from "../theme/layout";

const styles = stylex.create({
  grid: {
    display: "grid",
  },
  fit: (min: string) => ({
    gridTemplateColumns: `repeat(auto-fill, minmax(min(${min}, 100%), 1fr))`,
  }),
  fixed: (columns: number) => ({
    gridTemplateColumns: `repeat(${columns}, minmax(0, 1fr))`,
  }),
});

export interface GridProps extends LayoutProps {
  /** Defaults to `md`. */
  gap?: Gap;
  /** A column's minimum width. Defaults to `16rem`. */
  minChildWidth?: string;
  /** A fixed column count, instead of `minChildWidth`. */
  columns?: number;
}

/** Equal columns, as many as fit. */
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
