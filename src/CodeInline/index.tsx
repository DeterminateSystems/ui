import { Button as BaseButton } from "@base-ui/react/button";
import * as stylex from "@stylexjs/stylex";
import type { FC } from "react";
import { HiCheck, HiOutlineSquare2Stack } from "react-icons/hi2";

import useCopy from "../hooks/useCopy";
import { a11y, control, focusRing, transition } from "../theme/styles";
import { colors, fontSizes, radii, space } from "../theme/tokens.stylex";

/*
  security.determinate.systems' inline code, a small bordered mono chip,
  made a button that copies what it shows. The icon after the value says
  it copies, and turns to a check when it has.
*/
const styles = stylex.create({
  chip: {
    display: "inline-flex",
    alignItems: "baseline",
    gap: "0.375em",
    // A long value (a URL) wraps inside the chip rather than overflowing.
    maxWidth: "100%",
    paddingBlock: "0.0625em",
    paddingInline: "0.375em",
    borderWidth: 1,
    borderStyle: "solid",
    borderColor: colors.border,
    borderRadius: radii.sm,
    backgroundColor: {
      default: colors.muted,
      ":hover": colors.accent,
    },
    color: colors.foreground,
    fontSize: fontSizes.inlineCode,
    lineHeight: 1.4,
    textAlign: "start",
    verticalAlign: "baseline",
    cursor: "pointer",
  },
  code: {
    minWidth: 0,
    overflowWrap: "anywhere",
  },
  icon: {
    flexShrink: 0,
    alignSelf: "center",
    width: "1em",
    height: "1em",
    color: colors.mutedForeground,
  },
  // The check, once it's copied: green, for done.
  copied: {
    color: colors.success,
  },
  // Keeps the chip clear of the words either side of it.
  wrapper: {
    marginInline: space.xxs,
  },
});

export interface CodeInlineProps {
  /** The value to show, and to copy when it's clicked. */
  code: string;
}

/**
 * A value in running text that the reader is likely to paste somewhere
 * (a URL, an IP range, a name to enter in a form), shown as code and
 * copied with a click. For code that isn't meant to be copied, a plain
 * `<code>` will do.
 */
const CodeInline: FC<CodeInlineProps> = ({ code }) => {
  const [handleCopy, copied] = useCopy(code);
  const Icon = copied ? HiCheck : HiOutlineSquare2Stack;

  return (
    <span {...stylex.props(styles.wrapper)}>
      <BaseButton
        type="button"
        onClick={handleCopy}
        // The value, then what the button does with it, or has done.
        aria-label={`${code}, ${copied ? "copied" : "copy"}`}
        {...stylex.props(
          control.reset,
          transition.colors,
          focusRing.offset,
          styles.chip,
        )}
      >
        <code {...stylex.props(styles.code)}>{code}</code>
        <Icon
          aria-hidden="true"
          {...stylex.props(styles.icon, copied && styles.copied)}
        />
      </BaseButton>
      {/* A screen reader hears the outcome without the button moving focus. */}
      <span role="status" {...stylex.props(a11y.visuallyHidden)}>
        {copied ? `Copied ${code}` : ""}
      </span>
    </span>
  );
};

export default CodeInline;
