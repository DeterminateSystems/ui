import * as stylex from "@stylexjs/stylex";
import {
  Children,
  Fragment,
  isValidElement,
  type AnchorHTMLAttributes,
  type FC,
  type HTMLAttributes,
  type ReactElement,
  type ReactNode,
} from "react";
import { HiArrowUpRight } from "react-icons/hi2";

import Container, { type ContainerProps } from "../Container";
import Grid from "../Grid";
import Group from "../Group";
import Stack from "../Stack";
import { gaps } from "../theme/layout";
import { a11y, focusRing, transition } from "../theme/styles";
import { colors, fontSizes, fontWeights, lineHeights, media, space } from "../theme/tokens.stylex";

const styles = stylex.create({
  root: {
    width: "100%",
    borderBlockStartWidth: 1,
    borderBlockStartStyle: "solid",
    borderBlockStartColor: colors.border,
    fontSize: fontSizes.sm,
    lineHeight: lineHeights.normal,
    color: colors.mutedForeground,
  },
  muted: {
    backgroundColor: colors.muted,
  },
  full: {
    paddingBlock: {
      default: space["2xl"],
      [media.md]: space["3xl"],
    },
  },
  compact: {
    paddingBlock: space.xl,
  },

  // The brand beside the columns from `lg`, above them before.
  main: {
    display: "grid",
    gridTemplateColumns: "minmax(0, 1fr)",
    columnGap: space["4xl"],
    rowGap: space["2xl"],
  },
  // Two columns only with a brand to put in the first.
  withBrand: {
    gridTemplateColumns: {
      default: "minmax(0, 1fr)",
      [media.lg]: "minmax(0, 20rem) minmax(0, 1fr)",
    },
  },
  brand: {
    maxWidth: "24rem",
  },

  // Ruled off from what's above, when there is something above.
  bottom: {
    ":not(:first-child)": {
      paddingBlockStart: space.xl,
      borderBlockStartWidth: 1,
      borderBlockStartStyle: "solid",
      borderBlockStartColor: colors.border,
    },
  },
  // At the start on a phone; at the end once the row has room.
  stack: {
    display: "flex",
    flexDirection: "column",
    alignItems: "flex-start",
  },
  end: {
    alignItems: {
      default: "flex-start",
      [media.sm]: "flex-end",
    },
    textAlign: {
      default: "start",
      [media.sm]: "end",
    },
  },

  heading: {
    margin: 0,
    fontSize: fontSizes.sm,
    fontWeight: fontWeights.medium,
    lineHeight: lineHeights.tight,
    color: colors.foreground,
  },
  text: {
    margin: 0,
    maxWidth: "32rem",
  },

  link: {
    display: "inline-flex",
    alignItems: "center",
    borderRadius: 2,
    textDecoration: "none",
    color: {
      default: colors.mutedForeground,
      ":hover": colors.foreground,
    },
  },
  // Small, faint, and raised, like a footnote's mark: there, not loud.
  linkIcon: {
    flexShrink: 0,
    alignSelf: "flex-start",
    width: "0.7em",
    height: "0.7em",
    marginBlockStart: "0.15em",
    opacity: 0.55,
  },
});

/** The element's own attributes. Not `className` or `style`: the look is the footer's. */
type PartProps<E extends HTMLElement = HTMLDivElement> = Omit<
  HTMLAttributes<E>,
  "className" | "style"
>;

function has(children: ReactNode, part: unknown): boolean {
  return Children.toArray(children).some(
    (child) =>
      isValidElement<{ children?: ReactNode }>(child) &&
      (child.type === part || (child.type === Fragment && has(child.props.children, part))),
  );
}

export interface FooterProps extends PartProps {
  /** `plain` (the default), on the page's background, or `muted`, a step off it. */
  surface?: "plain" | "muted";
  /** The width of its content, as `Container`'s. Defaults to `xl`. */
  size?: ContainerProps["size"];
}

/**
 * The bottom of every page, for `PageLayout`'s `footer`, which is the
 * `<footer>`. Give it `Footer.Bottom` alone for a single row, or
 * `Footer.Main` above it for a brand and columns of links.
 */
const Footer = ({
  surface = "plain",
  size = "xl",
  children,
  ...rest
}: FooterProps): ReactElement => (
  <div
    {...rest}
    {...stylex.props(
      styles.root,
      surface === "muted" && styles.muted,
      has(children, Main) ? styles.full : styles.compact,
    )}
  >
    <Container size={size}>
      <Stack gap="3xl">{children}</Stack>
    </Container>
  </div>
);

/** The top: `Footer.Brand` beside `Footer.Columns`, or either alone. */
const Main: FC<PartProps> = ({ children, ...rest }) => (
  <div {...rest} {...stylex.props(styles.main, has(children, Brand) && styles.withBrand)}>
    {children}
  </div>
);

/** Who it is: a logo, a line about them, a form, `SocialLinks`. Stacked, at most a column wide. */
const Brand: FC<PartProps> = ({ children, ...rest }) => (
  <div {...rest} {...stylex.props(styles.brand)}>
    <Stack gap="lg" align="start">
      {children}
    </Stack>
  </div>
);

export interface FooterColumnsProps extends PartProps<HTMLElement> {
  /** Names the navigation for screen readers. Defaults to "Footer". */
  "aria-label"?: string;
}

/** `Footer.Column`s, as many to a row as fit, two on a phone. */
const Columns: FC<FooterColumnsProps> = ({ "aria-label": label = "Footer", children, ...rest }) => (
  <nav aria-label={label} {...rest}>
    <Grid minChildWidth="9rem" columnGap="xl" rowGap="2xl">
      {children}
    </Grid>
  </nav>
);

export interface FooterColumnProps extends Omit<PartProps, "title"> {
  /** Its heading. */
  title: ReactNode;
}

/**
 * A heading over a list: give it `Footer.Link`s, which make the list, or
 * anything else, such as badges, which it stacks.
 */
const Column: FC<FooterColumnProps> = ({ title, children, ...rest }) => {
  const links = Children.toArray(children).every(
    (child) => isValidElement(child) && child.type === Link,
  );

  return (
    <div {...rest}>
      <Stack gap="md">
        <Heading>{title}</Heading>
        {links ? (
          <Stack as="ul" gap="sm">
            {Children.map(children, (child) => (
              <li>{child}</li>
            ))}
          </Stack>
        ) : (
          <Stack gap="sm" align="start">
            {children}
          </Stack>
        )}
      </Stack>
    </div>
  );
};

/** A small heading: over a column, or a group of anything else. */
const Heading: FC<PartProps<HTMLHeadingElement>> = (props) => (
  <h2 {...props} {...stylex.props(styles.heading)} />
);

/** A line or two of quiet text: what they do, an address. */
const Text: FC<PartProps<HTMLParagraphElement>> = (props) => (
  <p {...props} {...stylex.props(styles.text)} />
);

export interface FooterLinkProps extends Omit<
  AnchorHTMLAttributes<HTMLAnchorElement>,
  "className" | "style" | "target" | "rel"
> {
  href: string;
  /** To another site: opens in a new tab, says so, and shows an arrow. */
  external?: boolean;
}

/** A quiet link, firming up on hover. */
const Link: FC<FooterLinkProps> = ({ external = false, children, ...rest }) => (
  <a
    {...rest}
    {...(external && { target: "_blank", rel: "noopener noreferrer" })}
    {...stylex.props(transition.colors, focusRing.offset, gaps.xxs, styles.link)}
  >
    {children}
    {external ? (
      <>
        <HiArrowUpRight aria-hidden="true" {...stylex.props(styles.linkIcon)} />
        <span {...stylex.props(a11y.visuallyHidden)}> (opens in a new tab)</span>
      </>
    ) : null}
  </a>
);

export interface FooterLinksProps extends PartProps<HTMLElement> {
  /** Names the navigation for screen readers: "Legal", say. */
  "aria-label": string;
}

/** `Footer.Link`s in a row that wraps: the policies, along the bottom. */
const Links: FC<FooterLinksProps> = ({ children, ...rest }) => (
  <nav {...rest}>
    <Group as="ul" gap="md">
      {Children.map(children, (child) => (
        <li>{child}</li>
      ))}
    </Group>
  </nav>
);

/**
 * A row along the bottom, ruled off from `Footer.Main`: the copyright, the
 * policies, `SocialLinks`. Its parts spread to either end and wrap. For more
 * than one line on a side, give it `Footer.Stack`s.
 */
const Bottom: FC<PartProps> = ({ children, ...rest }) => (
  <div {...rest} {...stylex.props(styles.bottom)}>
    <Group gap="lg" justify="between" align={has(children, FooterStack) ? "start" : "center"}>
      {children}
    </Group>
  </div>
);

export interface FooterStackProps extends PartProps {
  /** Line up at the end, from `sm` up: for the side of `Footer.Bottom` at the end. */
  end?: boolean;
}

/** A few things stacked, in `Footer.Bottom`. */
const FooterStack: FC<FooterStackProps> = ({ end = false, ...rest }) => (
  <div {...rest} {...stylex.props(styles.stack, gaps.md, end && styles.end)} />
);

export interface FooterCopyrightProps {
  /** Who holds it: "Lorem Ipsum, Inc." */
  holder: string;
  /** The first year, for a range up to `year`. */
  since?: number;
  /** The last year. Defaults to this one. */
  year?: number;
}

/** "© 2021–2026 Lorem Ipsum, Inc. All rights reserved." */
const Copyright: FC<FooterCopyrightProps> = ({
  holder,
  since,
  year = new Date().getFullYear(),
}) => (
  <p {...stylex.props(styles.text)}>
    © {since === undefined || since === year ? year : `${since}–${year}`} {holder} All rights
    reserved.
  </p>
);

Footer.Main = Main;
Footer.Brand = Brand;
Footer.Columns = Columns;
Footer.Column = Column;
Footer.Heading = Heading;
Footer.Text = Text;
Footer.Link = Link;
Footer.Links = Links;
Footer.Bottom = Bottom;
Footer.Stack = FooterStack;
Footer.Copyright = Copyright;

export default Footer;
