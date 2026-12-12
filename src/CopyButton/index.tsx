import { Button as BaseButton } from "@base-ui/react/button";
import * as stylex from "@stylexjs/stylex";
import type { StyleXStyles } from "@stylexjs/stylex";
import type { FC } from "react";
import { HiCheck, HiOutlineSquare2Stack } from "react-icons/hi2";

import useCopy from "../hooks/useCopy";
import { gaps } from "../theme/layout";
import { a11y, control, focusRing, transition } from "../theme/styles";
import {
  colors,
  fontSizes,
  fontWeights,
  radii,
  sizes,
  space,
} from "../theme/tokens.stylex";

const styles = stylex.create({
  button: {
    display: "inline-flex",
    alignItems: "center",
    justifyContent: "center",
    flexShrink: 0,
    minHeight: sizes.controlSm,
    borderRadius: radii.sm,
    backgroundColor: {
      default: "transparent",
      ":hover": colors.accent,
    },
    color: {
      default: colors.mutedForeground,
      ":hover": colors.foreground,
    },
    fontSize: fontSizes.xs,
    fontWeight: fontWeights.medium,
    cursor: "pointer",
  },
  // A square, for the icon alone.
  iconOnly: { width: sizes.controlSm },
  withText: { paddingInline: space.xs },
  copied: {
    color: {
      default: colors.foreground,
      ":hover": colors.foreground,
    },
  },
  // The check, once it's copied: green, for done.
  check: { color: colors.success },
  icon: {
    flexShrink: 0,
    width: sizes.iconXs,
    height: sizes.iconXs,
  },
});

export interface CopyButtonProps {
  /** What a press puts on the clipboard. */
  data: string;

  /**
   * What it copies, for a screen reader: "the command" reads as "Copy the
   * command". Defaults to "the text".
   */
  what?: string;

  /** Says "Copy" beside the icon, rather than the icon alone. */
  showText?: boolean;

  /** StyleX styles of its own, after the button's: its place in a row. */
  xstyle?: StyleXStyles;
}

/**
 * Copies `data`, and says so for a moment: a check on the button, and
 * "Copied to the clipboard." to a screen reader, without moving focus.
 */
const CopyButton: FC<CopyButtonProps> = ({
  data,
  what = "the text",
  showText = false,
  xstyle,
}) => {
  const [handleCopy, copied] = useCopy(data);
  const Icon = copied ? HiCheck : HiOutlineSquare2Stack;

  return (
    <>
      <BaseButton
        type="button"
        onClick={handleCopy}
        {...stylex.props(
          control.reset,
          transition.colors,
          focusRing.offset,
          focusRing.inset,
          styles.button,
          gaps.xs,
          showText ? styles.withText : styles.iconOnly,
          copied && styles.copied,
          xstyle,
        )}
      >
        <Icon
          aria-hidden="true"
          {...stylex.props(styles.icon, copied && styles.check)}
        />
        {showText && copied ? (
          "Copied"
        ) : (
          // The name stays "Copy …" while it says "Copied": the status
          // below tells a screen reader that.
          <>
            {showText && "Copy"}
            <span {...stylex.props(a11y.visuallyHidden)}>
              {showText ? ` ${what}` : `Copy ${what}`}
            </span>
          </>
        )}
      </BaseButton>
      <span role="status" {...stylex.props(a11y.visuallyHidden)}>
        {copied ? "Copied to the clipboard." : ""}
      </span>
    </>
  );
};

export default CopyButton;
