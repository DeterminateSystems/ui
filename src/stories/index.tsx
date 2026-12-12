import type { Decorator } from "@storybook/react-vite";
import * as stylex from "@stylexjs/stylex";
import type { FC, ReactNode } from "react";
import { HiCheck } from "react-icons/hi2";

import Container from "../Container";
import Group from "../Group";
import brandmark from "../../.storybook/public/detsys-brandmark.svg";
import Stack from "../Stack";
import {
  colors,
  fontSizes,
  fontWeights,
  lineHeights,
  radii,
  sizes,
  space,
} from "../theme/tokens.stylex";

/*
  Helpers for stories: the page around a component, so a story needn't
  write its own markup and styles for it. For stories only, and not part
  of the library: nothing here is exported from `src/index.ts`, and none
  of it has stories of its own.
*/

const styles = stylex.create({
  width: (max: string) => ({ width: "100%", maxWidth: max }),
  height: (min: string) => ({ minHeight: min }),
  page: { paddingBlock: space.xl },

  text: { margin: 0, lineHeight: lineHeights.relaxed },
  sm: { fontSize: fontSizes.sm },
  base: { fontSize: fontSizes.base },
  lg: { fontSize: fontSizes.lg },
  // A page's pitch, as FlakeHub's sign-in opens with.
  display: {
    fontSize: fontSizes.display,
    fontWeight: fontWeights.light,
    lineHeight: lineHeights.tight,
  },
  muted: { color: colors.mutedForeground },

  heading: {
    margin: 0,
    fontWeight: fontWeights.semibold,
    lineHeight: lineHeights.tight,
  },
  headingSm: { fontSize: fontSizes.sm },
  headingLg: { fontSize: fontSizes.xxl },

  // A stand-in for content, in the layouts' stories.
  box: {
    paddingBlock: space.sm,
    paddingInline: space.md,
    borderWidth: 1,
    borderStyle: "dashed",
    borderColor: colors.borderHover,
    borderRadius: radii.md,
    backgroundColor: colors.muted,
    fontSize: fontSizes.sm,
  },

  brandmark: { width: "auto", height: sizes.iconLg },

  check: {
    flexShrink: 0,
    width: sizes.iconSm,
    height: sizes.iconSm,
    // Level with the first line of text: the line's height, less its own.
    marginBlockStart: `calc((1lh - ${sizes.iconSm}) / 2)`,
    color: colors.success,
  },
});

/** Content at most `max` wide, and as wide as that when there's room. */
export const Width: FC<{ max: string; children: ReactNode }> = ({
  max,
  children,
}) => <div {...stylex.props(styles.width(max))}>{children}</div>;

/** A decorator: the story at most `max` wide. */
export const withWidth =
  (max: string): Decorator =>
  (Story) => (
    <Width max={max}>
      <Story />
    </Width>
  );

/**
 * A decorator: links off the site do nothing, so clicking one doesn't take
 * the preview away from the story. The component keeps its real links; the
 * click is swallowed on the way up.
 */
export const withInertLinks: Decorator = (Story) => (
  <div
    onClickCapture={(event) => {
      if (
        event.target instanceof Element &&
        event.target.closest("a[href^='http']:not([download])")
      ) {
        event.preventDefault();
      }
    }}
  >
    <Story />
  </div>
);

/**
 * A decorator: the story at least `min` tall, for something that opens
 * below it, like a menu, so the preview has room for it.
 */
export const withHeight =
  (min: string): Decorator =>
  (Story) => (
    <div {...stylex.props(styles.height(min))}>
      <Story />
    </div>
  );

interface TextProps {
  /** `base` (the default), `sm`, `lg`, or `display` for a page's pitch. */
  size?: "sm" | "base" | "lg" | "display";
  muted?: boolean;
  children: ReactNode;
}

/** A paragraph of running text, with no margin: a Stack spaces it. */
export const Text: FC<TextProps> = ({ size = "base", muted, children }) => (
  <p {...stylex.props(styles.text, styles[size], muted && styles.muted)}>
    {children}
  </p>
);

interface HeadingProps {
  /** The heading's level, from the page's outline: `h2` by default. */
  as?: "h2" | "h3" | "h4";
  /** `sm` labels a sample; `lg` heads a page. `md` sits between. */
  size?: "sm" | "md" | "lg";
  children: ReactNode;
}

/** A heading for a story's sections, or the page it shows. */
export const Heading: FC<HeadingProps> = ({
  as: Element = "h2",
  size = "md",
  children,
}) => (
  <Element
    {...stylex.props(
      styles.heading,
      size === "sm" && styles.headingSm,
      size === "lg" && styles.headingLg,
    )}
  >
    {children}
  </Element>
);

/** A list of points, each ticked: what a plan or a product gives you. */
export const Checklist: FC<{ items: ReactNode[] }> = ({ items }) => (
  <Stack as="ul" gap="sm">
    {items.map((item, i) => (
      <li key={i}>
        <Group gap="sm" align="start" wrap={false}>
          <HiCheck aria-hidden="true" {...stylex.props(styles.check)} />
          <span>{item}</span>
        </Group>
      </li>
    ))}
  </Stack>
);

/** A stand-in for content: what a layout's story lays out. */
export const Placeholder: FC<{ children: ReactNode }> = ({ children }) => (
  <div {...stylex.props(styles.box)}>{children}</div>
);

/** Determinate's brandmark, for a story's navbar: decoration beside a name. */
export const Brandmark: FC = () => (
  <img src={brandmark} alt="" {...stylex.props(styles.brandmark)} />
);

/** A page's content, under a navbar: centered, and spaced from it. */
export const PageBody: FC<{ children: ReactNode }> = ({ children }) => (
  <Container as="main" xstyle={styles.page}>
    <Stack gap="lg">{children}</Stack>
  </Container>
);

/**
 * HTML another tool rendered, with its stylesheet: Expressive Code's
 * blocks, say. Shown as it is, so the story shows what a site would.
 */
export const RenderedHTML: FC<{ html: string; css: string }> = ({
  html,
  css,
}) => (
  <>
    <style>{css}</style>
    <div dangerouslySetInnerHTML={{ __html: html }} />
  </>
);
