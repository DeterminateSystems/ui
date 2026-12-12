import * as stylex from "@stylexjs/stylex";
import type { StyleXStyles } from "@stylexjs/stylex";
import type { HTMLAttributes } from "react";

import { space } from "./tokens.stylex";

/* What Stack, Group, Grid, and Container share. */

export const gaps = stylex.create({
  none: { gap: 0 },
  xxs: { gap: space.xxs },
  xs: { gap: space.xs },
  sm: { gap: space.sm },
  md: { gap: space.md },
  lg: { gap: space.lg },
  xl: { gap: space.xl },
});

export type Gap = "none" | "xxs" | "xs" | "sm" | "md" | "lg" | "xl";

gaps satisfies Record<Gap, unknown>;

const list = stylex.create({
  reset: { margin: 0, padding: 0, listStyle: "none" },
});

/** Safari stops announcing an unbulleted list as a list without the role. */
export function listProps(as: LayoutElement) {
  const isList = as === "ul" || as === "ol";
  return {
    role: isList ? ("list" as const) : undefined,
    style: isList ? list.reset : null,
  };
}

export type LayoutElement =
  | "div"
  | "section"
  | "article"
  | "aside"
  | "header"
  | "footer"
  | "main"
  | "nav"
  | "ul"
  | "ol";

export type LayoutProps = Omit<
  HTMLAttributes<HTMLElement>,
  "className" | "style"
> & {
  /** Default `div`. */
  as?: LayoutElement;

  /** StyleX styles applied after the layout's own. */
  xstyle?: StyleXStyles;
};
