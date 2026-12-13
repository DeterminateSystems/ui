import * as stylex from "@stylexjs/stylex";
import type { FC, ReactElement, ReactNode } from "react";

import Container, { type ContainerProps } from "../Container";
import Group from "../Group";
import Stack from "../Stack";
import { colors, sizes, space } from "../theme/tokens.stylex";

const styles = stylex.create({
  // Full height keeps the footer at the bottom. Components inherit these colors.
  page: {
    minHeight: "100dvh",
    backgroundColor: colors.background,
    color: colors.foreground,
  },
  main: { flexGrow: 1, paddingBlock: space.xl },
  footer: {
    paddingBlock: space.lg,
    borderTopWidth: 1,
    borderTopStyle: "solid",
    borderTopColor: colors.border,
  },
  // Twice the panes' share of the row.
  content: {
    flexGrow: 2,
    flexShrink: 1,
    flexBasis: 0,
    minWidth: `min(100%, ${sizes.containerSm})`,
  },
  panes: {
    flexGrow: 1,
    flexShrink: 1,
    flexBasis: 0,
    minWidth: `min(100%, ${sizes.paneMin})`,
  },
});

export interface PageLayoutProps {
  /** Edge to edge, like a navbar. */
  header?: ReactNode;

  content: ReactNode;

  /** Beside the content, or under it on a narrow screen. */
  panes?: ReactElement[];

  footer?: ReactNode;

  /** `wide` (90rem), `full` (80rem, the default), or `narrow` (64rem), for FlakeHub's T shape. */
  width?: PageLayoutWidth;
}

export type PageLayoutWidth = "wide" | "full" | "narrow";

const containerSizes = {
  wide: "2xl",
  full: "xl",
  narrow: "lg",
} as const satisfies Record<PageLayoutWidth, ContainerProps["size"]>;

/** A page: header, content, side panes, and footer. Sets the page's colors. */
const PageLayout: FC<PageLayoutProps> = ({
  header,
  content,
  panes = [],
  footer,
  width = "full",
}) => (
  <Stack gap="none" xstyle={styles.page}>
    {header}
    <Container as="main" size={containerSizes[width]} xstyle={styles.main}>
      <Group gap="xl" align="start">
        <Stack gap="lg" xstyle={styles.content}>
          {content}
        </Stack>
        {panes.length > 0 && (
          <Stack as="aside" gap="lg" xstyle={styles.panes}>
            {panes.map((pane, index) => (
              <div key={pane.key ?? index}>{pane}</div>
            ))}
          </Stack>
        )}
      </Group>
    </Container>
    {footer != null && typeof footer !== "boolean" && (
      <footer {...stylex.props(styles.footer)}>{footer}</footer>
    )}
  </Stack>
);

export default PageLayout;
