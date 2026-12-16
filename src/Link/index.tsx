"use client";

import * as stylex from "@stylexjs/stylex";
import {
  createContext,
  useContext,
  type ComponentPropsWithRef,
  type ElementType,
  type FC,
  type MouseEvent,
  type PropsWithChildren,
} from "react";
import { HiArrowUpRight } from "react-icons/hi2";

import { a11y, focusRing, transition } from "../theme/styles";
import { colors } from "../theme/tokens.stylex";
import { attachVisitor, hasOrigin, newTabRel } from "./siblings";

export { isSiblingHost, PHID_PARAM } from "./siblings";

/** An `<a>`'s props, with `href`: what a site's router link takes from `LinkProvider`. */
export type RouterLinkProps = ComponentPropsWithRef<"a"> & { href: string };

export interface LinkProviderProps {
  /**
   * The site's router link, for paths on the site: Next's `Link`, or a
   * wrapper that hands `href` to React Router's or TanStack's as `to`.
   * Without one, every link is a plain `<a>`.
   */
  component?: ElementType<RouterLinkProps>;
  /**
   * The visitor's PostHog id, such as `() => posthog.get_distinct_id()`.
   * A link to another Determinate site carries it as `?phid=`, so that
   * site's analytics know the visitor. Without one, or where it returns
   * nothing, links go as they are.
   */
  visitorId?: () => string | null | undefined;
}

const LinkContext = createContext<LinkProviderProps>({});

/** How every link in the library navigates: set once, around the page. */
export const LinkProvider: FC<PropsWithChildren<LinkProviderProps>> = ({
  component,
  visitorId,
  children,
}) => (
  <LinkContext.Provider value={{ component, visitorId }}>
    {children}
  </LinkContext.Provider>
);

/** An `<a>`, or the site's router link for a path on the site: the behavior every link in the library shares, without `Link`'s look. Not exported from the package. */
export const Anchor: FC<RouterLinkProps> = ({
  href,
  rel,
  onClick,
  ...props
}) => {
  const { component: RouterLink, visitorId } = useContext(LinkContext);
  const newTab = props.target === "_blank";
  const routed =
    RouterLink !== undefined &&
    !hasOrigin(href) &&
    !newTab &&
    props.download === undefined;
  const Element: ElementType<RouterLinkProps> = routed ? RouterLink : "a";

  const click = (event: MouseEvent<HTMLAnchorElement>) => {
    onClick?.(event);
    const id = visitorId?.();
    if (id) attachVisitor(event.currentTarget, id);
  };

  return (
    <Element
      {...props}
      href={href}
      rel={rel ?? (newTab ? newTabRel(href) : undefined)}
      onClick={click}
    />
  );
};

const styles = stylex.create({
  link: {
    color: {
      default: colors.foreground,
      ":hover": colors.mutedForeground,
    },
    textDecorationLine: "underline",
    textDecorationThickness: "from-font",
    textUnderlineOffset: "0.125em",
    textDecorationColor: "currentColor",
  },
  hover: {
    textDecorationColor: {
      default: "transparent",
      ":hover": "currentColor",
    },
  },
  arrow: {
    display: "inline-block",
    width: "0.75em",
    height: "0.75em",
    marginInlineStart: "0.125em",
    color: colors.mutedForeground,
  },
});

export type LinkProps = Omit<RouterLinkProps, "className" | "style"> & {
  /** `always` (the default), or `hover` for a list of links, such as a footer's: never in a sentence. */
  underline?: "always" | "hover";
};

/**
 * A link, in the text's color and underlined. A path on the site goes
 * through `LinkProvider`'s router link, and a link to another Determinate
 * site carries the visitor's PostHog id. One that opens a new tab shows an
 * arrow and says so to screen readers.
 */
const Link: FC<LinkProps> = ({ underline = "always", children, ...props }) => (
  <Anchor
    {...props}
    {...stylex.props(
      transition.colors,
      focusRing.offset,
      styles.link,
      underline === "hover" ? styles.hover : null,
    )}
  >
    {children}
    {props.target === "_blank" ? (
      <>
        <HiArrowUpRight aria-hidden="true" {...stylex.props(styles.arrow)} />
        <span {...stylex.props(a11y.visuallyHidden)}>
          {" "}
          (opens in a new tab)
        </span>
      </>
    ) : null}
  </Anchor>
);

export default Link;
