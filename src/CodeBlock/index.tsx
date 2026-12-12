import { Button as BaseButton } from "@base-ui/react/button";
import * as stylex from "@stylexjs/stylex";
import { useMemo, type FC } from "react";
import { HiCheck, HiOutlineSquare2Stack } from "react-icons/hi2";

import Group from "../Group";
import { type HighlightLanguage, useHighlightedLines } from "../Highlight";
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
import { gaps } from "../theme/layout";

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
    borderRadius: radii.lg,
    backgroundColor: colors.muted,
  },
  header: {
    paddingBlock: space.xxs,
    paddingInlineStart: space.md,
    paddingInlineEnd: space.xxs,
    borderBottomWidth: 1,
    borderBottomStyle: "solid",
    borderBottomColor: colors.border,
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
  // The lines pad themselves, so a highlighted one is tinted edge to edge.
  pre: {
    margin: 0,
    overflowX: "auto",
    paddingBlock: space.sm,
    fontSize: fontSizes.sm,
    lineHeight: lineHeights.relaxed,
    color: colors.foreground,
  },
  /*
    One row a line, as wide as the longest, so a tint reaches past the
    well's edge as it scrolls. With numbers, the rows share the gutter's
    column through subgrid, so the numbers line up at any width.
  */
  lines: {
    display: "grid",
    gridTemplateColumns: "minmax(0, 1fr)",
    columnGap: space.md,
    width: "max-content",
    minWidth: "100%",
  },
  numbered: {
    gridTemplateColumns: "auto minmax(0, 1fr)",
  },
  line: {
    display: "grid",
    gridColumn: "1 / -1",
    gridTemplateColumns: "subgrid",
    // An empty line keeps its height.
    minHeight: "1lh",
    paddingInline: space.md,
  },
  // A `<mark>`, tinted, with a bar at its start: the line to look at.
  highlighted: {
    color: "inherit",
    backgroundColor: `color-mix(in srgb, ${colors.oceanBlue} 14%, transparent)`,
    backgroundImage: `linear-gradient(to right, ${colors.oceanBlue} 0 2px, transparent 2px)`,
  },
  // Not selected or copied with the code, and not read out.
  number: {
    textAlign: "end",
    userSelect: "none",
    color: colors.mutedForeground,
  },
});

type Frame = "terminal" | "editor";

export interface CodeBlockProps {
  /** The code, as it should be copied. */
  code: string;

  /** Its language, for the colors. Without one, it's plain text. */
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

  /** Numbers each line, in a gutter: for code a reader refers to by line. */
  showLineNumbers?: boolean;

  /**
   * Lines to draw the eye to, numbered from 1: each a line or a range, as
   * `[2, "5-7"]`. A screen reader hears them as highlighted.
   */
  highlightLines?: readonly LineRange[];
}

/** A line, or a range of them: `3`, or `"5-7"`. */
export type LineRange = number | `${number}-${number}`;

/** The line numbers `ranges` cover. */
function lineSet(ranges: readonly LineRange[] = []): Set<number> {
  const lines = new Set<number>();
  for (const range of ranges) {
    const [from, to = from] = String(range).split("-").map(Number);
    for (let line = from!; line <= to!; line++) lines.add(line);
  }
  return lines;
}

const SHELL = new Set<HighlightLanguage>([
  "shellscript",
  "bash",
  "sh",
  "shell",
  "zsh",
  "shellsession",
  "console",
]);

/** Code in a framed well, highlighted, with a button that copies it. */
const CodeBlock: FC<CodeBlockProps> = ({
  code,
  lang,
  frame = lang !== undefined && SHELL.has(lang) ? "terminal" : "editor",
  title,
  label,
  showLineNumbers = false,
  highlightLines,
}) => {
  const what = frame === "terminal" ? "command" : "code";
  const lines = useHighlightedLines(code, lang);
  const highlighted = useMemo(() => lineSet(highlightLines), [highlightLines]);

  return (
    <div {...stylex.props(styles.well)}>
      <Group gap="sm" wrap={false} xstyle={styles.header}>
        {frame === "terminal" && <Dots />}
        {title !== undefined && (
          <span {...stylex.props(styles.title)}>{title}</span>
        )}
        <CopyButton code={code} what={what} />
      </Group>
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
        <code
          {...stylex.props(styles.lines, showLineNumbers && styles.numbered)}
        >
          {lines.map((line, index) => {
            // Lines in order, and never reordered: the index is the line.
            const number = index + 1;
            const Line = highlighted.has(number) ? "mark" : "span";
            return (
              <Line
                key={index}
                {...stylex.props(
                  styles.line,
                  Line === "mark" && styles.highlighted,
                )}
              >
                {showLineNumbers && (
                  <span aria-hidden="true" {...stylex.props(styles.number)}>
                    {number}
                  </span>
                )}
                <span>{line}</span>
              </Line>
            );
          })}
        </code>
      </pre>
    </div>
  );
};

/** A terminal window's three controls, as macOS draws them. Decoration. */
const Dots: FC = () => (
  <Group aria-hidden="true" gap="xs" wrap={false}>
    <span {...stylex.props(styles.dot, styles.close)} />
    <span {...stylex.props(styles.dot, styles.minimize)} />
    <span {...stylex.props(styles.dot, styles.zoom)} />
  </Group>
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
          gaps.xs,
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
