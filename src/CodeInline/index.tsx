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

const actions: Record<CopyStatus, string> = {
  idle: "copy",
  copied: "copied",
  failed: "couldn't copy",
};

const announcements: Record<CopyStatus, (code: string) => string> = {
  idle: () => "",
  copied: (code) => `Copied ${code}`,
  failed: (code) => `Couldn't copy ${code}`,
};

export interface CodeInlineProps {
  code: string;
}

/** Inline code that copies itself on click. */
const CodeInline: FC<CodeInlineProps> = ({ code }) => {
  const [handleCopy, status, reset] = useCopy(code);
  const Icon = icons[status];

  return (
    <span>
      <CopyFailure open={status === "failed"} onClose={reset}>
        <BaseButton
          type="button"
          onClick={handleCopy}
          aria-label={`${code}, ${actions[status]}`}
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
            {...stylex.props(styles.icon, iconColors[status])}
          />
        </BaseButton>
      </CopyFailure>
      <span role="status" {...stylex.props(a11y.visuallyHidden)}>
        {announcements[status](code)}
      </span>
    </span>
  );
};

export default CodeInline;
