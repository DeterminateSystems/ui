import * as stylex from "@stylexjs/stylex";
import type { FC } from "react";

import type { LayoutProps } from "../theme/layout";
import { media, sizes, space } from "../theme/tokens.stylex";

const styles = stylex.create({
  container: {
    boxSizing: "border-box",
    width: "100%",
    marginInline: "auto",
    paddingInline: {
      default: space.md,
      [media.sm]: space.lg,
      [media.md]: space.xl,
    },
  },
  sm: { maxWidth: sizes.containerSm },
  md: { maxWidth: sizes.containerMd },
  lg: { maxWidth: sizes.containerLg },
  xl: { maxWidth: sizes.containerXl },
  // Padding is the content's own: a container inside a padded surface.
  flush: { paddingInline: 0 },
});

export interface ContainerProps extends LayoutProps {
  /**
   * How wide it grows: `sm` (40rem) for prose, `md` (48rem), `lg` (64rem,
   * the default) or `xl` (80rem) for a full page.
   */
  size?: "sm" | "md" | "lg" | "xl";
  /** Drop the side padding, when what's around it already pads. */
  flush?: boolean;
}

/** Content centered at a readable width, padded from the screen's edges. */
const Container: FC<ContainerProps> = ({
  as: Element = "div",
  xstyle,
  size = "lg",
  flush = false,
  ...rest
}) => (
  <Element
    {...rest}
    {...stylex.props(
      styles.container,
      styles[size],
      flush && styles.flush,
      xstyle,
    )}
  />
);

export default Container;
