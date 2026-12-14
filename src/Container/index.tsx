import * as stylex from "@stylexjs/stylex";
import type { FC } from "react";

import type { LayoutProps } from "../theme/layout";
import { mediaSteps, sizes, space, steps } from "../theme/tokens.stylex";

const styles = stylex.create({
  container: {
    boxSizing: "border-box",
    width: "100%",
    marginInline: "auto",
  },
  sm: { maxWidth: sizes.containerSm },
  md: { maxWidth: sizes.containerMd },
  lg: { maxWidth: sizes.containerLg },
  xl: { maxWidth: sizes.containerXl },
  "2xl": { maxWidth: sizes.container2xl },
  // Width snaps to the breakpoint below the container's, and the size caps it.
  stepped: {
    width: {
      default: "100%",
      [steps.sm]: sizes.containerSm,
      [steps.md]: sizes.containerMd,
      [steps.lg]: sizes.containerLg,
      [steps.xl]: sizes.containerXl,
    },
  },
  // Gutters.
  base: {
    paddingInline: {
      default: space.md,
      [mediaSteps.sm]: space.lg,
      [mediaSteps.md]: space.xl,
      [mediaSteps.lg]: space.xl,
      [mediaSteps.xl]: space.xl,
    },
  },
  slim: { paddingInline: space.sm },
  none: { paddingInline: 0 },
});

export interface ContainerProps extends LayoutProps {
  /** `sm` 40rem, `md` 48rem, `lg` 64rem (the default), `xl` 80rem, `2xl` 90rem. */
  size?: "sm" | "md" | "lg" | "xl" | "2xl";
  /** Space at the sides: `base` grows with the screen, `slim` stays small. */
  gutters?: "base" | "slim" | "none";
  /**
   * Snap to the breakpoint below the width of the nearest container (an
   * element with `container-type`), rather than grow to fill it.
   */
  stepped?: boolean;
}

/** Centered content at a maximum width. */
const Container: FC<ContainerProps> = ({
  as: Element = "div",
  size = "lg",
  gutters = "base",
  stepped = false,
  ...rest
}) => (
  <Element
    {...rest}
    {...stylex.props(
      styles.container,
      styles[size],
      styles[gutters],
      stepped && styles.stepped,
    )}
  />
);

export default Container;
