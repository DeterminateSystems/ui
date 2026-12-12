import * as stylex from "@stylexjs/stylex";
import type { FC } from "react";

import { gaps, type Gap, type LayoutProps, listProps } from "../theme/layout";

const styles = stylex.create({
  stack: {
    display: "flex",
    flexDirection: "column",
  },
  stretch: { alignItems: "stretch" },
  start: { alignItems: "flex-start" },
  center: { alignItems: "center" },
  end: { alignItems: "flex-end" },
});

export interface StackProps extends LayoutProps {
  /** The space between children, from the space scale: `md` by default. */
  gap?: Gap;
  /**
   * Where children sit across the stack's width: `stretch` (the default)
   * fills it, or `start`, `center` or `end` keeps each to its own width.
   */
  align?: "stretch" | "start" | "center" | "end";
}

/** Children in a column, evenly spaced. */
const Stack: FC<StackProps> = ({
  as: Element = "div",
  xstyle,
  gap = "md",
  align = "stretch",
  ...rest
}) => {
  const list = listProps(Element);
  return (
    <Element
      role={list.role}
      {...rest}
      {...stylex.props(
        list.style,
        styles.stack,
        gaps[gap],
        styles[align],
        xstyle,
      )}
    />
  );
};

export default Stack;
