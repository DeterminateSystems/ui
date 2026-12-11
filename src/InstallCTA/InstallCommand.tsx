import * as stylex from "@stylexjs/stylex";
import type { FC } from "react";
import { HiCheck, HiOutlineSquare2Stack } from "react-icons/hi2";

import useCopy from "../hooks/useCopy";
import { a11y, focusRing, transition } from "../theme/styles";
import {
  colors,
  fontSizes,
  fontWeights,
  fonts,
  lineHeights,
  radii,
  sizes,
  space,
} from "../theme/tokens.stylex";

/*
  Laid out like security.determinate.systems' code block (`NixInput` there):
  a bordered well with a header strip over the line itself. The strip wears
  a terminal window's three dots, so it reads as one at a glance.
  The copy button sits in the strip, always visible, rather than appearing
  on hover: here it's the point of the block.
*/
const styles = stylex.create({
  well: {
    overflow: "hidden",
    borderWidth: 1,
    borderStyle: "solid",
    borderColor: colors.border,
    borderRadius: radii.md,
    backgroundColor: colors.muted,
  },
  header: {
    display: "flex",
    alignItems: "center",
    justifyContent: "space-between",
    gap: space.md,
    paddingBlock: space.xxs,
    paddingInlineStart: space.md,
    paddingInlineEnd: space.xxs,
    borderBottomWidth: 1,
    borderBottomStyle: "solid",
    borderBottomColor: colors.border,
  },
  dots: {
    display: "flex",
    gap: space.xs,
  },
  dot: {
    width: sizes.dot,
    height: sizes.dot,
    borderRadius: radii.full,
  },
  close: { backgroundColor: colors.windowClose },
  minimize: { backgroundColor: colors.windowMinimize },
  zoom: { backgroundColor: colors.windowZoom },
  copy: {
    display: "inline-flex",
    alignItems: "center",
    gap: space.xs,
    minHeight: sizes.controlSm,
    paddingInline: space.xs,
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
  copied: {
    color: {
      default: colors.foreground,
      ":hover": colors.foreground,
    },
  },
  icon: {
    flexShrink: 0,
    width: sizes.iconXs,
    height: sizes.iconXs,
  },
  // Scrolls rather than wraps: a command broken mid-URL reads as two.
  pre: {
    margin: 0,
    overflowX: "auto",
    paddingBlock: space.sm,
    paddingInline: space.md,
    fontFamily: fonts.mono,
    fontSize: fontSizes.sm,
    lineHeight: lineHeights.relaxed,
    color: colors.foreground,
  },
  // Shown, not copied: the button copies the command alone.
  prompt: {
    color: colors.mutedForeground,
    userSelect: "none",
  },
});

export interface InstallCommandProps {
  /** The shell command to show and copy. */
  command: string;
}

/**
 * A shell command in a well, with a button that copies it.
 */
const InstallCommand: FC<InstallCommandProps> = ({ command }) => {
  const [handleCopy, copied] = useCopy(command);
  const Icon = copied ? HiCheck : HiOutlineSquare2Stack;

  return (
    <div {...stylex.props(styles.well)}>
      <div {...stylex.props(styles.header)}>
        <span aria-hidden="true" {...stylex.props(styles.dots)}>
          <span {...stylex.props(styles.dot, styles.close)} />
          <span {...stylex.props(styles.dot, styles.minimize)} />
          <span {...stylex.props(styles.dot, styles.zoom)} />
        </span>
        <button
          type="button"
          onClick={handleCopy}
          {...stylex.props(
            transition.colors,
            focusRing.offset,
            focusRing.inset,
            styles.copy,
            copied && styles.copied,
          )}
        >
          <Icon aria-hidden="true" {...stylex.props(styles.icon)} />
          {copied ? (
            "Copied"
          ) : (
            <>
              Copy
              <span {...stylex.props(a11y.visuallyHidden)}> the command</span>
            </>
          )}
        </button>
      </div>
      {/*
        Focusable, so a keyboard can scroll a command wider than the well;
        named, so a screen reader says what it landed on.
      */}
      <pre
        tabIndex={0}
        role="region"
        aria-label="Install command"
        {...stylex.props(focusRing.offset, focusRing.inset, styles.pre)}
      >
        <code>
          <span aria-hidden="true" {...stylex.props(styles.prompt)}>
            ${" "}
          </span>
          {command}
        </code>
      </pre>
      {/* A screen reader hears the outcome without the button moving focus. */}
      <span role="status" {...stylex.props(a11y.visuallyHidden)}>
        {copied ? "Copied to the clipboard." : ""}
      </span>
    </div>
  );
};

export default InstallCommand;
