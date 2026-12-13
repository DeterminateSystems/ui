import * as stylex from "@stylexjs/stylex";
import type { FC, ReactNode } from "react";

import Container, { type ContainerProps } from "../Container";
import Stack from "../Stack";
import { colors, space } from "../theme/tokens.stylex";

const styles = stylex.create({
  // Full height keeps the footer at the bottom. Components inherit these colors.
  page: {
    minHeight: "100dvh",
    backgroundColor: colors.background,
    color: colors.foreground,
  },
  main: {
    flexGrow: 1,
    paddingBlock: space.xl,
  },
  // Slim gutters, so the narrow content keeps more of its width.
  narrowMain: {
    paddingInline: space.sm,
  },
  footer: {
    paddingBlock: space.lg,
    borderTopWidth: 1,
    borderTopStyle: "solid",
    borderTopColor: colors.border,
  },
});

export interface PageLayoutProps {
  /** Edge to edge, like a navbar. */
  header?: ReactNode;

  content: ReactNode;

  footer?: ReactNode;

  /** `wide` (90rem, the default), or `narrow` (64rem, with slim gutters), so the content is narrower than the navbar. */
  width?: PageLayoutWidth;
}

export type PageLayoutWidth = "wide" | "narrow";

const containerSizes = {
  wide: "2xl",
  narrow: "lg",
} as const satisfies Record<PageLayoutWidth, ContainerProps["size"]>;

/** A page: header, content, and footer. Sets the page's colors. */
const PageLayout: FC<PageLayoutProps> = ({
  header,
  content,
  footer,
  width = "wide",
}) => (
  <Stack gap="none" xstyle={styles.page}>
    {header}
    <Container
      as="main"
      size={containerSizes[width]}
      xstyle={[styles.main, width === "narrow" && styles.narrowMain]}
    >
      <Stack gap="lg">{content}</Stack>
    </Container>
    {footer != null && typeof footer !== "boolean" && (
      <footer {...stylex.props(styles.footer)}>{footer}</footer>
    )}
  </Stack>
);

export default PageLayout;
