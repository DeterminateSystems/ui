import * as stylex from "@stylexjs/stylex";
import type { FC, ReactElement, ReactNode } from "react";

import Container, { type ContainerProps } from "../Container";
import Group from "../Group";
import Stack from "../Stack";
import { colors, sizes, space } from "../theme/tokens.stylex";

const styles = stylex.create({
  // At least a screen tall, so the footer sits at the bottom of a short
  // page. The page's own colors are here, not on any component: they
  // inherit them from it.
  page: {
    minHeight: "100dvh",
    backgroundColor: colors.background,
    color: colors.foreground,
  },
  // Room over and under the page, whether or not a header is above it.
  main: { flexGrow: 1, paddingBlock: space.xl },
  // Set off from the page by a rule, as the navbar is above it.
  footer: {
    paddingBlock: space.lg,
    borderTopWidth: 1,
    borderTopStyle: "solid",
    borderTopColor: colors.border,
  },
  // The page's own content: two shares of the row, and never narrower than
  // prose, or the screen. Beside it, the panes take one share.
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
  /** Over the page, edge to edge: a navbar, and a banner over it, say. */
  header?: ReactNode;

  /** The page itself. */
  content: ReactNode;

  /**
   * Side panes beside the content, which wrap under it on a narrow screen:
   * a table of contents, say. Each is keyed by its own key, or else its place.
   */
  panes?: ReactElement[];

  /** Under the page, at the bottom of the screen on a short one. */
  footer?: ReactNode;

  /**
   * How wide the content grows: `full`, as wide as the navbar (80rem), or
   * `narrow` (64rem), so that on a wide screen the navbar and the content
   * make a T, as on FlakeHub. Defaults to `full`.
   */
  width?: PageLayoutWidth;
}

/** How wide a page's content grows. */
export type PageLayoutWidth = "full" | "narrow";

const containerSizes = {
  full: "xl",
  narrow: "lg",
} as const satisfies Record<PageLayoutWidth, ContainerProps["size"]>;

/**
 * A site's page: a header, the content (and side panes), and a footer, on
 * the page's background, white or near-black as the scheme has it.
 */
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
