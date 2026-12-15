"use client";

import { Collapsible } from "@base-ui/react/collapsible";
import * as stylex from "@stylexjs/stylex";
import {
  useEffect,
  useMemo,
  useRef,
  useState,
  type FC,
  type ReactNode,
} from "react";
import { GoUnfold } from "react-icons/go";
import { HiOutlineArrowDownTray } from "react-icons/hi2";

import CopyButton from "../CopyButton";
import Group from "../Group";
import { type HighlightLanguage, useHighlightedLines } from "../Highlight";
import { gaps } from "../theme/layout";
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
*/
const styles = stylex.create({
  well: {
    overflow: "hidden",
    borderWidth: 1,
    borderStyle: "solid",
    borderColor: colors.border,
    borderRadius: radii.lg,
    backgroundColor: colors.codeWell,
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
    // A step past muted toward the text, either way.
    color: `color-mix(in oklab, ${colors.mutedForeground}, ${colors.foreground} 30%)`,
  },
  // A button's height, with or without one, so the strip doesn't shrink.
  actions: {
    display: "flex",
    minHeight: sizes.controlSm,
    marginInlineStart: "auto",
  },
  // As `CopyButton` looks beside it.
  download: {
    display: "inline-flex",
    alignItems: "center",
    flexShrink: 0,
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
    textDecoration: "none",
  },
  downloadIcon: {
    flexShrink: 0,
    width: sizes.iconXs,
    height: sizes.iconXs,
  },
  // Scrolls rather than wraps: a command broken mid-URL reads as two.
  // The lines pad themselves, so a highlighted one is tinted edge to edge.
  // Its own, whatever a site's prose gives a `<pre>`: the well is the frame.
  pre: {
    margin: 0,
    overflowX: "auto",
    paddingBlock: space.sm,
    paddingInline: 0,
    borderRadius: 0,
    backgroundColor: "transparent",
    fontWeight: "normal",
    // In step with the text around it, as in `Prose`, but never under 13px.
    fontSize: `max(0.8125rem, 0.875em)`,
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
  // A folded run of lines: a row that opens it, and then the lines alone.
  section: {
    display: "grid",
    gridColumn: "1 / -1",
    gridTemplateColumns: "subgrid",
  },
  // A row like a line's: with numbers, the icon in their column and the
  // words where the code starts.
  fold: {
    display: "grid",
    gridColumn: "1 / -1",
    gridTemplateColumns: "subgrid",
    alignItems: "center",
    paddingInline: space.md,
    textAlign: "start",
    fontSize: fontSizes.xs,
    color: {
      default: colors.mutedForeground,
      ":hover": colors.foreground,
    },
    backgroundColor: `color-mix(in srgb, ${colors.border} 40%, transparent)`,
    cursor: "pointer",
  },
  gutter: { display: "flex", justifyContent: "flex-end" },
  // Without numbers: the icon, then the words, from where the code starts.
  inline: { display: "flex", alignItems: "center" },
  icon: {
    flexShrink: 0,
    width: sizes.iconSm,
    height: sizes.iconSm,
  },
  // Focused when opened, to keep the reader's place: not a control.
  panel: { outlineStyle: "none" },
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

  /**
   * Lines to fold away, numbered from 1, as `highlightLines`: each run
   * becomes a row that opens it. Copying still copies every line.
   */
  collapse?: readonly LineRange[];

  /**
   * A link beside Copy that saves the code as a file: named for the title
   * (its last part, for a path) with `true`, or as the string given.
   */
  download?: boolean | string;

  /**
   * The copy button: on by default. Without it, a title or `download`, the
   * strip goes too, and it's a plain block.
   */
  copy?: boolean;

  /** The block's own, as a link's target: on the whole block, title and all. */
  id?: string;
}

/** A line, or a range of them: `3`, or `"5-7"`. */
export type LineRange = number | `${number}-${number}`;

/** The line numbers `ranges` cover, of the `count` lines there are. */
function lineSet(
  ranges: readonly LineRange[] = [],
  count: number,
): Set<number> {
  const lines = new Set<number>();
  for (const range of ranges) {
    const [from, to = from] = String(range).split("-").map(Number);
    const last = Math.min(to!, count);
    for (let line = Math.max(from!, 1); line <= last; line++) lines.add(line);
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
  collapse,
  download = false,
  copy = true,
  id,
}) => {
  const filename =
    typeof download === "string"
      ? download
      : download
        ? (title?.split("/").pop() ?? "code.txt")
        : undefined;
  const strip = copy || title !== undefined || filename !== undefined;
  const what = frame === "terminal" ? "command" : "code";
  const lines = useHighlightedLines(code, lang);
  const highlighted = useMemo(
    () => lineSet(highlightLines, lines.length),
    [highlightLines, lines.length],
  );
  const collapsed = useMemo(
    () => lineSet(collapse, lines.length),
    [collapse, lines.length],
  );

  const renderLine = (line: ReactNode, index: number) => {
    // Lines in order, and never reordered: the index is the line.
    const number = index + 1;
    const marked = highlighted.has(number);
    const Line = marked ? "mark" : "span";
    return (
      <Line
        key={index}
        {...stylex.props(styles.line, marked && styles.highlighted)}
      >
        {showLineNumbers ? (
          <span aria-hidden="true" {...stylex.props(styles.number)}>
            {number}
          </span>
        ) : null}
        <span>{line}</span>
      </Line>
    );
  };

  // Each run of folded lines as one section, the rest line by line.
  const rows: ReactNode[] = [];
  for (let index = 0; index < lines.length;) {
    if (!collapsed.has(index + 1)) {
      rows.push(renderLine(lines[index], index));
      index++;
      continue;
    }
    const start = index;
    while (index < lines.length && collapsed.has(index + 1)) index++;
    rows.push(
      <Section
        key={`section-${start}`}
        count={index - start}
        showLineNumbers={showLineNumbers}
      >
        {lines
          .slice(start, index)
          .map((line, offset) => renderLine(line, start + offset))}
      </Section>,
    );
  }

  return (
    <div id={id} {...stylex.props(styles.well)}>
      {strip ? (
        <div {...stylex.props(styles.header)}>
          <Group gap="sm" wrap={false}>
            {frame === "terminal" ? <Dots /> : null}
            {title !== undefined ? (
              <span {...stylex.props(styles.title)}>{title}</span>
            ) : null}
            <span {...stylex.props(styles.actions, gaps.xxs)}>
              {filename !== undefined ? (
                <a
                  href={`data:text/plain;charset=utf-8,${encodeURIComponent(code)}`}
                  download={filename}
                  {...stylex.props(
                    transition.colors,
                    focusRing.offset,
                    focusRing.inset,
                    styles.download,
                    gaps.xs,
                  )}
                >
                  <HiOutlineArrowDownTray
                    aria-hidden="true"
                    {...stylex.props(styles.downloadIcon)}
                  />
                  <span aria-hidden="true">Download</span>
                  <span {...stylex.props(a11y.visuallyHidden)}>
                    Download {filename}
                  </span>
                </a>
              ) : null}
              {copy ? (
                <CopyButton data={code} what={`the ${what}`} showText />
              ) : null}
            </span>
          </Group>
        </div>
      ) : null}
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
          {rows}
        </code>
      </pre>
    </div>
  );
};

/** Folded lines: a row that says how many, and shows them when clicked. */
const Section: FC<{
  count: number;
  showLineNumbers: boolean;
  children: ReactNode;
}> = ({ count, showLineNumbers, children }) => {
  const [open, setOpen] = useState(false);
  const panel = useRef<HTMLDivElement>(null);
  const label = `${count} collapsed ${count === 1 ? "line" : "lines"}`;
  const icon = <GoUnfold aria-hidden="true" {...stylex.props(styles.icon)} />;

  // The row goes once it's opened: keep the reader's place on the lines.
  useEffect(() => {
    if (open) panel.current?.focus();
  }, [open]);

  return (
    <Collapsible.Root
      open={open}
      onOpenChange={setOpen}
      render={<span />}
      {...stylex.props(styles.section)}
    >
      {open ? null : (
        <Collapsible.Trigger
          {...stylex.props(
            control.reset,
            transition.colors,
            focusRing.offset,
            focusRing.inset,
            styles.fold,
          )}
        >
          {showLineNumbers ? (
            <>
              <span {...stylex.props(styles.gutter)}>{icon}</span>
              <span>{label}</span>
            </>
          ) : (
            <span {...stylex.props(styles.inline, gaps.xs)}>
              {icon}
              {label}
            </span>
          )}
        </Collapsible.Trigger>
      )}
      <Collapsible.Panel
        ref={panel}
        tabIndex={-1}
        render={<span />}
        {...stylex.props(styles.section, styles.panel)}
      >
        {children}
      </Collapsible.Panel>
    </Collapsible.Root>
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

export default CodeBlock;
