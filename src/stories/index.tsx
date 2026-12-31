import type { Decorator } from "@storybook/react-vite";
import * as stylex from "@stylexjs/stylex";
import type { FC, ReactNode } from "react";
import { HiCheck } from "react-icons/hi2";

import Group from "../Group";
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

/* Story helpers. Not part of the library. */

const styles = stylex.create({
  check: {
    flexShrink: 0,
    width: sizes.iconSm,
    height: sizes.iconSm,
    // Level with the first line of text.
    marginBlockStart: `calc((1lh - ${sizes.iconSm}) / 2)`,
    color: colors.success,
  },
  width: (max: string) => ({ width: "100%", maxWidth: max }),

  text: { margin: 0, lineHeight: lineHeights.relaxed },
  sm: { fontSize: fontSizes.sm },
  base: { fontSize: fontSizes.base },
  lg: { fontSize: fontSizes.lg },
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

  sticky: {
    position: "sticky",
    insetBlockStart: space.lg,
    alignSelf: "start",
    flexShrink: 0,
  },

  box: {
    paddingBlock: space.sm,
    paddingInline: space.md,
    borderWidth: 1,
    borderStyle: "dashed",
    borderColor: colors.borderHover,
    borderRadius: radii.md,
    backgroundColor: colors.muted,
    // A long name, like `owner/repo`, breaks rather than overflow.
    overflowWrap: "anywhere",
    fontSize: fontSizes.sm,
  },
});

export const Width: FC<{ max: string; children: ReactNode }> = ({ max, children }) => (
  <div {...stylex.props(styles.width(max))}>{children}</div>
);

export const withWidth =
  (max: string): Decorator =>
  (Story) => (
    <Width max={max}>
      <Story />
    </Width>
  );

const heights = stylex.create({
  min: (min: string) => ({ minHeight: min }),
});

/** Room below the story, for a menu that opens down. */
export const withHeight =
  (min: string): Decorator =>
  (Story) => (
    <div {...stylex.props(heights.min(min))}>
      <Story />
    </div>
  );

/** Stops links off the story from navigating the preview away. */
export const withInertLinks: Decorator = (Story) => (
  <div
    onClickCapture={(event) => {
      if (
        event.target instanceof Element &&
        event.target.closest("a[href]:not([href^='#']):not([download])")
      ) {
        event.preventDefault();
      }
    }}
  >
    <Story />
  </div>
);

interface TextProps {
  size?: "sm" | "base" | "lg" | "display";
  muted?: boolean;
  children: ReactNode;
}

export const Text: FC<TextProps> = ({ size = "base", muted, children }) => (
  <p {...stylex.props(styles.text, styles[size], muted && styles.muted)}>{children}</p>
);

interface HeadingProps {
  as?: "h2" | "h3" | "h4";
  /** `sub` is a heading under an `lg` one, as Prose sets an `h3` under an `h2`. */
  size?: "sm" | "md" | "sub" | "lg" | "section";
  id?: string;
  children: ReactNode;
}

const headingSizes = stylex.create({
  sm: { fontSize: fontSizes.sm },
  md: {},
  sub: { fontSize: fontSizes.xl },
  lg: { fontSize: fontSizes.xxl },
  // As a landing page's sections have, such as `FeatureGrid`.
  section: { fontSize: fontSizes.section, letterSpacing: "-0.02em" },
});

export const Heading: FC<HeadingProps> = ({ as: Element = "h2", size = "md", id, children }) => (
  <Element id={id} {...stylex.props(styles.heading, headingSizes[size])}>
    {children}
  </Element>
);

const paddings = stylex.create({
  sm: { paddingBlock: space.sm },
  lg: { paddingBlock: space.lg },
  xl: { paddingBlock: space.xl },
});

/** Space above and below, as a page puts around its header, content, and footer. */
export const Padding: FC<{
  block: "sm" | "lg" | "xl";
  children: ReactNode;
}> = ({ block, children }) => <div {...stylex.props(paddings[block])}>{children}</div>;

/** Stays in view as the page scrolls past it: a sidebar beside the content. */
export const Sticky: FC<{ children: ReactNode }> = ({ children }) => (
  <div {...stylex.props(styles.sticky)}>{children}</div>
);

export const Placeholder: FC<{ children: ReactNode }> = ({ children }) => (
  <div {...stylex.props(styles.box)}>{children}</div>
);

/** A list of points, each ticked: what a plan gives you. */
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
