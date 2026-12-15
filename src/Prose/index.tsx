import * as stylex from "@stylexjs/stylex";
import {
  Children,
  isValidElement,
  type ComponentProps,
  type FC,
  type ReactNode,
} from "react";

import { focusRing, transition } from "../theme/styles";
import {
  colors,
  fontSizes,
  fontWeights,
  fonts,
  lineHeights,
  prose,
  radii,
} from "../theme/tokens.stylex";

/*
  Long-form text: a blog post, a docs page, a README. StyleX styles an
  element, never a descendant, so each element is a part, and an MDX
  site renders through `proseComponents`. The rhythm is each part's space
  above, in `em`, and none for a first child, so it follows the size and
  nests (a list in a list, a paragraph in a callout).
*/

const styles = stylex.create({
  root: {
    color: colors.foreground,
    overflowWrap: "break-word",
  },
  flow: {
    marginBlock: 0,
    marginBlockStart: {
      default: prose.flow,
      ":first-child": 0,
    },
  },
  heading: {
    color: colors.foreground,
    fontWeight: fontWeights.semibold,
    textWrap: "balance",
    scrollMarginTop: "6rem",
  },
  h1: {
    fontSize: prose.h1,
    lineHeight: lineHeights.tight,
  },
  h2: {
    marginBlockStart: { default: prose.h2Above, ":first-child": 0 },
    fontSize: prose.h2,
    lineHeight: lineHeights.tight,
  },
  h3: {
    marginBlockStart: { default: prose.h3Above, ":first-child": 0 },
    fontSize: prose.h3,
    lineHeight: lineHeights.tight,
  },
  h4: {
    marginBlockStart: { default: prose.h4Above, ":first-child": 0 },
    fontSize: prose.h4,
    lineHeight: lineHeights.normal,
  },
  // A heading's link to itself: the heading, until it's pointed at.
  self: {
    color: "inherit",
    textDecorationLine: "underline",
    textDecorationThickness: "from-font",
    textUnderlineOffset: "0.2em",
    textDecorationColor: {
      default: "transparent",
      ":hover": colors.borderHover,
    },
  },
  link: {
    color: colors.foreground,
    textDecorationLine: "underline",
    textDecorationThickness: "from-font",
    textUnderlineOffset: "0.2em",
    textDecorationColor: {
      default: colors.borderHover,
      ":hover": colors.foreground,
    },
  },
  list: {
    // A list in an item is that item's first element: it keeps a step
    // below the item's text.
    marginBlockStart: { default: prose.flow, ":first-child": prose.item },
    paddingInlineStart: prose.indent,
  },
  // The reset takes markers off; prose puts them back.
  bullets: { listStyleType: "disc" },
  numbers: { listStyleType: "decimal" },
  item: {
    marginBlockStart: { default: prose.item, ":first-child": 0 },
    paddingInlineStart: "0.25em",
    "::marker": { color: colors.mutedForeground },
  },
  blockquote: {
    marginInline: 0,
    paddingInlineStart: "1em",
    borderInlineStartWidth: 2,
    borderInlineStartStyle: "solid",
    borderInlineStartColor: colors.border,
    color: colors.mutedForeground,
  },
  hr: {
    marginBlock: "2em",
    borderWidth: 0,
    borderBlockStartWidth: 1,
    borderStyle: "solid",
    borderColor: colors.border,
  },
  code: {
    paddingBlock: "0.0625em",
    paddingInline: "0.3em",
    borderWidth: 1,
    borderStyle: "solid",
    borderColor: colors.border,
    borderRadius: radii.sm,
    backgroundColor: colors.muted,
    fontFamily: fonts.mono,
    fontSize: fontSizes.inlineCode,
    overflowWrap: "anywhere",
  },
  pre: {
    overflowX: "auto",
    padding: "1em",
    borderWidth: 1,
    borderStyle: "solid",
    borderColor: colors.border,
    borderRadius: radii.lg,
    backgroundColor: colors.muted,
    fontFamily: fonts.mono,
    fontSize: prose.small,
    lineHeight: lineHeights.relaxed,
  },
  kbd: {
    paddingInline: "0.3em",
    borderWidth: 1,
    borderStyle: "solid",
    borderColor: colors.border,
    borderBottomWidth: 2,
    borderRadius: radii.sm,
    fontFamily: fonts.mono,
    fontSize: fontSizes.inlineCode,
  },
  strong: {
    color: colors.foreground,
    fontWeight: fontWeights.semibold,
  },
  // The table scrolls in its own frame, rather than widening the page.
  scroller: {
    overflowX: "auto",
  },
  table: {
    width: "100%",
    borderCollapse: "collapse",
    fontSize: prose.small,
    lineHeight: lineHeights.normal,
  },
  th: {
    paddingBlock: "0.5em",
    paddingInline: "0.75em",
    borderBlockEndWidth: 1,
    borderBlockEndStyle: "solid",
    borderBlockEndColor: colors.borderHover,
    fontWeight: fontWeights.semibold,
    textAlign: "start",
    verticalAlign: "bottom",
  },
  td: {
    paddingBlock: "0.5em",
    paddingInline: "0.75em",
    borderBlockEndWidth: 1,
    borderBlockEndStyle: "solid",
    borderBlockEndColor: colors.border,
    verticalAlign: "top",
  },
  img: {
    maxWidth: "100%",
    height: "auto",
    borderRadius: radii.lg,
  },
  figure: {
    marginInline: 0,
  },
  caption: {
    marginBlockStart: "0.5em",
    color: colors.mutedForeground,
    fontSize: prose.small,
  },
});

const sizes = stylex.create({
  sm: { fontSize: fontSizes.sm, lineHeight: "1.7" },
  md: { fontSize: fontSizes.base, lineHeight: "1.75" },
  lg: { fontSize: fontSizes.xl, lineHeight: "1.8" },
});

export type ProseSize = keyof typeof sizes;

export interface ProseProps {
  /**
   * The text's size: `sm` for a README or a sidebar's, `md` for a docs
   * page, `lg` for a blog post. Defaults to `md`.
   */
  size?: ProseSize;
  children?: ReactNode;
}

/** Long-form text, set in our typography. Its content is `Prose`'s parts. */
const Root: FC<ProseProps> = ({ size = "md", children }) => (
  <div {...stylex.props(styles.root, sizes[size])}>{children}</div>
);

export interface ProseHeadingProps {
  /** Makes the heading a link to itself, for sharing a section. */
  id?: string;
  children?: ReactNode;
}

const heading =
  (Tag: "h1" | "h2" | "h3" | "h4" | "h5" | "h6", level: stylex.StyleXStyles) =>
  ({ id, children }: ProseHeadingProps) => (
    <Tag id={id} {...stylex.props(styles.flow, styles.heading, level)}>
      {id !== undefined ? (
        <a
          href={`#${id}`}
          {...stylex.props(transition.colors, focusRing.offset, styles.self)}
        >
          {children}
        </a>
      ) : (
        children
      )}
    </Tag>
  );

const H1 = heading("h1", styles.h1);
const H2 = heading("h2", styles.h2);
const H3 = heading("h3", styles.h3);
const H4 = heading("h4", styles.h4);
// Deeper than prose needs: set as `h4`, kept as what they are.
const H5 = heading("h5", styles.h4);
const H6 = heading("h6", styles.h4);

export type ProsePProps = { children?: ReactNode };

const P: FC<ProsePProps> = ({ children }) => (
  <p {...stylex.props(styles.flow)}>{children}</p>
);

export type ProseLinkProps = Omit<ComponentProps<"a">, "className" | "style">;

const Link: FC<ProseLinkProps> = (props) => (
  <a
    {...props}
    {...stylex.props(transition.colors, focusRing.offset, styles.link)}
  />
);

export interface ProseListProps {
  /** Numbered, as an `<ol>`. */
  ordered?: boolean;
  /** Where an ordered list starts counting. */
  start?: number;
  children?: ReactNode;
}

const List: FC<ProseListProps> = ({ ordered = false, start, children }) =>
  ordered ? (
    <ol
      start={start}
      {...stylex.props(styles.flow, styles.list, styles.numbers)}
    >
      {children}
    </ol>
  ) : (
    <ul {...stylex.props(styles.flow, styles.list, styles.bullets)}>
      {children}
    </ul>
  );

const Item: FC<{ children?: ReactNode }> = ({ children }) => (
  <li {...stylex.props(styles.item)}>{children}</li>
);

const Blockquote: FC<{ children?: ReactNode }> = ({ children }) => (
  <blockquote {...stylex.props(styles.flow, styles.blockquote)}>
    {children}
  </blockquote>
);

const Rule: FC = () => <hr {...stylex.props(styles.hr)} />;

/** Code in a sentence. */
const Code: FC<{ children?: ReactNode }> = ({ children }) => (
  <code {...stylex.props(styles.code)}>{children}</code>
);

/**
 * A plain code block. A fence's `<code>` comes inside it, and only its text
 * is kept, so it isn't drawn as code in a sentence too.
 */
const Pre: FC<{ children?: ReactNode }> = ({ children }) => {
  const child = Children.only(children);
  const text =
    isValidElement<{ children?: ReactNode }>(child) &&
    typeof child.props.children === "string"
      ? child.props.children.replace(/\n$/, "")
      : children;
  return (
    <pre {...stylex.props(styles.flow, styles.pre)}>
      <code>{text}</code>
    </pre>
  );
};

const Kbd: FC<{ children?: ReactNode }> = ({ children }) => (
  <kbd {...stylex.props(styles.kbd)}>{children}</kbd>
);

const Strong: FC<{ children?: ReactNode }> = ({ children }) => (
  <strong {...stylex.props(styles.strong)}>{children}</strong>
);

const Table: FC<{ children?: ReactNode }> = ({ children }) => (
  <div {...stylex.props(styles.flow, styles.scroller)}>
    <table {...stylex.props(styles.table)}>{children}</table>
  </div>
);

const aligns = stylex.create({
  left: { textAlign: "left" },
  center: { textAlign: "center" },
  right: { textAlign: "right" },
});

type Align = keyof typeof aligns;

export interface ProseCellProps {
  /** A column's alignment. MDX gives it as `style.textAlign`, also read. */
  align?: Align;
  style?: { textAlign?: string };
  colSpan?: number;
  rowSpan?: number;
  children?: ReactNode;
}

const alignOf = ({ align, style }: ProseCellProps) => {
  const value = align ?? style?.textAlign;
  return value !== undefined && value in aligns ? aligns[value as Align] : null;
};

const Th: FC<ProseCellProps> = (props) => (
  <th
    colSpan={props.colSpan}
    rowSpan={props.rowSpan}
    {...stylex.props(styles.th, alignOf(props))}
  >
    {props.children}
  </th>
);

const Td: FC<ProseCellProps> = (props) => (
  <td
    colSpan={props.colSpan}
    rowSpan={props.rowSpan}
    {...stylex.props(styles.td, alignOf(props))}
  >
    {props.children}
  </td>
);

export type ProseImageProps = Omit<
  ComponentProps<"img">,
  "className" | "style"
>;

const Image: FC<ProseImageProps> = ({ alt = "", ...props }) => (
  <img alt={alt} {...props} {...stylex.props(styles.img)} />
);

export interface ProseFigureProps {
  caption?: ReactNode;
  children?: ReactNode;
}

const Figure: FC<ProseFigureProps> = ({ caption, children }) => (
  <figure {...stylex.props(styles.flow, styles.figure)}>
    {children}
    {caption ? (
      <figcaption {...stylex.props(styles.caption)}>{caption}</figcaption>
    ) : null}
  </figure>
);

/**
 * A block that isn't prose, such as a `CodeBlock` or a `Callout`, spaced as
 * prose is.
 */
const Block: FC<{ children?: ReactNode }> = ({ children }) => (
  <div {...stylex.props(styles.flow)}>{children}</div>
);

/** `Prose`'s parts, by the element MDX renders. Pass to `components`. */
export const proseComponents = {
  h1: H1,
  h2: H2,
  h3: H3,
  h4: H4,
  h5: H5,
  h6: H6,
  p: P,
  a: Link,
  ul: (props: { children?: ReactNode }) => <List {...props} />,
  ol: ({ start, children }: { start?: number; children?: ReactNode }) => (
    <List ordered start={start}>
      {children}
    </List>
  ),
  li: Item,
  blockquote: Blockquote,
  hr: Rule,
  code: Code,
  pre: Pre,
  kbd: Kbd,
  strong: Strong,
  table: Table,
  th: Th,
  td: Td,
  img: Image,
};

const Prose = Object.assign(Root, {
  H1,
  H2,
  H3,
  H4,
  P,
  Link,
  List,
  Item,
  Blockquote,
  Rule,
  Code,
  Pre,
  Kbd,
  Strong,
  Table,
  Th,
  Td,
  Image,
  Figure,
  Block,
});

export default Prose;
