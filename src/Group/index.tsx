import * as stylex from "@stylexjs/stylex";
import type { FC } from "react";

import { gaps, type Gap, type LayoutProps, listProps } from "../theme/layout";

const styles = stylex.create({
  group: {
    display: "flex",
    flexWrap: "wrap",
  },
  nowrap: { flexWrap: "nowrap" },

  alignStart: { alignItems: "flex-start" },
  alignCenter: { alignItems: "center" },
  alignEnd: { alignItems: "flex-end" },
  alignBaseline: { alignItems: "baseline" },

  justifyStart: { justifyContent: "flex-start" },
  justifyCenter: { justifyContent: "center" },
  justifyEnd: { justifyContent: "flex-end" },
  justifyBetween: { justifyContent: "space-between" },
});

const aligns = {
  start: styles.alignStart,
  center: styles.alignCenter,
  end: styles.alignEnd,
  baseline: styles.alignBaseline,
} as const;

const justifies = {
  start: styles.justifyStart,
  center: styles.justifyCenter,
  end: styles.justifyEnd,
  between: styles.justifyBetween,
} as const;

export interface GroupProps extends LayoutProps {
  /** The space between children, from the space scale: `sm` by default. */
  gap?: Gap;
  /**
   * Where children sit in the row's height: `center` (the default),
   * `start`, `end`, or `baseline` to line up their text.
   */
  align?: keyof typeof aligns;
  /**
   * Where the row's children gather: `start` (the default), `center`,
   * `end`, or `between`, spread out to either end.
   */
  justify?: keyof typeof justifies;
  /** Wrap onto more lines when the row runs out of room. On by default. */
  wrap?: boolean;
}

/** Children in a row, aligned and spaced, wrapping when it's full. */
const Group: FC<GroupProps> = ({
  as: Element = "div",
  xstyle,
  gap = "sm",
  align = "center",
  justify = "start",
  wrap = true,
  ...rest
}) => {
  const list = listProps(Element);
  return (
    <Element
      role={list.role}
      {...rest}
      {...stylex.props(
        styles.group,
        !wrap && styles.nowrap,
        gaps[gap],
        aligns[align],
        justifies[justify],
        xstyle,
      )}
    />
  );
};

export default Group;
