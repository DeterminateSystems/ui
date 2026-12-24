import * as stylex from "@stylexjs/stylex";
import type { FC, ReactNode } from "react";

import Group from "../Group";
import Stack from "../Stack";
import { surface } from "../theme/styles";
import {
  colors,
  fontSizes,
  fontWeights,
  lineHeights,
  media,
  radii,
  space,
} from "../theme/tokens.stylex";
import Backdrop, { type SpotlightTone } from "./Backdrop";

export type { SpotlightTone } from "./Backdrop";

const styles = stylex.create({
  root: {
    display: "grid",
  },
  visualEnd: {
    gridTemplateColumns: {
      default: "minmax(0, 1fr)",
      [media.md]: "minmax(0, 3fr) minmax(0, 2fr)",
    },
  },
  visualStart: {
    gridTemplateColumns: {
      default: "minmax(0, 1fr)",
      [media.md]: "minmax(0, 2fr) minmax(0, 3fr)",
    },
  },
  pane: {
    display: "grid",
    gridTemplateColumns: "minmax(0, 1fr)",
    alignItems: "center",
    padding: {
      default: space.lg,
      [media.sm]: space.xl,
      [media.lg]: space["3xl"],
    },
  },
  visual: {
    position: "relative",
    overflow: "hidden",
    isolation: "isolate",
  },
  copyLast: { order: { default: 0, [media.md]: 1 } },

  title: {
    margin: 0,
    fontSize: { default: fontSizes.xxl, [media.lg]: fontSizes.display },
    fontWeight: fontWeights.semibold,
    lineHeight: lineHeights.tight,
    letterSpacing: "-0.015em",
    textWrap: "balance",
  },
  text: {
    margin: 0,
    fontSize: { default: fontSizes.base, [media.lg]: fontSizes.lg },
    lineHeight: lineHeights.relaxed,
    color: colors.mutedForeground,
    textWrap: "pretty",
  },
  actions: { paddingBlockStart: space.md },

  panel: {
    overflow: "hidden",
    padding: space.lg,
    borderRadius: radii.xl,
    backgroundColor: colors.card,
    color: colors.foreground,
  },
  flush: { padding: 0 },
});

/** Behind the visual: the brandmark's hexagons, up close. */
type SpotlightBackdrop =
  | {
      /** `tonal` (the default): the hexagons in shades of one tone. `pale`: one of them, on a tint. */
      backdrop?: "tonal" | "pale";
      /** `blue` (the default), `violet`, or `orange`. */
      tone?: SpotlightTone;
    }
  | {
      /** `brand`: the hexagons in the brand's own colors. The loudest: once a page. */
      backdrop: "brand";
      tone?: never;
    };

export type SpotlightProps = SpotlightBackdrop & {
  /** The visual's side, from `md` up: `end` (the default) or `start`. */
  side?: "start" | "end";
  /** Beside the visual: a `Spotlight.Title`, `Spotlight.Text`, and `Spotlight.Actions`. */
  children: ReactNode;
  /** What the copy's about, on the color: a `Spotlight.Panel`, or an image. */
  visual: ReactNode;
};

/** One claim, and a look at the thing itself beside it. */
const Root: FC<SpotlightProps> = ({
  backdrop = "tonal",
  tone = "blue",
  side = "end",
  visual,
  children,
}) => (
  <section
    {...stylex.props(
      surface.card,
      styles.root,
      side === "end" ? styles.visualEnd : styles.visualStart,
    )}
  >
    <div {...stylex.props(styles.pane, side === "start" && styles.copyLast)}>
      <Stack>{children}</Stack>
    </div>
    <div {...stylex.props(styles.pane, styles.visual)}>
      <Backdrop look={backdrop} tone={tone} side={side} />
      {visual}
    </div>
  </section>
);

export interface SpotlightTitleProps {
  /** Defaults to `h2`. */
  as?: "h1" | "h2" | "h3";
  children: ReactNode;
}

const Title: FC<SpotlightTitleProps> = ({ as: Element = "h2", children }) => (
  <Element {...stylex.props(styles.title)}>{children}</Element>
);

const Text: FC<{ children: ReactNode }> = ({ children }) => (
  <p {...stylex.props(styles.text)}>{children}</p>
);

/** A `Button` or two. */
const Actions: FC<{ children: ReactNode }> = ({ children }) => (
  <div {...stylex.props(styles.actions)}>
    <Group gap="sm">{children}</Group>
  </div>
);

export interface SpotlightPanelProps {
  /** `none` runs the contents to the panel's edges: a `CodeBlock`, a screenshot. */
  padding?: "base" | "none";
  children: ReactNode;
}

/** A surface for the visual, over the color. */
const Panel: FC<SpotlightPanelProps> = ({ padding = "base", children }) => (
  <div {...stylex.props(styles.panel, padding === "none" && styles.flush)}>{children}</div>
);

const Spotlight = Object.assign(Root, { Title, Text, Actions, Panel });

export default Spotlight;
