"use client";

import { Button as BaseButton } from "@base-ui/react/button";
import * as stylex from "@stylexjs/stylex";
import type { FC } from "react";
import type { IconType } from "react-icons";
import {
  HiCheck,
  HiOutlineExclamationTriangle,
  HiOutlineSquare2Stack,
} from "react-icons/hi2";

import CopyFailure from "../CopyFailure";
import useCopy, { type CopyStatus } from "../hooks/useCopy";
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
  icon: {
    flexShrink: 0,
    width: sizes.iconXs,
    height: sizes.iconXs,
  },
});

const buttons = stylex.create({
  idle: {},
  copied: {
    color: {
      default: colors.foreground,
      ":hover": colors.foreground,
    },
  },
  failed: {},
});

const iconColors = stylex.create({
  idle: {},
  copied: { color: colors.success },
  failed: { color: colors.danger },
});

const icons: Record<CopyStatus, IconType> = {
  idle: HiOutlineSquare2Stack,
  copied: HiCheck,
  failed: HiOutlineExclamationTriangle,
};

const labels: Record<CopyStatus, string> = {
  idle: "Copy",
  copied: "Copied",
  failed: "Copy",
};

const announcements: Record<CopyStatus, string> = {
  idle: "",
  copied: "Copied to the clipboard.",
  failed: "Couldn't copy to the clipboard.",
};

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
  const [handleCopy, status, reset] = useCopy(data);
  const Icon = icons[status];

  return (
    <>
      <CopyFailure open={status === "failed"} onClose={reset}>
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
            buttons[status],
          )}
        >
          <Icon
            aria-hidden="true"
            {...stylex.props(styles.icon, iconColors[status])}
          />
          {showText ? <span aria-hidden="true">{labels[status]}</span> : null}
          <span {...stylex.props(a11y.visuallyHidden)}>Copy {what}</span>
        </BaseButton>
      </CopyFailure>
      <span role="status" {...stylex.props(a11y.visuallyHidden)}>
        {announcements[status]}
      </span>
    </>
  );
};

export default CopyButton;
