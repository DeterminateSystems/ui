import * as stylex from "@stylexjs/stylex";
import type { FC, ReactNode } from "react";

import Container, { type ContainerProps } from "../Container";
import Stack from "../Stack";
import { colors, space } from "../theme/tokens.stylex";

const styles = stylex.create({
  // Full height, with the main part growing, keeps the footer at the bottom.
  // Components inherit these colors.
  page: {
    display: "flex",
    flexDirection: "column",
    minHeight: "100dvh",
    backgroundColor: colors.background,
    color: colors.foreground,
  },
  // A container, so the narrow width steps by the space it has.
  main: {
    containerType: "inline-size",
    flexGrow: 1,
    paddingBlock: space.xl,
  },
  footer: {
    paddingBlock: space.lg,
  },
});

export interface PageLayoutProps {
  /** Edge to edge, like a navbar. */
  header?: ReactNode;

  content: ReactNode;

  footer?: ReactNode;

  /** `wide` (90rem, the default), or `narrow` (80rem, stepped, with slim gutters), so the content is narrower than the navbar. */
  width?: PageLayoutWidth;
}

export type PageLayoutWidth = "wide" | "narrow";

// Narrow has slim gutters, so its content keeps more of its width.
const containers = {
  wide: { size: "2xl", gutters: "base" },
  narrow: { size: "xl", gutters: "slim", stepped: true },
} as const satisfies Record<PageLayoutWidth, ContainerProps>;

/** A page: header, content, and footer. Sets the page's colors. */
const PageLayout: FC<PageLayoutProps> = ({
  header,
  content,
  footer,
  width = "wide",
}) => (
  <div {...stylex.props(styles.page)}>
    {header}
    <main {...stylex.props(styles.main)}>
      <Container {...containers[width]}>
        <Stack gap="lg">{content}</Stack>
      </Container>
    </main>
    {footer != null && typeof footer !== "boolean" && (
      <footer {...stylex.props(styles.footer)}>{footer}</footer>
    )}
  </div>
);

export default PageLayout;
