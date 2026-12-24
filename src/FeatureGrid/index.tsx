"use client";

import * as stylex from "@stylexjs/stylex";
import { createContext, useContext, type FC, type ReactNode } from "react";
import type { IconType } from "react-icons";

import Card from "../Card";
import Grid from "../Grid";
import Stack from "../Stack";
import {
  colors,
  fontSizes,
  fontWeights,
  lineHeights,
  media,
  radii,
  sizes,
  space,
} from "../theme/tokens.stylex";
import type { BrandTone } from "../theme/tones";

const styles = stylex.create({
  centered: { textAlign: "center" },
  title: {
    margin: 0,
    fontSize: fontSizes.section,
    fontWeight: fontWeights.semibold,
    lineHeight: lineHeights.tight,
    letterSpacing: "-0.02em",
    color: colors.foreground,
    textWrap: "balance",
  },
  description: {
    maxWidth: sizes.containerSm,
    margin: 0,
    fontSize: fontSizes.lg,
    lineHeight: lineHeights.relaxed,
    color: colors.mutedForeground,
    textWrap: "pretty",
  },

  // Its icon, title, and description are rows of the grid, so they line up across a row of panels.
  // Each has a rule before and above it, and the frame hides the outermost.
  panel: {
    display: "grid",
    gridRow: "span 3",
    gridTemplateRows: "subgrid",
    rowGap: space.sm,
    marginBlockStart: -1,
    marginInlineStart: -1,
    padding: { default: space.lg, [media.sm]: space.xl },
    borderWidth: 0,
    borderBlockStartWidth: 1,
    borderInlineStartWidth: 1,
    borderStyle: "solid",
    borderColor: colors.border,
  },
  icon: {
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
    marginBlockEnd: space.xs,
  },
  plain: { width: sizes.iconXl, height: sizes.iconXl },
  square: {
    width: sizes.cardIcon,
    height: sizes.cardIcon,
    borderRadius: radii.lg,
    color: colors.primaryForeground,
  },
  hexagon: {
    width: `calc(${sizes.cardIcon} * 0.866)`,
    height: sizes.cardIcon,
    clipPath: "polygon(50% 0, 100% 25%, 100% 75%, 50% 100%, 0 75%, 0 25%)",
    color: colors.primaryForeground,
  },
  glyph: { width: sizes.iconMd, height: sizes.iconMd },
  glyphPlain: { width: "100%", height: "100%" },
});

const plainTones = stylex.create({
  red: { color: colors.red },
  yellow: { color: colors.yellow },
  orange: { color: colors.orange },
  magenta: { color: colors.magenta },
  violet: { color: colors.violet },
  skyBlue: { color: colors.skyBlue },
  oceanBlue: { color: colors.oceanBlue },
});

const solidTones = stylex.create({
  red: { backgroundColor: colors.redSolid },
  yellow: { backgroundColor: colors.yellowSolid, color: colors.onBright },
  orange: { backgroundColor: colors.orangeSolid, color: colors.onBright },
  magenta: { backgroundColor: colors.magentaSolid },
  violet: { backgroundColor: colors.violetSolid },
  skyBlue: { backgroundColor: colors.skyBlueSolid, color: colors.onBright },
  oceanBlue: { backgroundColor: colors.oceanBlueSolid },
});

const layouts = {
  2: { base: 1, md: 2 },
  3: { base: 1, lg: 3 },
  4: { base: 1, md: 2, xl: 4 },
} as const;

export type FeatureGridIconShape = "plain" | "square" | "hexagon";

const IconShapeContext = createContext<FeatureGridIconShape>("plain");

export interface FeatureGridProps {
  title: ReactNode;
  /** A sentence under the title. */
  description?: ReactNode;
  /** Where the title and description sit: `start` (the default) or `center`. */
  align?: "start" | "center";
  /** Behind every icon: nothing (`plain`, the default), or a solid `square` or `hexagon`. */
  iconShape?: FeatureGridIconShape;
  /** Panels to a row on a wide screen: 3 by default. */
  columns?: 2 | 3 | 4;
  /** The `FeatureGrid.Panel`s, as many as there are. */
  children: ReactNode;
}

/** A section of a landing page: a title, a sentence, and panels in one frame. */
const Root: FC<FeatureGridProps> = ({
  title,
  description,
  align = "start",
  iconShape = "plain",
  columns = 3,
  children,
}) => (
  <Stack gap="2xl">
    <div {...stylex.props(align === "center" && styles.centered)}>
      <Stack gap="sm" align={align}>
        <h2 {...stylex.props(styles.title)}>{title}</h2>
        {description ? <p {...stylex.props(styles.description)}>{description}</p> : null}
      </Stack>
    </div>
    <Card padding="none">
      <Grid columns={layouts[columns]} gap="none">
        <IconShapeContext.Provider value={iconShape}>{children}</IconShapeContext.Provider>
      </Grid>
    </Card>
  </Stack>
);

export interface FeatureGridPanelProps {
  icon: IconType;
  /** The color of the icon, or of the shape behind it. Defaults to `oceanBlue`. */
  tone?: BrandTone;
  title: ReactNode;
  /** The description. */
  children: ReactNode;
}

/** One feature: its icon, its title, and a sentence or two. */
const Panel: FC<FeatureGridPanelProps> = ({ icon: Icon, tone = "oceanBlue", title, children }) => {
  const shape = useContext(IconShapeContext);
  const plain = shape === "plain";
  return (
    <div {...stylex.props(styles.panel)}>
      <span
        aria-hidden="true"
        {...stylex.props(styles.icon, styles[shape], plain ? plainTones[tone] : solidTones[tone])}
      >
        <Icon {...stylex.props(plain ? styles.glyphPlain : styles.glyph)} />
      </span>
      <Card.Title>{title}</Card.Title>
      <Card.Description>{children}</Card.Description>
    </div>
  );
};

const FeatureGrid = Object.assign(Root, { Panel });

export default FeatureGrid;
