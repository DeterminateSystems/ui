import * as stylex from "@stylexjs/stylex";
import type { FC, ReactElement, ReactNode } from "react";

import Container, { type ContainerProps } from "../Container";
import Group from "../Group";
import Stack from "../Stack";
import { colors, media, sizes, space } from "../theme/tokens.stylex";

const styles = stylex.create({
  // Full height keeps the footer at the bottom. Components inherit these colors.
  page: {
    minHeight: "100dvh",
    backgroundColor: colors.background,
    color: colors.foreground,
  },
  main: { flexGrow: 1 },
  // Each column pads itself, so a sticky one starts flush under the header.
  column: { paddingBlock: space.xl },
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
  // Beside a sidebar: the side columns match, and the content takes the rest.
  contentBesideSidebar: { flexGrow: 1, minWidth: 0 },
  side: { flexGrow: 0, flexShrink: 0, flexBasis: sizes.paneMin },
  // Below `md` the sidebar's contents are the site's to show, as a drawer say.
  sidebar: { display: { default: "contents", [media.md]: "flex" } },
  sticky: (top: string, maxHeight: string) => ({
    position: "sticky",
    top,
    maxHeight,
    overflowY: "auto",
  }),
  // The sidebar fills the window, so its contents can scroll inside it.
  fill: (height: string) => ({ height }),
  fromMd: { display: { default: "none", [media.md]: "flex" } },
  fromLg: { display: { default: "none", [media.lg]: "flex" } },
  fromXl: { display: { default: "none", [media.xl]: "flex" } },
});

const from = { md: styles.fromMd, lg: styles.fromLg, xl: styles.fromXl };

export interface PageLayoutProps {
  /** Edge to edge, like a navbar. */
  header?: ReactNode;

  /** Left of the content, from `md`. Below that it's the site's to show. */
  sidebar?: ReactNode;

  content: ReactNode;

  /** Beside the content, or under it on a narrow screen. */
  panes?: ReactElement[];

  /** Shows the panes from this breakpoint only, rather than under the content. */
  panesFrom?: "md" | "lg" | "xl";

  /**
   * Keeps the sidebar and panes in view as the page scrolls, this far from
   * the top: a sticky header's height. The sidebar then fills the window.
   */
  stickyTop?: string;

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

/** A page: header, sidebar, content, side panes, and footer. Sets the page's colors. */
const PageLayout: FC<PageLayoutProps> = ({
  header,
  sidebar,
  content,
  panes = [],
  panesFrom,
  stickyTop,
  footer,
  width = "full",
}) => {
  const hasSidebar = sidebar != null;
  const height = `calc(100dvh - ${stickyTop})`;
  const sticky = stickyTop != null && styles.sticky(stickyTop, height);

  return (
    <Stack gap="none" xstyle={styles.page}>
      {header}
      <Container as="main" size={containerSizes[width]} xstyle={styles.main}>
        <Group gap="xl" align="start" wrap={!hasSidebar}>
          {hasSidebar && (
            <Stack
              gap="lg"
              xstyle={[
                styles.column,
                styles.side,
                sticky,
                sticky && styles.fill(height),
                styles.sidebar,
              ]}
            >
              {sidebar}
            </Stack>
          )}
          <Stack
            gap="lg"
            xstyle={[
              styles.column,
              hasSidebar ? styles.contentBesideSidebar : styles.content,
            ]}
          >
            {content}
          </Stack>
          {panes.length > 0 && (
            <Stack
              as="aside"
              gap="lg"
              xstyle={[
                styles.column,
                hasSidebar ? styles.side : styles.panes,
                sticky,
                panesFrom != null && from[panesFrom],
              ]}
            >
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
};

export default PageLayout;
