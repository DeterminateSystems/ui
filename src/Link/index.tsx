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
import { SIBLING_HOSTS } from "./sibling-hosts";
import { attachVisitor, hasOrigin, newTabRel } from "./siblings";

export { SIBLING_HOSTS } from "./sibling-hosts";
export { isSiblingHost, PHID_PARAM } from "./siblings";

/** The props a site's router link gets. */
export type RouterLinkProps = ComponentPropsWithRef<"a"> & { href: string };

export interface LinkProviderProps {
  /** The site's router link, for its own paths. */
  component?: ElementType<RouterLinkProps>;
  /** The visitor's PostHog id, added to links to sibling sites. */
  visitorId?: () => string | null | undefined;
  /** Defaults to `SIBLING_HOSTS`. */
  siblingHosts?: readonly string[];
}

const LinkContext = createContext<LinkProviderProps>({});

/** Routing and PostHog for every link in the library. */
export const LinkProvider: FC<PropsWithChildren<LinkProviderProps>> = ({
  component,
  visitorId,
  siblingHosts,
  children,
}) => (
  <LinkContext.Provider value={{ component, visitorId, siblingHosts }}>
    {children}
  </LinkContext.Provider>
);

/** Whether a `target` is a new tab: HTML reads `_blank` in any case. */
const opensNewTab = (target: string | undefined): boolean => target?.toLowerCase() === "_blank";

/** An unstyled link with `LinkProvider`'s behavior. */
export const Anchor: FC<RouterLinkProps> = ({ href, rel, onClick, onAuxClick, ...props }) => {
  const {
    component: RouterLink,
    visitorId,
    siblingHosts = SIBLING_HOSTS,
  } = useContext(LinkContext);
  const newTab = opensNewTab(props.target);
  const routed =
    RouterLink !== undefined && !hasOrigin(href) && !newTab && props.download === undefined;
  const Element: ElementType<RouterLinkProps> = routed ? RouterLink : "a";

  const attach = (link: HTMLAnchorElement) => {
    const id = visitorId?.();
    if (id) {
      attachVisitor(link, id, siblingHosts);
    }
  };
  const click = (event: MouseEvent<HTMLAnchorElement>) => {
    onClick?.(event);
    attach(event.currentTarget);
  };
  // A middle click opens a new tab without a `click`.
  const auxClick = (event: MouseEvent<HTMLAnchorElement>) => {
    onAuxClick?.(event);
    if (event.button === 1) {
      attach(event.currentTarget);
    }
  };

  return (
    <Element
      {...props}
      href={href}
      rel={rel ?? (newTab ? newTabRel(href, siblingHosts) : undefined)}
      onClick={click}
      onAuxClick={auxClick}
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
  // Small, faint, and raised, like a footnote's mark: there, not loud.
  arrow: {
    display: "inline-block",
    width: "0.7em",
    height: "0.7em",
    marginInlineStart: "0.125em",
    verticalAlign: "0.3em",
    opacity: 0.55,
  },
});

/** After the text of a link in prose that opens a new tab: an arrow, and a word to screen readers. */
export const NewTabMark: FC = () => (
  <>
    <HiArrowUpRight aria-hidden="true" {...stylex.props(styles.arrow)} />
    <span {...stylex.props(a11y.visuallyHidden)}> (opens in a new tab)</span>
  </>
);

export type LinkProps = Omit<RouterLinkProps, "className" | "style"> & {
  /** Defaults to `always`; `hover` is for lists of links. */
  underline?: "always" | "hover";
};

/** A link in running text. */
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
    {opensNewTab(props.target) ? <NewTabMark /> : null}
  </Anchor>
);

export default Link;
