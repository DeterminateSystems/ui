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
  "2xl": { gap: space["2xl"] },
  "3xl": { gap: space["3xl"] },
  "4xl": { gap: space["4xl"] },
  "5xl": { gap: space["5xl"] },
  "6xl": { gap: space["6xl"] },
});

/** Only the gap between rows, after `gaps`. */
export const rowGaps = stylex.create({
  none: { rowGap: 0 },
  xxs: { rowGap: space.xxs },
  xs: { rowGap: space.xs },
  sm: { rowGap: space.sm },
  md: { rowGap: space.md },
  lg: { rowGap: space.lg },
  xl: { rowGap: space.xl },
  "2xl": { rowGap: space["2xl"] },
  "3xl": { rowGap: space["3xl"] },
  "4xl": { rowGap: space["4xl"] },
  "5xl": { rowGap: space["5xl"] },
  "6xl": { rowGap: space["6xl"] },
});

/** Only the gap between columns, after `gaps`. */
export const columnGaps = stylex.create({
  none: { columnGap: 0 },
  xxs: { columnGap: space.xxs },
  xs: { columnGap: space.xs },
  sm: { columnGap: space.sm },
  md: { columnGap: space.md },
  lg: { columnGap: space.lg },
  xl: { columnGap: space.xl },
  "2xl": { columnGap: space["2xl"] },
  "3xl": { columnGap: space["3xl"] },
  "4xl": { columnGap: space["4xl"] },
  "5xl": { columnGap: space["5xl"] },
  "6xl": { columnGap: space["6xl"] },
});

export type Gap =
  | "none"
  | "xxs"
  | "xs"
  | "sm"
  | "md"
  | "lg"
  | "xl"
  | "2xl"
  | "3xl"
  | "4xl"
  | "5xl"
  | "6xl";

gaps satisfies Record<Gap, unknown>;
rowGaps satisfies Record<Gap, unknown>;
columnGaps satisfies Record<Gap, unknown>;

/** The breakpoints a responsive value can change at, from `media`. */
export type Breakpoint = "sm" | "md" | "lg" | "xl";

/** A value for every width, or one from each breakpoint up. */
export type Responsive<T> = T | ({ base: T } & Partial<Record<Breakpoint, T>>);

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
  | "figure"
  | "li"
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
