import * as stylex from "@stylexjs/stylex";
import type { FC, ReactNode } from "react";

import {
  colors,
  fonts,
  fontSizes,
  fontWeights,
  radii,
  space,
} from "../theme/tokens.stylex";

const styles = stylex.create({
  kbd: {
    display: "inline-flex",
    alignItems: "center",
    justifyContent: "center",
    minWidth: "1.5em",
    height: "1.5em",
    paddingInline: space.xxs,
    boxSizing: "border-box",
    borderWidth: 1,
    borderStyle: "solid",
    borderColor: colors.border,
    borderRadius: radii.sm,
    fontFamily: fonts.mono,
    fontSize: fontSizes.xs,
    fontWeight: fontWeights.medium,
    lineHeight: 1,
    color: colors.mutedForeground,
    whiteSpace: "nowrap",
  },
});

export interface KbdProps {
  /** A key, or keys pressed together: "Esc", "⌘ K". */
  children: ReactNode;
}

/** A key on the keyboard. */
const Kbd: FC<KbdProps> = ({ children }) => (
  <kbd {...stylex.props(styles.kbd)}>{children}</kbd>
);

export default Kbd;
