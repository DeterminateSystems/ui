import { Button as BaseButton } from "@base-ui/react/button";
import * as stylex from "@stylexjs/stylex";
import type { FC } from "react";
import { HiCheck, HiOutlineSquare2Stack } from "react-icons/hi2";

import Highlight, { type HighlightLanguage } from "../Highlight";
import useCopy from "../hooks/useCopy";
import { a11y, control, focusRing, transition } from "../theme/styles";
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
  a bordered well with a strip over the code. A terminal's strip wears a
  window's three dots, so it reads as one at a glance; an editor's names
  the file. The copy button sits in the strip, always visible, rather than
  appearing on hover: it's often the point of the block.

  It matches the frames the Expressive Code themes draw (expressive-code.ts),
  so code looks the same on a site that uses either.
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
    gap: space.sm,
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
  title: {
    minWidth: 0,
    overflow: "hidden",
    textOverflow: "ellipsis",
    whiteSpace: "nowrap",
    fontFamily: fonts.mono,
    fontSize: fontSizes.xs,
    color: colors.mutedForeground,
  },
  copy: {
    display: "inline-flex",
    alignItems: "center",
    gap: space.xs,
    flexShrink: 0,
    marginInlineStart: "auto",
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
    fontSize: fontSizes.sm,
    lineHeight: lineHeights.relaxed,
    color: colors.foreground,
  },
});

type Frame = "terminal" | "editor";

export interface CodeBlockProps {
  /** The code, as it should be copied. */
  code: string;

  /** Its language, for the colours. Without one, it's plain text. */
  lang?: HighlightLanguage;

  /**
   * The strip over the code: `terminal`, a window's three dots, for
   * commands to run; or `editor`, for a file. Defaults to `terminal` for
   * shell, and `editor` for anything else.
   */
  frame?: Frame;

  /** In the strip: a file's name, say, or what a command does. */
  title?: string;

  /**
   * What a screen reader calls the block, as it lands on it: "Install
   * command". Defaults to the title, or else "Command" or "Code".
   */
  label?: string;
}

const SHELL = new Set<HighlightLanguage>([
  "shellscript",
  "bash",
  "sh",
  "shell",
]);

/** Code in a framed well, highlighted, with a button that copies it. */
const CodeBlock: FC<CodeBlockProps> = ({
  code,
  lang,
  frame = lang !== undefined && SHELL.has(lang) ? "terminal" : "editor",
  title,
  label,
}) => {
  const what = frame === "terminal" ? "command" : "code";

  return (
    <div {...stylex.props(styles.well)}>
      <div {...stylex.props(styles.header)}>
        {frame === "terminal" && <Dots />}
        {title !== undefined && (
          <span {...stylex.props(styles.title)}>{title}</span>
        )}
        <CopyButton code={code} what={what} />
      </div>
      {/*
        Focusable, so a keyboard can scroll code wider than the well; named,
        so a screen reader says what it landed on.
      */}
      <pre
        tabIndex={0}
        role="region"
        aria-label={
          label ?? title ?? (frame === "terminal" ? "Command" : "Code")
        }
        {...stylex.props(focusRing.offset, focusRing.inset, styles.pre)}
      >
        <code>
          {lang === undefined ? code : <Highlight code={code} lang={lang} />}
        </code>
      </pre>
    </div>
  );
};

/** A terminal window's three controls, as macOS draws them. Decoration. */
const Dots: FC = () => (
  <span aria-hidden="true" {...stylex.props(styles.dots)}>
    <span {...stylex.props(styles.dot, styles.close)} />
    <span {...stylex.props(styles.dot, styles.minimize)} />
    <span {...stylex.props(styles.dot, styles.zoom)} />
  </span>
);

/**
 * Copies `code`, and says so for a moment: on the button, and to a screen
 * reader through a status region, without moving focus.
 */
const CopyButton: FC<{ code: string; what: string }> = ({ code, what }) => {
  const [handleCopy, copied] = useCopy(code);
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
            <span {...stylex.props(a11y.visuallyHidden)}> the {what}</span>
          </>
        )}
      </BaseButton>
      <span role="status" {...stylex.props(a11y.visuallyHidden)}>
        {copied ? "Copied to the clipboard." : ""}
      </span>
    </>
  );
};

export default CodeBlock;
