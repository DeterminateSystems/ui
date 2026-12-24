import * as stylex from "@stylexjs/stylex";
import type { FC, ReactNode } from "react";

import Backdrop, { type BrandByDefault } from "../Backdrop";
import Card from "../Card";
import Grid from "../Grid";
import Stack from "../Stack";
import {
  colors,
  fontSizes,
  fontWeights,
  lineHeights,
  mediaSteps,
  sizes,
  space,
} from "../theme/tokens.stylex";

const styles = stylex.create({
  centered: { textAlign: "center" },
  title: {
    maxWidth: "18ch",
    margin: 0,
    fontSize: fontSizes.hero,
    fontWeight: fontWeights.semibold,
    lineHeight: 1.08,
    color: colors.foreground,
    letterSpacing: "-0.025em",
    textWrap: "balance",
    textBoxTrim: "trim-start",
    textBoxEdge: "cap alphabetic",
  },
  description: {
    maxWidth: sizes.containerSm,
    margin: 0,
    paddingBlockEnd: { default: space.md, ":last-child": 0 },
    fontSize: fontSizes.xl,
    lineHeight: lineHeights.normal,
    color: colors.mutedForeground,
    textWrap: "pretty",
  },
});

/** The space above and below, which grows with the screen. */
const paddings = stylex.create({
  none: {},
  sm: {
    paddingBlock: {
      default: space.xl,
      [mediaSteps.md]: space["3xl"],
      [mediaSteps.lg]: space["5xl"],
      [mediaSteps.xl]: space["5xl"],
    },
  },
  base: {
    paddingBlock: {
      default: space["3xl"],
      [mediaSteps.md]: space["5xl"],
      [mediaSteps.lg]: space["7xl"],
      [mediaSteps.xl]: space["7xl"],
    },
  },
  lg: {
    paddingBlock: {
      default: space["4xl"],
      [mediaSteps.md]: space["6xl"],
      [mediaSteps.lg]: space["8xl"],
      [mediaSteps.xl]: space["8xl"],
    },
  },
});

export interface HeroProps {
  /** `start` (the default) or `center`, for which the buttons' `Group` takes `justify="center"`. */
  align?: "start" | "center";
  /** The space above and below: `none`, `sm`, `base` (the default), or `lg`. */
  padding?: "none" | "sm" | "base" | "lg";
  /** A `Hero.Title`, a `Hero.Description`, and a `Group` with a `Button` or two. */
  children: ReactNode;
  /** To the right on a wide screen, below on a narrower one: a `YouTubeEmbed` or a `Hero.Visual`. */
  aside?: ReactNode;
}

/** The top of a landing page: what it is, and with `aside`, a look at it. */
const Root: FC<HeroProps> = ({ align = "start", padding = "base", aside, children }) => {
  const copy = (
    <div {...stylex.props(align === "center" && styles.centered)}>
      <Stack align={align}>{children}</Stack>
    </div>
  );

  return (
    <div {...stylex.props(paddings[padding])}>
      {aside ? (
        <Grid columns={{ base: 1, lg: 2 }} gap="3xl" columnGap="5xl" align="center">
          {copy}
          {aside}
        </Grid>
      ) : (
        copy
      )}
    </div>
  );
};

export type HeroVisualProps = BrandByDefault & {
  /** A `CodeBlock`, a `Card` with `filled`, or an image. */
  children: ReactNode;
};

/** The thing itself, over color, `brand` by default: for the hero's `aside`. */
const Visual: FC<HeroVisualProps> = ({ backdrop = "brand", tone, children }) => (
  <Card>
    <Card.Columns stacked>
      <Card.Column backdrop={<Backdrop look={backdrop} tone={tone} crop="end" />}>
        {children}
      </Card.Column>
    </Card.Columns>
  </Card>
);

/** The page's `<h1>`. */
const Title: FC<{ children: ReactNode }> = ({ children }) => (
  <h1 {...stylex.props(styles.title)}>{children}</h1>
);

/** A sentence under the title. */
const Description: FC<{ children: ReactNode }> = ({ children }) => (
  <p {...stylex.props(styles.description)}>{children}</p>
);

const Hero = Object.assign(Root, { Title, Description, Visual });

export default Hero;
