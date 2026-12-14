import * as stylex from "@stylexjs/stylex";
import type { FC, PropsWithChildren } from "react";

import { colors, radii, space } from "../theme/tokens.stylex";

const styles = stylex.create({
  card: {
    display: "flex",
    flexDirection: "column",
    minHeight: 0,
    overflow: "hidden",
    borderWidth: 1,
    borderStyle: "solid",
    borderColor: colors.border,
    borderRadius: radii.xl,
    backgroundColor: colors.card,
    color: colors.foreground,
  },
});

const paddings = stylex.create({
  none: {},
  sm: { padding: space.md },
  base: { padding: space.lg },
  lg: { padding: space.xl },
});

export interface CardProps {
  /** The space inside the card. `none` for contents that pad themselves, or run to its edges. */
  padding?: keyof typeof paddings;
}

/** A surface set apart from the page: a thin border, large corners. */
const Card: FC<PropsWithChildren<CardProps>> = ({
  padding = "base",
  children,
}) => <div {...stylex.props(styles.card, paddings[padding])}>{children}</div>;

export default Card;
