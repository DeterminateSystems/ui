import * as stylex from "@stylexjs/stylex";
import {
  Children,
  isValidElement,
  type AriaAttributes,
  type ComponentProps,
  type FC,
  type ReactElement,
  type ReactNode,
} from "react";
import { HiArrowUpRight, HiArrowUturnLeft } from "react-icons/hi2";

import Kbd from "../Kbd";
import { Anchor } from "../Link";
import type { Breakpoint, Responsive } from "../theme/layout";
import { a11y, focusRing, transition } from "../theme/styles";
import {
  colors,
  fontSizes,
  fontWeights,
  fonts,
  lineHeights,
  prose,
  radii,
  mediaSteps,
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
    color: prose.text,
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
  // A heading's link to itself: a "#" after it, there when the heading is
  // pointed at, as in the docs.
  anchor: {
    marginInlineStart: "0.35em",
    color: colors.mutedForeground,
    fontWeight: fontWeights.medium,
    textDecorationLine: "none",
    opacity: {
      default: 0,
      [stylex.when.ancestor(":hover")]: 0.6,
      ":hover": 1,
    },
  },
  // Underlined in the text's color, as the docs' are; the underline fades
  // when pointed at.
  // The underline stays on hover; the text steps to gray.
  link: {
    scrollMarginTop: "6rem",
    color: {
      default: colors.foreground,
      ":hover": colors.mutedForeground,
    },
    textDecorationLine: "underline",
    textDecorationThickness: "from-font",
    textUnderlineOffset: "0.125em",
    textDecorationColor: "currentColor",
  },
  list: {
    // A list that's an item's first element keeps a step below the
    // item's text; a first list anywhere else has none.
    marginBlockStart: {
      default: prose.flow,
      ":first-child": 0,
      ":is(li > :first-child)": prose.item,
    },
    paddingInlineStart: prose.indent,
  },
  // The reset takes markers off; prose puts them back.
  bullets: { listStyleType: "disc" },
  numbers: { listStyleType: "decimal" },
  item: {
    scrollMarginTop: "6rem",
    // A loose list's item, which holds paragraphs, stands off the one
    // before as far as a paragraph does; a tight list's are closer.
    marginBlockStart: {
      default: prose.item,
      ":not(:first-child):has(> p)": prose.flow,
      ":first-child": 0,
    },
    paddingInlineStart: "0.25em",
    "::marker": { color: prose.marker },
  },
  // A thick rule down its left and a tint behind it.
  quote: {
    marginInline: 0,
    paddingBlock: prose.quoteBlock,
    paddingInline: prose.quoteInline,
    borderInlineStartWidth: 4,
    borderInlineStartStyle: "solid",
    borderInlineStartColor: colors.borderHover,
    borderStartEndRadius: radii.md,
    borderEndEndRadius: radii.md,
    backgroundColor: colors.muted,
  },
  // The quote inside a captioned card: the card is the figure.
  quoted: {
    marginInline: 0,
  },
  attribution: {
    marginBlockStart: prose.caption,
    color: colors.mutedForeground,
    fontSize: prose.small,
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
  // Code that's a link's text: the link's own type, set in the code face, so
  // the link's underline runs under it rather than through a box.
  linkedCode: {
    paddingInline: 0,
    borderColor: "transparent",
    backgroundColor: "transparent",
    fontWeight: fontWeights.semibold,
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
  quiet: {
    textDecorationColor: {
      default: "transparent",
      ":hover": "currentColor",
    },
  },
  back: {
    display: "inline-block",
    width: "0.875em",
    height: "0.875em",
    verticalAlign: "-0.125em",
  },
  external: {
    display: "inline-block",
    width: "0.75em",
    height: "0.75em",
    marginInlineStart: "0.125em",
    color: colors.mutedForeground,
  },
  // Lower than `super`, which sets a footnote's number too high.
  sup: {
    fontSize: "0.75em",
    lineHeight: 0,
    verticalAlign: "0.3em",
  },
  sub: {
    fontSize: "0.75em",
    lineHeight: 0,
    verticalAlign: "sub",
  },
  footnotes: {
    marginBlockStart: "3em",
    paddingBlockStart: "1.5em",
    borderBlockStartWidth: 1,
    borderBlockStartStyle: "solid",
    borderBlockStartColor: colors.border,
    color: colors.mutedForeground,
    fontSize: prose.small,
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
    paddingBlock: prose.cellBlock,
    paddingInline: prose.cellInline,
    borderBlockEndWidth: 1,
    borderBlockEndStyle: "solid",
    borderBlockEndColor: colors.borderHover,
    fontWeight: fontWeights.semibold,
    textAlign: "start",
    verticalAlign: "bottom",
  },
  td: {
    paddingBlock: prose.cellBlock,
    paddingInline: prose.cellInline,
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
    marginBlockStart: prose.caption,
    color: colors.mutedForeground,
    fontSize: prose.small,
  },
});

/*
  A list's markers, through `prose.marker`, so a list sets its items' without
  reaching into them: bullets faint, as decoration, and numbers, which are
  read, muted. A list inside another sets its own.
*/
const bulletMarkers = stylex.createTheme(prose, {
  marker: "light-dark(#d0d0da, #41415a)",
});
const numberMarkers = stylex.createTheme(prose, {
  marker: "light-dark(#55556a, #b5b5c4)",
});

/** Each size's font size and line height. */
const scale = {
  sm: [fontSizes.sm, "1.7"],
  md: [fontSizes.base, "1.75"],
  lg: [fontSizes.xl, "1.8"],
} as const;

const sizes = stylex.create({
  sm: { fontSize: fontSizes.sm, lineHeight: "1.7" },
  md: { fontSize: fontSizes.base, lineHeight: "1.75" },
  lg: { fontSize: fontSizes.xl, lineHeight: "1.8" },
  // From each breakpoint up, in `mediaSteps`' ranges, which don't overlap.
  fontSizeAt: (base: string, sm: string, md: string, lg: string, xl: string) => ({
    fontSize: {
      default: base,
      [mediaSteps.sm]: sm,
      [mediaSteps.md]: md,
      [mediaSteps.lg]: lg,
      [mediaSteps.xl]: xl,
    },
  }),
  lineHeightAt: (base: string, sm: string, md: string, lg: string, xl: string) => ({
    lineHeight: {
      default: base,
      [mediaSteps.sm]: sm,
      [mediaSteps.md]: md,
      [mediaSteps.lg]: lg,
      [mediaSteps.xl]: xl,
    },
  }),
});

export type ProseSize = keyof typeof scale;

const BREAKPOINTS: readonly Breakpoint[] = ["sm", "md", "lg", "xl"];

function sizeStyle(size: Responsive<ProseSize>) {
  if (typeof size === "string") {
    return sizes[size];
  }
  let current = size.base;
  const at = [current, ...BREAKPOINTS.map((breakpoint) => (current = size[breakpoint] ?? current))];
  const [base, sm, md, lg, xl] = at.map((step) => scale[step][0]);
  const [lBase, lSm, lMd, lLg, lXl] = at.map((step) => scale[step][1]);
  return [sizes.fontSizeAt(base, sm, md, lg, xl), sizes.lineHeightAt(lBase, lSm, lMd, lLg, lXl)];
}

export interface ProseProps {
  /**
   * The text's size: `sm` for a README or a sidebar's, `md` for a docs
   * page, `lg` for a blog post. Defaults to `md`. `{ base: "md", lg: "lg" }`
   * is a size from each breakpoint up.
   */
  size?: Responsive<ProseSize>;
  children?: ReactNode;
}

/** Long-form text, set in our typography. Its content is `Prose`'s parts. */
const Root: FC<ProseProps> = ({ size = "md", children }) => (
  <div {...stylex.props(styles.root, sizeStyle(size))}>{children}</div>
);

/**
 * What a part keeps of the attributes Markdown's plugins give it: its `id`
 * and `data-` and `aria-` attributes, which footnotes and heading links
 * rely on. Of classes, only `sr-only` counts, as remark-gfm gives the
 * footnotes' heading: it's hidden but for screen readers.
 */
export interface ProsePartProps extends AriaAttributes {
  id?: string;
  className?: string;
  children?: ReactNode;
  [data: `data-${string}`]: unknown;
}

const own = ({ id, className, children: _, ...rest }: ProsePartProps) => {
  const attributes: Record<string, unknown> = { id };
  for (const [key, value] of Object.entries(rest)) {
    if (key.startsWith("data-") || key.startsWith("aria-")) {
      attributes[key] = value;
    }
  }
  const hidden = className?.split(/\s+/).includes("sr-only") ?? false;
  return [attributes, hidden ? a11y.visuallyHidden : null] as const;
};

export type ProseHeadingProps = ProsePartProps;

const heading =
  (Tag: "h1" | "h2" | "h3" | "h4" | "h5" | "h6", level: stylex.StyleXStyles) =>
  (props: ProseHeadingProps) => {
    const [attributes, hidden] = own(props);
    // A heading with an `id` gets a "#" to link to it by. Screen readers
    // and the keyboard go by the heading itself, so it's hidden from both,
    // and from a search index's titles; a heading only screen readers see
    // has none.
    return (
      <Tag
        {...attributes}
        {...stylex.props(stylex.defaultMarker(), styles.flow, styles.heading, level, hidden)}
      >
        {props.children}
        {props.id !== undefined && hidden === null ? (
          <a
            href={`#${props.id}`}
            aria-hidden="true"
            tabIndex={-1}
            data-pagefind-ignore=""
            {...stylex.props(transition.colors, styles.anchor)}
          >
            #
          </a>
        ) : null}
      </Tag>
    );
  };

const H1 = heading("h1", styles.h1);
const H2 = heading("h2", styles.h2);
const H3 = heading("h3", styles.h3);
const H4 = heading("h4", styles.h4);
// Deeper than prose needs: set as `h4`, kept as what they are.
const H5 = heading("h5", styles.h4);
const H6 = heading("h6", styles.h4);

export type ProsePProps = ProsePartProps;

const P: FC<ProsePProps> = (props) => {
  const [attributes, hidden] = own(props);
  return (
    <p {...attributes} {...stylex.props(styles.flow, hidden)}>
      {props.children}
    </p>
  );
};

export type ProseLinkProps = Omit<ComponentProps<"a">, "style">;

/**
 * A link, through `LinkProvider`. One that opens a new tab
 * (`target="_blank"`, as rehype-external-links sets) shows an arrow and
 * says so to screen readers.
 * remark-gfm's footnote links are quieter: a reference is underlined only
 * when pointed at, and a link back is an arrow, named by its `aria-label`.
 * Code as a link's text drops its box, so the underline runs under it.
 */
const Link: FC<ProseLinkProps> = ({ className: _, children, href = "", ...props }) => {
  const external = props.target === "_blank";
  const data = props as Record<string, unknown>;
  const reference = data["data-footnote-ref"] !== undefined;
  const back = data["data-footnote-backref"] !== undefined;
  return (
    <Anchor
      {...props}
      href={href}
      {...stylex.props(
        transition.colors,
        focusRing.offset,
        styles.link,
        reference || back ? styles.quiet : null,
      )}
    >
      {back ? (
        <HiArrowUturnLeft aria-hidden="true" {...stylex.props(styles.back)} />
      ) : (
        Children.map(children, (child) =>
          isValidElement<ProsePartProps>(child) && child.type === Code ? (
            <code {...own(child.props)[0]} {...stylex.props(styles.code, styles.linkedCode)}>
              {child.props.children}
            </code>
          ) : (
            child
          ),
        )
      )}
      {external ? (
        <>
          <HiArrowUpRight aria-hidden="true" {...stylex.props(styles.external)} />
          <span {...stylex.props(a11y.visuallyHidden)}> (opens in a new tab)</span>
        </>
      ) : null}
    </Anchor>
  );
};

export interface ProseListProps extends ProsePartProps {
  /** Numbered, as an `<ol>`. */
  ordered?: boolean;
  /** Where an ordered list starts counting. */
  start?: number;
}

const List: FC<ProseListProps> = ({ ordered = false, start, ...props }) => {
  const [attributes, hidden] = own(props);
  return ordered ? (
    <ol
      start={start}
      {...attributes}
      {...stylex.props(styles.flow, styles.list, styles.numbers, numberMarkers, hidden)}
    >
      {props.children}
    </ol>
  ) : (
    <ul
      {...attributes}
      {...stylex.props(styles.flow, styles.list, styles.bullets, bulletMarkers, hidden)}
    >
      {props.children}
    </ul>
  );
};

const Item: FC<ProsePartProps> = (props) => {
  const [attributes, hidden] = own(props);
  return (
    <li {...attributes} {...stylex.props(styles.item, hidden)}>
      {props.children}
    </li>
  );
};

export interface ProseBlockquoteProps extends ProsePartProps {
  /**
   * Who said it, under the quote: the quote and this become a `<figure>`
   * and its caption.
   */
  attribution?: ReactNode;
}

const Blockquote: FC<ProseBlockquoteProps> = ({ attribution, ...props }) => {
  const [attributes, hidden] = own(props);
  return attribution ? (
    <figure {...stylex.props(styles.flow, styles.quote, hidden)}>
      <blockquote {...attributes} {...stylex.props(styles.quoted)}>
        {props.children}
      </blockquote>
      <figcaption {...stylex.props(styles.attribution)}>{attribution}</figcaption>
    </figure>
  ) : (
    <blockquote {...attributes} {...stylex.props(styles.flow, styles.quote, hidden)}>
      {props.children}
    </blockquote>
  );
};

const Rule: FC = () => <hr {...stylex.props(styles.hr)} />;

/** Code in a sentence. */
const Code: FC<ProsePartProps> = (props) => {
  const [attributes, hidden] = own(props);
  return (
    <code {...attributes} {...stylex.props(styles.code, hidden)}>
      {props.children}
    </code>
  );
};

/**
 * A plain code block. A fence's `<code>` comes inside it, and only its text
 * is kept, so it isn't drawn as code in a sentence too.
 */
const Pre: FC<ProsePartProps> = (props) => {
  const [attributes] = own(props);
  const child = props.children;
  let text: ReactNode = child;
  if (
    isValidElement<{ children?: ReactNode }>(child) &&
    (child.type === Code || child.type === "code")
  ) {
    const inner = child.props.children;
    text = typeof inner === "string" ? inner.replace(/\n$/, "") : inner;
  }
  return (
    <pre {...attributes} {...stylex.props(styles.flow, styles.pre)}>
      <code>{text}</code>
    </pre>
  );
};

const Strong: FC<ProsePartProps> = (props) => {
  const [attributes] = own(props);
  return (
    <strong {...attributes} {...stylex.props(styles.strong)}>
      {props.children}
    </strong>
  );
};

/** Raised, as a footnote's number is, without opening up its line. */
const Sup: FC<ProsePartProps> = (props) => {
  const [attributes] = own(props);
  return (
    <sup {...attributes} {...stylex.props(styles.sup)}>
      {props.children}
    </sup>
  );
};

const Sub: FC<ProsePartProps> = (props) => {
  const [attributes] = own(props);
  return (
    <sub {...attributes} {...stylex.props(styles.sub)}>
      {props.children}
    </sub>
  );
};

/**
 * A section. remark-gfm's footnotes (`data-footnotes`) are set apart under
 * a rule, a step down in size.
 */
const Section: FC<ProsePartProps> = (props) => {
  const [attributes, hidden] = own(props);
  const footnotes = props["data-footnotes"] !== undefined;
  return (
    <section
      {...attributes}
      {...stylex.props(styles.flow, footnotes ? styles.footnotes : null, hidden)}
    >
      {props.children}
    </section>
  );
};

const Table: FC<ProsePartProps> = (props) => {
  const [attributes] = own(props);
  return (
    <div {...stylex.props(styles.flow, styles.scroller)}>
      <table {...attributes} {...stylex.props(styles.table)}>
        {props.children}
      </table>
    </div>
  );
};

const aligns = stylex.create({
  left: { textAlign: "left" },
  center: { textAlign: "center" },
  right: { textAlign: "right" },
});

type Align = keyof typeof aligns;

export interface ProseCellProps extends ProsePartProps {
  /** A column's alignment. MDX gives it as `style.textAlign`, also read. */
  align?: Align;
  style?: { textAlign?: string };
  colSpan?: number;
  rowSpan?: number;
}

const alignOf = ({ align, style }: ProseCellProps) => {
  const value = align ?? style?.textAlign;
  return value !== undefined && value in aligns ? aligns[value as Align] : null;
};

const Th: FC<ProseCellProps> = ({ align, style, colSpan, rowSpan, ...props }) => {
  const [attributes] = own(props);
  return (
    <th
      colSpan={colSpan}
      rowSpan={rowSpan}
      {...attributes}
      {...stylex.props(styles.th, alignOf({ align, style }))}
    >
      {props.children}
    </th>
  );
};

const Td: FC<ProseCellProps> = ({ align, style, colSpan, rowSpan, ...props }) => {
  const [attributes] = own(props);
  return (
    <td
      colSpan={colSpan}
      rowSpan={rowSpan}
      {...attributes}
      {...stylex.props(styles.td, alignOf({ align, style }))}
    >
      {props.children}
    </td>
  );
};

export type ProseImageProps = Omit<ComponentProps<"img">, "className" | "style">;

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
    {caption ? <figcaption {...stylex.props(styles.caption)}>{caption}</figcaption> : null}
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
  ul: (props: ProsePartProps): ReactElement => <List {...props} />,
  ol: (props: ProsePartProps & { start?: number }): ReactElement => <List ordered {...props} />,
  li: Item,
  blockquote: Blockquote,
  hr: Rule,
  code: Code,
  pre: Pre,
  kbd: Kbd,
  strong: Strong,
  sup: Sup,
  sub: Sub,
  section: Section,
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
  Sup,
  Sub,
  Section,
  Table,
  Th,
  Td,
  Image,
  Figure,
  Block,
});

export default Prose;
