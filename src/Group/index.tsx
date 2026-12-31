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
  alignStretch: { alignItems: "stretch" },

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
  stretch: styles.alignStretch,
} as const;

const justifies = {
  start: styles.justifyStart,
  center: styles.justifyCenter,
  end: styles.justifyEnd,
  between: styles.justifyBetween,
} as const;

export interface GroupProps extends LayoutProps {
  /** Defaults to `sm`. */
  gap?: Gap;
  /** Defaults to `center`. */
  align?: keyof typeof aligns;
  /** Defaults to `start`. */
  justify?: keyof typeof justifies;
  /** Defaults to `true`. */
  wrap?: boolean;
}

/** A row. */
const Group: FC<GroupProps> = ({
  as: Element = "div",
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
      )}
    />
  );
};

export default Group;
