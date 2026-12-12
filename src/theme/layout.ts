import * as stylex from "@stylexjs/stylex";
import type { StyleXStyles } from "@stylexjs/stylex";
import type { HTMLAttributes } from "react";

import { space } from "./tokens.stylex";

/*
  What the layout components (Stack, Group, Grid, Container) share: a gap
  from the space scale, and the elements they can render as.
*/

/** A gap, named from the space scale, so every gap is a step of the unit. */
export const gaps = stylex.create({
  none: { gap: 0 },
  xxs: { gap: space.xxs },
  xs: { gap: space.xs },
  sm: { gap: space.sm },
  md: { gap: space.md },
  lg: { gap: space.lg },
  xl: { gap: space.xl },
});

/** A gap's name: a step of the space scale, or `none`. */
export type Gap = "none" | "xxs" | "xs" | "sm" | "md" | "lg" | "xl";

// The type and the styles name the same steps.
gaps satisfies Record<Gap, unknown>;

/**
 * A list's own margin, padding and bullets go: the layout spaces it.
 * `listProps` applies it, to lists only.
 */
const list = stylex.create({
  reset: { margin: 0, padding: 0, listStyle: "none" },
});

/**
 * For a layout rendered as a `ul` or `ol`: the list reset, and
 * `role="list"`, as Safari stops announcing a list without bullets as one.
 */
export function listProps(as: LayoutElement) {
  const isList = as === "ul" || as === "ol";
  return {
    role: isList ? ("list" as const) : undefined,
    style: isList ? list.reset : null,
  };
}

/**
 * The elements a layout can be, so it needn't add a `div` with no meaning:
 * a `ul` for a list, a `main` for the page's content.
 */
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

/**
 * The element's own attributes, passed through: not `className` or `style`,
 * as the look is the layout's. A layout that needs more wants a prop.
 */
export type LayoutProps = Omit<
  HTMLAttributes<HTMLElement>,
  "className" | "style"
> & {
  /** The element to render: `div` (the default), `ul`, `section`… */
  as?: LayoutElement;

  /**
   * StyleX styles of its own, after the layout's: how a component's part
   * adds its padding or rule to the layout it's built on. Spacing between
   * children stays the layout's `gap`.
   */
  xstyle?: StyleXStyles;
};
