"use client";

import {
  createContext,
  useContext,
  useMemo,
  type ComponentPropsWithRef,
  type ElementType,
  type FC,
  type MouseEvent,
  type PropsWithChildren,
} from "react";

import { attachVisitor, hasOrigin, newTabRel } from "./siblings";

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
}) => {
  const value = useMemo(
    () => ({ component, visitorId }),
    [component, visitorId],
  );
  return <LinkContext.Provider value={value}>{children}</LinkContext.Provider>;
};

/** An `<a>`, or the site's router link for a path on the site. Internal. */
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
