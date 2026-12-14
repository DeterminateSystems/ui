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
  iconOnly: { width: sizes.controlSm },
  withText: { paddingInline: space.xs },
  copied: {
    color: {
      default: colors.foreground,
      ":hover": colors.foreground,
    },
  },
  check: { color: colors.success },
  failed: { color: colors.danger },
  icon: {
    flexShrink: 0,
    width: sizes.iconXs,
    height: sizes.iconXs,
  },
});

export interface CopyButtonProps {
  data: string;

  /** Completes the name "Copy …". Defaults to "the text". */
  what?: string;

  showText?: boolean;
}

/** Copies `data`, and announces it, or that it couldn't, without moving focus. */
const CopyButton: FC<CopyButtonProps> = ({
  data,
  what = "the text",
  showText = false,
}) => {
  const [handleCopy, copied, failed] = useCopy(data);
  const Icon = copied
    ? HiCheck
    : failed
      ? HiOutlineExclamationTriangle
      : HiOutlineSquare2Stack;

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
        )}
      >
        <Icon
          aria-hidden="true"
          {...stylex.props(
            styles.icon,
            copied && styles.check,
            failed && styles.failed,
          )}
        />
        {/* The name stays "Copy …"; the status announces the copy. */}
        {showText ? (
          <span aria-hidden="true">
            {copied ? "Copied" : failed ? "Couldn't copy" : "Copy"}
          </span>
        ) : null}
        <span {...stylex.props(a11y.visuallyHidden)}>Copy {what}</span>
      </BaseButton>
      <span role="status" {...stylex.props(a11y.visuallyHidden)}>
        {copied
          ? "Copied to the clipboard."
          : failed
            ? "Couldn't copy to the clipboard."
            : ""}
      </span>
    </>
  );
};

export default CopyButton;
