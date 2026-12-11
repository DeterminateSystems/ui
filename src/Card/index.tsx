import * as stylex from "@stylexjs/stylex";
import { createContext, useContext, type FC, type HTMLAttributes } from "react";

import { surface, transition } from "../theme/styles";
import {
  colors,
  fontSizes,
  fontWeights,
  lineHeights,
  media,
  space,
} from "../theme/tokens.stylex";

/*
  security.determinate.systems' cards: a large radius, a border, no shadow.
  In parts, as shadcn's are:

    <Card>
      <Card.Header>
        <Card.Title>Title</Card.Title>
        <Card.Description>A line under it.</Card.Description>
      </Card.Header>
      <Card.Body>…</Card.Body>
      <Card.Footer divided>…</Card.Footer>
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
});

/**
 * The element's own attributes (an `id`, `aria-*`, `data-*`, handlers),
 * passed through. Not `className` or `style`: the look is the card's.
 */
type PartProps<E extends HTMLElement = HTMLDivElement> = Omit<
  HTMLAttributes<E>,
  "className" | "style"
>;

/** The card's `href`, for its title to carry. */
const CardLinkContext = createContext<string | undefined>(undefined);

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
}

/** A bordered surface that groups related content. */
const Card = ({ padding = "default", href, ...rest }: CardProps) => (
  <CardLinkContext.Provider value={href}>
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
  </CardLinkContext.Provider>
);

/** The title and description, at the top. */
const Header: FC<PartProps> = (props) => (
  <div {...props} {...stylex.props(styles.part, styles.header)} />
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
  const href = useContext(CardLinkContext);

  return (
    <Element {...rest} {...stylex.props(styles.title)}>
      {href === undefined ? (
        children
      ) : (
        <a href={href} data-card-link="" {...stylex.props(styles.titleLink)}>
          {children}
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
  <div {...props} {...stylex.props(styles.part)} />
);

export interface CardFooterProps extends PartProps {
  /** Rule the footer off from what's above it. */
  divided?: boolean;
}

/** Actions or details, at the bottom, in a row. */
const Footer: FC<CardFooterProps> = ({ divided = false, ...rest }) => (
  <div
    {...rest}
    {...stylex.props(styles.part, styles.footer, divided && styles.divided)}
  />
);

Card.Header = Header;
Card.Title = Title;
Card.Description = Description;
Card.Body = Body;
Card.Footer = Footer;

export default Card;
