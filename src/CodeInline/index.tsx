"use client";

import { Button as BaseButton } from "@base-ui/react/button";
import * as stylex from "@stylexjs/stylex";
import type { FC } from "react";
import {
  HiCheck,
  HiOutlineExclamationTriangle,
  HiOutlineSquare2Stack,
} from "react-icons/hi2";

import useCopy from "../hooks/useCopy";
import { a11y, control, focusRing, transition } from "../theme/styles";
import { colors, fontSizes, radii } from "../theme/tokens.stylex";

const styles = stylex.create({
  chip: {
    display: "inline-flex",
    alignItems: "baseline",
    gap: "0.375em",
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
  copied: {
    color: colors.success,
  },
  failed: {
    color: colors.danger,
  },
});

export interface CodeInlineProps {
  code: string;
}

/** Inline code that copies itself on click. */
const CodeInline: FC<CodeInlineProps> = ({ code }) => {
  const [handleCopy, copied, failed] = useCopy(code);
  const Icon = copied
    ? HiCheck
    : failed
      ? HiOutlineExclamationTriangle
      : HiOutlineSquare2Stack;

  return (
    <span>
      <BaseButton
        type="button"
        onClick={handleCopy}
        aria-label={`${code}, ${copied ? "copied" : failed ? "couldn't copy" : "copy"}`}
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
          {...stylex.props(
            styles.icon,
            copied && styles.copied,
            failed && styles.failed,
          )}
        />
      </BaseButton>
      <span role="status" {...stylex.props(a11y.visuallyHidden)}>
        {copied ? `Copied ${code}` : failed ? `Couldn't copy ${code}` : ""}
      </span>
    </span>
  );
};

export default CodeInline;
