"use client";

import * as stylex from "@stylexjs/stylex";
import {
  Children,
  createContext,
  Fragment,
  isValidElement,
  useContext,
  type FC,
  type HTMLAttributes,
  type ReactElement,
  type ReactNode,
} from "react";
import type { IconType } from "react-icons";
import { HiArrowTopRightOnSquare } from "react-icons/hi2";

import Group from "../Group";
import { Anchor } from "../Link";
import Stack from "../Stack";
import { gaps as layoutGaps } from "../theme/layout";
import { a11y, surface, transition } from "../theme/styles";
import {
  colors,
  fontSizes,
  fontWeights,
  fonts,
  layers,
  lineHeights,
  media,
  mediaSteps,
  radii,
  sizes,
  space,
} from "../theme/tokens.stylex";

/*
  security.determinate.systems' cards: a large radius, a border, no shadow.
  In parts, as shadcn's are:

    <Card>
      <Card.Corners start={<Card.Icon icon={HiShieldCheck} />} />
      <Card.Header end={<Badge>New</Badge>}>
        <Card.Title>Title</Card.Title>
        <Card.Description>A line under it.</Card.Description>
      </Card.Header>
      <Card.Body>…</Card.Body>
      <Card.Footer divided>…</Card.Footer>
      <Card.Meta>determinate.systems</Card.Meta>
    </Card>

  Or in columns, side by side with a rule between, each spacing and
  padding its own parts:

    <Card>
      <Card.Columns widths="narrow-start">
        <Card.Column hideWhenStacked>…</Card.Column>
        <Card.Column>…</Card.Column>
      </Card.Columns>
    </Card>

  The card spaces its parts; each part pads its own sides. With
  `padding="none"` the card doesn't, and what isn't a part runs to its
  edges.
*/
const styles = stylex.create({
  // A grid of one, so the Stack inside fills the card's height, and no
  // wider than the card however long a line inside it.
  card: {
    display: "grid",
    gridTemplateColumns: "minmax(0, 1fr)",
    gridTemplateRows: "minmax(0, 1fr)",
    minHeight: 0,
    isolation: "isolate",
  },
  // Over a color or a picture, so it needs a background of its own.
  filled: {
    backgroundColor: colors.card,
  },
  // The column itself, not a Stack inside, so its end padding scrolls too.
  scrolls: {
    display: "flex",
    flexDirection: "column",
    overflowY: "auto",
  },
  // A linked card: the title's link is stretched over it (see
  // `titleLink`), and the card answers its hover and focus. Its border
  // firms up and its fill steps down, as a nav item's does.
  linked: {
    position: "relative",
    borderColor: {
      default: colors.border,
      ":has([data-card-link]:hover)": colors.borderHover,
    },
    backgroundColor: {
      default: "transparent",
      ":has([data-card-link]:hover)": colors.accent,
    },
    outlineStyle: {
      default: "none",
      ":has([data-card-link]:focus-visible)": "solid",
    },
    outlineWidth: 2,
    outlineOffset: 2,
    outlineColor: colors.ring,
  },
  linkedFilled: {
    backgroundColor: colors.card,
    // Over the card's own color, as `accent` is translucent.
    backgroundImage: {
      default: "none",
      ":has([data-card-link]:hover)": `linear-gradient(${colors.accent}, ${colors.accent})`,
    },
  },
  titleLink: {
    color: "inherit",
    textDecoration: "none",
    outlineStyle: "none",
    // The whole card's area: the card is its containing block.
    "::after": {
      content: '""',
      position: "absolute",
      inset: 0,
    },
  },
  // Columns run to the card's edges, and pad themselves.
  hasColumns: {
    paddingBlock: 0,
  },

  // Every part: the card's side padding.
  part: {
    paddingInline: {
      default: space.lg,
      [media.sm]: space.xl,
    },
  },
  partLg: {
    paddingInline: {
      default: space.lg,
      [mediaSteps.sm]: space.xl,
      [mediaSteps.md]: space.xl,
      [mediaSteps.lg]: space["3xl"],
      [mediaSteps.xl]: space["3xl"],
    },
  },
  footer: { marginBlockStart: "auto" },
  // Ruled off from the body, the rule running the card's full width.
  divided: {
    paddingTop: {
      default: space.lg,
      [media.sm]: space.xl,
    },
    borderTopWidth: 1,
    borderTopStyle: "solid",
    borderTopColor: colors.border,
  },
  dividedLg: {
    paddingTop: {
      default: space.lg,
      [mediaSteps.sm]: space.xl,
      [mediaSteps.md]: space.xl,
      [mediaSteps.lg]: space["3xl"],
      [mediaSteps.xl]: space["3xl"],
    },
  },

  title: {
    margin: 0,
    fontSize: fontSizes.xl,
    fontWeight: fontWeights.semibold,
    lineHeight: lineHeights.tight,
    color: colors.foreground,
  },
  titleLg: {
    fontSize: { default: fontSizes.xxl, [media.lg]: fontSizes.display },
    textWrap: "balance",
  },
  description: {
    margin: 0,
    fontSize: fontSizes.base,
    lineHeight: lineHeights.normal,
    color: colors.mutedForeground,
  },
  clamped: (lines: number) => ({
    display: "-webkit-box",
    overflow: "hidden",
    WebkitBoxOrient: "vertical",
    WebkitLineClamp: lines,
  }),
  descriptionLg: {
    fontSize: { default: fontSizes.base, [media.lg]: fontSizes.lg },
    lineHeight: lineHeights.relaxed,
  },

  headerEnd: {
    flexShrink: 0,
  },

  // Alone, the end corner keeps to its side.
  cornerEnd: {
    marginInlineStart: "auto",
  },
  external: {
    display: "block",
    width: sizes.iconSm,
    height: sizes.iconSm,
    color: colors.mutedForeground,
  },

  // A tile for an icon: a tint of the link color, the icon in it.
  icon: {
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
    width: sizes.cardIcon,
    height: sizes.cardIcon,
    borderRadius: radii.lg,
    color: colors.link,
    backgroundColor: "color-mix(in srgb, currentColor 12%, transparent)",
  },
  iconGlyph: {
    width: sizes.iconMd,
    height: sizes.iconMd,
  },

  // Stacked, a rule between; from `md`, side by side, a rule down between.
  columns: {
    display: "grid",
    gridTemplateColumns: "minmax(0, 1fr)",
    flexGrow: 1,
  },
  equal: {
    gridTemplateColumns: {
      default: "minmax(0, 1fr)",
      [media.md]: "repeat(2, minmax(0, 1fr))",
    },
  },
  narrowStart: {
    gridTemplateColumns: {
      default: "minmax(0, 1fr)",
      [media.md]: "minmax(0, 2fr) minmax(0, 3fr)",
    },
  },
  narrowEnd: {
    gridTemplateColumns: {
      default: "minmax(0, 1fr)",
      [media.md]: "minmax(0, 3fr) minmax(0, 2fr)",
    },
  },
  // One column at every width, the first taking up any extra height.
  stacked: {
    gridTemplateColumns: "minmax(0, 1fr)",
    gridTemplateRows: "1fr",
  },
  column: {
    padding: {
      default: space.lg,
      [media.sm]: space.xl,
    },
  },
  columnLg: {
    padding: {
      default: space.lg,
      [mediaSteps.sm]: space.xl,
      [mediaSteps.md]: space.xl,
      [mediaSteps.lg]: space["3xl"],
      [mediaSteps.xl]: space["3xl"],
    },
  },
  // The rule after every column but the last: along its foot while they
  // stack, down its side once they don't. After, not before, so a first
  // column hidden while stacked takes its rule with it.
  ruled: {
    borderColor: colors.border,
    borderStyle: "solid",
    borderWidth: 0,
    borderBottomWidth: {
      default: 0,
      ":not(:last-child)": {
        default: 1,
        [media.md]: 0,
      },
    },
    borderInlineEndWidth: {
      default: 0,
      ":not(:last-child)": {
        default: 0,
        [media.md]: 1,
      },
    },
  },
  ruledStacked: {
    borderBottomWidth: { default: 0, ":not(:last-child)": 1 },
    borderInlineEndWidth: 0,
  },
  // The first column goes last, and its rule to its other side.
  reversed: {
    order: { default: null, ":first-child": { default: 0, [media.md]: 1 } },
  },
  ruledReversed: {
    borderInlineEndWidth: 0,
    borderInlineStartWidth: {
      default: 0,
      ":not(:last-child)": { default: 0, [media.md]: 1 },
    },
  },
  centered: {
    alignContent: "center",
  },
  // A backdrop and the contents share one cell, the backdrop behind. Neither the column nor the
  // contents are positioned, so a linked card's title still stretches over the whole card.
  backed: {
    display: "grid",
    gridTemplateColumns: "minmax(0, 1fr)",
    padding: 0,
  },
  backdrop: {
    position: "relative",
    zIndex: layers.behind,
    gridArea: "1 / 1",
    overflow: "hidden",
  },
  overBackdrop: { gridArea: "1 / 1" },
  // Gone while the columns stack, on a phone.
  hiddenStacked: {
    display: {
      default: "none",
      [media.md]: "block",
    },
  },
  backedHiddenStacked: {
    display: {
      default: "none",
      [media.md]: "grid",
    },
  },

  meta: {
    margin: 0,
    fontFamily: fonts.mono,
    fontSize: fontSizes.sm,
    color: colors.mutedForeground,
    // One line: a long address trails off rather than breaking mid-word.
    whiteSpace: "nowrap",
    overflow: "hidden",
    textOverflow: "ellipsis",
  },
});

/**
 * The element's own attributes (an `id`, `aria-*`, `data-*`, handlers),
 * passed through. Not `className` or `style`: the look is the card's.
 */
type PartProps<E extends HTMLElement = HTMLDivElement> = Omit<
  HTMLAttributes<E>,
  "className" | "style"
>;

/**
 * What the parts know of their card: its link, for the title to carry and
 * the corners to mark, and that there is a card at all. Outside one, on
 * another surface like a `Tabs` panel, the parts space their contents but
 * leave the padding to what they're in.
 */
interface CardState {
  inCard: boolean;
  size: CardSize;
  href?: string;
  external: boolean;
}

export type CardSize = "base" | "lg";

const CardContext = createContext<CardState>({
  inCard: false,
  size: "base",
  external: false,
});

/** The card's padding, and the space between its parts, by `padding`. */
const paddings = stylex.create({
  base: {
    paddingBlock: {
      default: space.lg,
      [media.sm]: space.xl,
    },
  },
  lg: {
    paddingBlock: {
      default: space.lg,
      [mediaSteps.sm]: space.xl,
      [mediaSteps.md]: space.xl,
      [mediaSteps.lg]: space["3xl"],
      [mediaSteps.xl]: space["3xl"],
    },
  },
  sm: {
    paddingBlock: {
      default: space.md,
      [media.sm]: space.lg,
    },
  },
});

const gaps = { base: "lg", sm: "md", none: "none" } as const;

/** A part's side padding, in a card. */
function usePart() {
  const { inCard, size } = useContext(CardContext);
  return inCard && [styles.part, size === "lg" && styles.partLg];
}

export interface CardProps extends PartProps {
  /**
   * `lg` is for a card that's a section of a page: more padding, and a
   * larger title and description.
   */
  size?: CardSize;

  /** A background of its own, for a card over a color or a picture. */
  filled?: boolean;

  /**
   * `sm` is tighter above, below and between the parts, as a modal is.
   * `none` drops the card's padding and the space between its parts, for
   * contents that run to its edges: an image, a table, a list with rules.
   * The corners still clip them. The parts keep their side padding, so an
   * image can sit edge to edge above a `Card.Header`.
   */
  padding?: "base" | "sm" | "none";

  /** Scrolls what doesn't fit, in a card whose height is limited, rather than clipping it. */
  scroll?: boolean;

  /**
   * Makes the card a link to here. The `Card.Title` is the link, so a
   * screen reader names it by the title alone, and it's stretched over the
   * whole card, so all of it is clickable. Give the card a title, and
   * nothing else clickable: it would sit under the stretched link.
   */
  href?: string;

  /**
   * With `href`, the link goes to another site: it opens in a new tab, says
   * so to a screen reader, and `Card.Corners` shows an arrow out of the box
   * in its end corner, unless something else is there.
   */
  external?: boolean;
}

function hasColumns(children: ReactNode): boolean {
  return Children.toArray(children).some(
    (child) =>
      isValidElement<{ children?: ReactNode }>(child) &&
      (child.type === Columns || (child.type === Fragment && hasColumns(child.props.children))),
  );
}

/** A bordered surface that groups related content. */
const Card = ({
  size = "base",
  filled = false,
  padding = "base",
  scroll = false,
  href,
  external = false,
  children,
  ...rest
}: CardProps): ReactElement => {
  // Columns pad themselves, out to the card's edges.
  const columns = hasColumns(children);

  return (
    <CardContext.Provider value={{ inCard: true, size, href, external }}>
      <div
        {...rest}
        {...stylex.props(
          surface.card,
          transition.colors,
          styles.card,
          filled && styles.filled,
          padding === "none" ? null : paddings[padding === "base" ? size : padding],
          columns && styles.hasColumns,
          scroll && styles.scrolls,
          scroll && layoutGaps[gaps[padding]],
          href !== undefined && [styles.linked, filled && styles.linkedFilled],
        )}
      >
        {scroll ? children : <Stack gap={gaps[padding]}>{children}</Stack>}
      </div>
    </CardContext.Provider>
  );
};

export interface CardHeaderProps extends PartProps {
  /** Beside the title, its first child, in the upper right: a `Badge`, say. */
  end?: ReactNode;
}

/** The title and description, at the top. */
const Header: FC<CardHeaderProps> = ({ end, children, ...rest }) => {
  const [title, ...below] = Children.toArray(children);
  const { size } = useContext(CardContext);

  return (
    <div {...rest} {...stylex.props(usePart())}>
      <Stack gap={size === "lg" ? "md" : "xs"}>
        {end === undefined || end === null ? (
          title
        ) : (
          <Group gap="sm" align="start" justify="between" wrap={false}>
            {title}
            <div {...stylex.props(styles.headerEnd)}>{end}</div>
          </Group>
        )}
        {below}
      </Stack>
    </div>
  );
};

export interface CardTitleProps extends PartProps<HTMLHeadingElement> {
  /**
   * The element: a heading at the level the page needs (`h3` by default),
   * or `p` where a heading would clutter the outline.
   */
  as?: "h2" | "h3" | "h4" | "p";
}

const Title: FC<CardTitleProps> = ({ as: Element = "h3", children, ...rest }) => {
  const { href, external, size } = useContext(CardContext);

  return (
    <Element {...rest} {...stylex.props(styles.title, size === "lg" && styles.titleLg)}>
      {href === undefined ? (
        children
      ) : (
        <Anchor
          href={href}
          data-card-link=""
          {...(external && { target: "_blank" })}
          {...stylex.props(styles.titleLink)}
        >
          {children}
          {external ? (
            <span {...stylex.props(a11y.visuallyHidden)}> (opens in a new tab)</span>
          ) : null}
        </Anchor>
      )}
    </Element>
  );
};

export interface CardDescriptionProps extends PartProps<HTMLParagraphElement> {
  /** Cut it off after this many lines, for cards in a row. A screen reader still hears it all. */
  lines?: number;
}

/** A line under the title, in a quieter color. */
const Description: FC<CardDescriptionProps> = ({ lines, ...props }) => {
  const { size } = useContext(CardContext);
  return (
    <p
      {...props}
      {...stylex.props(
        styles.description,
        size === "lg" && styles.descriptionLg,
        lines !== undefined && styles.clamped(lines),
      )}
    />
  );
};

/** The card's content. */
const Body: FC<PartProps> = (props) => <div {...props} {...stylex.props(usePart())} />;

export interface CardFooterProps extends PartProps {
  /** Rule the footer off from what's above it. */
  divided?: boolean;
  /** `between` sends the first and last to either side. Defaults to `start`. */
  justify?: "start" | "between";
}

/** Actions or details, in a row, at the bottom however tall the card. */
const Footer: FC<CardFooterProps> = ({ divided = false, justify = "start", children, ...rest }) => {
  const { size } = useContext(CardContext);
  return (
    <div
      {...rest}
      {...stylex.props(
        styles.footer,
        usePart(),
        divided && [styles.divided, size === "lg" && styles.dividedLg],
      )}
    >
      <Group gap="sm" justify={justify}>
        {children}
      </Group>
    </div>
  );
};

export interface CardCornersProps extends PartProps {
  /** In the upper left (the start, in a right-to-left page the right). */
  start?: ReactNode;
  /** In the upper right: a `Badge`, say. */
  end?: ReactNode;
}

/**
 * A row along the top, above the title, with something in either corner:
 * a `Card.Icon` in the start, a `Badge` in the end. On an `external` card
 * the end shows an arrow out of the box, unless `end` is given. For a badge
 * alone, give it to `Card.Header`'s `end`, beside the title.
 */
const Corners: FC<CardCornersProps> = ({ start, end, ...rest }) => {
  const { href, external } = useContext(CardContext);
  const trailing =
    end ??
    (href !== undefined && external ? (
      <HiArrowTopRightOnSquare aria-hidden="true" {...stylex.props(styles.external)} />
    ) : null);

  return (
    <div {...rest} {...stylex.props(usePart())}>
      <Group gap="sm" align="start" justify="between" wrap={false}>
        {start}
        {trailing === undefined || trailing === null ? null : (
          <div {...stylex.props(styles.cornerEnd)}>{trailing}</div>
        )}
      </Group>
    </div>
  );
};

export interface CardIconProps {
  icon: IconType;
}

/** An icon on a tinted tile, for `Card.Corners`' start: what the card's about. */
const Icon: FC<CardIconProps> = ({ icon: Glyph }) => (
  <div aria-hidden="true" {...stylex.props(styles.icon)}>
    <Glyph {...stylex.props(styles.iconGlyph)} />
  </div>
);

/** A quiet line in the mono face, last: where the link goes, a date. */
const Meta: FC<PartProps<HTMLParagraphElement>> = (props) => (
  <p {...props} {...stylex.props(usePart(), styles.meta)} />
);

export interface CardColumnsProps extends PartProps {
  /**
   * How the width splits: `equal` (the default); `narrow-start`, two parts
   * to three, for a pitch beside a form; or `narrow-end`, the other way
   * round.
   */
  widths?: "equal" | "narrow-start" | "narrow-end";

  /** Rule the columns off from each other: the default. */
  divided?: boolean;

  /** Side by side, two columns swap places. Stacked, they keep their order. */
  reverse?: boolean;

  /** Stay stacked at every width. */
  stacked?: boolean;
}

interface ColumnsState {
  divided: boolean;
  reverse: boolean;
  stacked: boolean;
}

const ColumnsContext = createContext<ColumnsState>({
  divided: true,
  reverse: false,
  stacked: false,
});

const widthStyles = {
  equal: styles.equal,
  "narrow-start": styles.narrowStart,
  "narrow-end": styles.narrowEnd,
} as const;

/**
 * `Card.Column`s side by side, a rule down between them, out to the card's
 * edges. Narrower than `md`, they stack, a rule across between them.
 */
const Columns: FC<CardColumnsProps> = ({
  widths = "equal",
  divided = true,
  reverse = false,
  stacked = false,
  ...rest
}) => (
  <ColumnsContext.Provider value={{ divided, reverse: reverse && !stacked, stacked }}>
    <div
      {...rest}
      {...stylex.props(styles.columns, widthStyles[widths], stacked && styles.stacked)}
    />
  </ColumnsContext.Provider>
);

export interface CardColumnProps extends PartProps {
  /**
   * Hide it while the columns stack: for something to the side of the
   * point, like a sign-in's pitch, that a phone can do without.
   */
  hideWhenStacked?: boolean;

  /** `center` centers its contents in the column's height. Defaults to `start`. */
  align?: "start" | "center";

  /** Decoration behind the contents, positioned to fill the column. */
  backdrop?: ReactNode;
}

/**
 * One of `Card.Columns`: padded, and spacing its parts as a card does. The
 * parts inside it leave the padding to it.
 */
const Column: FC<CardColumnProps> = ({
  hideWhenStacked = false,
  align = "start",
  backdrop,
  children,
  ...rest
}) => {
  const card = useContext(CardContext);
  const { divided, reverse, stacked } = useContext(ColumnsContext);
  const contents = [
    styles.column,
    card.size === "lg" && styles.columnLg,
    align === "center" && styles.centered,
  ];
  const parts = <Stack gap="lg">{children}</Stack>;

  return (
    <CardContext.Provider value={{ ...card, inCard: false }}>
      <div
        {...rest}
        {...stylex.props(
          backdrop ? styles.backed : contents,
          divided && [
            styles.ruled,
            stacked && styles.ruledStacked,
            reverse && styles.ruledReversed,
          ],
          reverse && styles.reversed,
          hideWhenStacked && styles.hiddenStacked,
          hideWhenStacked && backdrop ? styles.backedHiddenStacked : null,
        )}
      >
        {backdrop ? (
          <>
            <div {...stylex.props(styles.backdrop)}>{backdrop}</div>
            <div {...stylex.props(contents, styles.overBackdrop)}>{parts}</div>
          </>
        ) : (
          parts
        )}
      </div>
    </CardContext.Provider>
  );
};

Card.Columns = Columns;
Card.Column = Column;
Card.Corners = Corners;
Card.Icon = Icon;
Card.Header = Header;
Card.Title = Title;
Card.Description = Description;
Card.Body = Body;
Card.Footer = Footer;
Card.Meta = Meta;

export default Card;
