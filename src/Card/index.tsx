import * as stylex from "@stylexjs/stylex";
import {
  createContext,
  useContext,
  type FC,
  type HTMLAttributes,
  type ReactNode,
} from "react";
import type { IconType } from "react-icons";
import { HiArrowTopRightOnSquare } from "react-icons/hi2";

import { a11y, surface, transition } from "../theme/styles";
import {
  colors,
  fontSizes,
  fontWeights,
  fonts,
  lineHeights,
  media,
  radii,
  sizes,
  space,
} from "../theme/tokens.stylex";

/*
  security.determinate.systems' cards: a large radius, a border, no shadow.
  In parts, as shadcn's are:

    <Card>
      <Card.Corners start={<Card.Icon icon={HiShieldCheck} />} end={<Badge>New</Badge>} />
      <Card.Header>
        <Card.Title>Title</Card.Title>
        <Card.Description>A line under it.</Card.Description>
      </Card.Header>
      <Card.Body>…</Card.Body>
      <Card.Footer divided>…</Card.Footer>
      <Card.Meta>determinate.systems</Card.Meta>
    </Card>

  The card spaces its parts; each part pads its own sides. With
  `padding="none"` the card doesn't, and what isn't a part runs to its
  edges.
*/
const styles = stylex.create({
  card: {
    display: "flex",
    flexDirection: "column",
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
      default: colors.card,
      ":has([data-card-link]:hover)": colors.muted,
    },
    outlineStyle: {
      default: "none",
      ":has([data-card-link]:focus-visible)": "solid",
    },
    outlineWidth: 2,
    outlineOffset: 2,
    outlineColor: colors.ring,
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
  padded: {
    gap: space.lg,
    paddingBlock: {
      default: space.lg,
      [media.sm]: space.xl,
    },
  },

  // Every part: the card's side padding.
  part: {
    paddingInline: {
      default: space.lg,
      [media.sm]: space.xl,
    },
  },
  header: {
    display: "flex",
    flexDirection: "column",
    gap: space.xs,
  },
  footer: {
    display: "flex",
    flexWrap: "wrap",
    alignItems: "center",
    gap: space.sm,
  },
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

  title: {
    margin: 0,
    fontSize: fontSizes.xl,
    fontWeight: fontWeights.semibold,
    lineHeight: lineHeights.tight,
    color: colors.foreground,
  },
  description: {
    margin: 0,
    fontSize: fontSizes.base,
    lineHeight: lineHeights.normal,
    color: colors.mutedForeground,
  },

  // The top row: something in each upper corner, above the title.
  corners: {
    display: "flex",
    alignItems: "flex-start",
    justifyContent: "space-between",
    gap: space.sm,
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

  // A tile for an icon: a tint of the link colour, the icon in it.
  icon: {
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
    width: sizes.cardIcon,
    height: sizes.cardIcon,
    borderRadius: radii.md,
    color: colors.link,
    backgroundColor: "color-mix(in srgb, currentColor 12%, transparent)",
  },
  iconGlyph: {
    width: sizes.iconMd,
    height: sizes.iconMd,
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
  href?: string;
  external: boolean;
}

const CardContext = createContext<CardState>({
  inCard: false,
  external: false,
});

/** A part's side padding, in a card. */
function usePart() {
  return useContext(CardContext).inCard && styles.part;
}

export interface CardProps extends PartProps {
  /**
   * `none` drops the card's padding and the space between its parts, for
   * contents that run to its edges: an image, a table, a list with rules.
   * The corners still clip them. The parts keep their side padding, so an
   * image can sit edge to edge above a `Card.Header`.
   */
  padding?: "default" | "none";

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

/** A bordered surface that groups related content. */
const Card = ({
  padding = "default",
  href,
  external = false,
  ...rest
}: CardProps) => (
  <CardContext.Provider value={{ inCard: true, href, external }}>
    <div
      {...rest}
      {...stylex.props(
        surface.card,
        transition.colors,
        styles.card,
        padding === "default" && styles.padded,
        href !== undefined && styles.linked,
      )}
    />
  </CardContext.Provider>
);

/** The title and description, at the top. */
const Header: FC<PartProps> = (props) => (
  <div {...props} {...stylex.props(usePart(), styles.header)} />
);

export interface CardTitleProps extends PartProps<HTMLHeadingElement> {
  /**
   * The element: a heading at the level the page needs (`h3` by default),
   * or `p` where a heading would clutter the outline.
   */
  as?: "h2" | "h3" | "h4" | "p";
}

const Title: FC<CardTitleProps> = ({
  as: Element = "h3",
  children,
  ...rest
}) => {
  const { href, external } = useContext(CardContext);

  return (
    <Element {...rest} {...stylex.props(styles.title)}>
      {href === undefined ? (
        children
      ) : (
        <a
          href={href}
          data-card-link=""
          {...(external && { target: "_blank", rel: "noopener noreferrer" })}
          {...stylex.props(styles.titleLink)}
        >
          {children}
          {external && (
            <span {...stylex.props(a11y.visuallyHidden)}>
              {" "}
              (opens in a new tab)
            </span>
          )}
        </a>
      )}
    </Element>
  );
};

/** A line under the title, in a quieter colour. */
const Description: FC<PartProps<HTMLParagraphElement>> = (props) => (
  <p {...props} {...stylex.props(styles.description)} />
);

/** The card's content. */
const Body: FC<PartProps> = (props) => (
  <div {...props} {...stylex.props(usePart())} />
);

export interface CardFooterProps extends PartProps {
  /** Rule the footer off from what's above it. */
  divided?: boolean;
}

/** Actions or details, at the bottom, in a row. */
const Footer: FC<CardFooterProps> = ({ divided = false, ...rest }) => (
  <div
    {...rest}
    {...stylex.props(usePart(), styles.footer, divided && styles.divided)}
  />
);

export interface CardCornersProps extends PartProps {
  /** In the upper left (the start, in a right-to-left page the right). */
  start?: ReactNode;
  /** In the upper right: a `Badge`, say. */
  end?: ReactNode;
}

/**
 * A row along the top, above the title, with something in either corner:
 * a `Card.Icon` in the start, a `Badge` in the end. On an `external` card
 * the end shows an arrow out of the box, unless `end` is given.
 */
const Corners: FC<CardCornersProps> = ({ start, end, ...rest }) => {
  const { href, external } = useContext(CardContext);
  const trailing =
    end ??
    (href !== undefined && external ? (
      <HiArrowTopRightOnSquare
        aria-hidden="true"
        {...stylex.props(styles.external)}
      />
    ) : null);

  return (
    <div {...rest} {...stylex.props(usePart(), styles.corners)}>
      {start}
      {trailing != null && (
        <div {...stylex.props(styles.cornerEnd)}>{trailing}</div>
      )}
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

Card.Corners = Corners;
Card.Icon = Icon;
Card.Header = Header;
Card.Title = Title;
Card.Description = Description;
Card.Body = Body;
Card.Footer = Footer;
Card.Meta = Meta;

export default Card;
