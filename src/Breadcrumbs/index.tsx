"use client";

import * as stylex from "@stylexjs/stylex";
import {
  Children,
  createContext,
  isValidElement,
  useContext,
  useEffect,
  useRef,
  useState,
  type AnchorHTMLAttributes,
  type FC,
  type ReactElement,
  type ReactNode,
} from "react";
import { HiChevronRight } from "react-icons/hi2";

import { Anchor } from "../Link";
import { gaps } from "../theme/layout";
import { control, focusRing, transition } from "../theme/styles";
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

const styles = stylex.create({
  list: {
    display: "flex",
    flexWrap: "wrap",
    alignItems: "center",
    margin: 0,
    padding: 0,
    listStyle: "none",
    rowGap: space.xxs,
    lineHeight: lineHeights.normal,
    color: colors.mutedForeground,
  },
  sm: { fontSize: fontSizes.sm, columnGap: space.xs },
  md: { fontSize: fontSizes.base, columnGap: space.xs },
  mono: { fontFamily: fonts.mono },
  start: { justifyContent: "flex-start" },
  center: { justifyContent: "center" },

  item: {
    display: "inline-flex",
    alignItems: "center",
    minWidth: 0,
  },
  // Bold on hover, rather than underlined.
  link: {
    display: "inline-flex",
    alignItems: "center",
    minWidth: 0,
    borderRadius: radii.xs,
    textDecoration: "none",
    color: {
      default: "inherit",
      ":hover": colors.foreground,
    },
  },
  hoverBold: {
    fontWeight: {
      default: "inherit",
      ":is(a:hover > *)": fontWeights.semibold,
    },
  },
  // Holds the label's bold width, so bolding it on hover doesn't move the
  // items after it.
  reserve: {
    display: "inline-flex",
    flexDirection: "column",
    "::after": {
      content: "attr(data-label)",
      height: 0,
      overflow: "hidden",
      visibility: "hidden",
      userSelect: "none",
      pointerEvents: "none",
      fontWeight: fontWeights.semibold,
    },
  },
  current: {
    display: "inline-flex",
    alignItems: "center",
    minWidth: 0,
    fontWeight: fontWeights.semibold,
    color: colors.foreground,
  },
  // A long name, like `owner/repo`, breaks rather than widening the page.
  label: {
    overflowWrap: "anywhere",
  },
  icon: {
    display: "inline-flex",
    flexShrink: 0,
    fontSize: sizes.iconSm,
  },
  separator: {
    display: "inline-flex",
    alignItems: "center",
    flexShrink: 0,
    color: colors.borderHover,
    userSelect: "none",
  },
  chevron: {
    width: sizes.iconXs,
    height: sizes.iconXs,
    color: colors.mutedForeground,
  },
  more: {
    display: "inline-flex",
    alignItems: "center",
    justifyContent: "center",
    minWidth: "1.5em",
    height: "1.5em",
    paddingInline: space.xxs,
    borderRadius: radii.sm,
    cursor: "pointer",
    color: {
      default: "inherit",
      ":hover": colors.foreground,
    },
    backgroundColor: {
      default: "transparent",
      ":hover": colors.accent,
    },
  },
});

interface TrailState {
  separator: "slash" | "chevron";
}

const TrailContext = createContext<TrailState>({ separator: "chevron" });

const Separator: FC = () => {
  const { separator } = useContext(TrailContext);

  return (
    <span aria-hidden="true" {...stylex.props(styles.separator)}>
      {separator === "chevron" ? <HiChevronRight {...stylex.props(styles.chevron)} /> : "/"}
    </span>
  );
};

export interface BreadcrumbsProps {
  /** Names the navigation for screen readers. Defaults to "Breadcrumb". */
  "aria-label"?: string;
  /** `chevron` (the default), an arrow between items, or `slash`, a `/`. */
  separator?: "slash" | "chevron";
  /** `sm` (the default), over a heading, or `md`. */
  size?: "sm" | "md";
  /** In the mono face, for a path of names, like an owner and a repo. */
  mono?: boolean;
  /** `start` (the default) or `center`, over a centered heading. */
  align?: "start" | "center";
  /**
   * End on a separator, every item a link, leaving the heading under it to
   * name the page: "Blog /" over a post's title.
   */
  trailing?: boolean;
  /**
   * Show at most this many items: the first, then "…", then the last ones.
   * The "…" shows the ones it stands for.
   */
  max?: number;
  /** `Breadcrumbs.Item`s, from the top of the site down. */
  children: ReactNode;
}

/** Where a page sits: the way back up, a link a step. */
const Breadcrumbs = ({
  "aria-label": label = "Breadcrumb",
  separator = "chevron",
  size = "sm",
  mono = false,
  align = "start",
  trailing = false,
  max,
  children,
}: BreadcrumbsProps): ReactElement => {
  const [expanded, setExpanded] = useState(false);
  const list = useRef<HTMLOListElement>(null);

  // Once expanded, the "…" is gone: focus goes to the first item it showed.
  useEffect(() => {
    if (expanded) {
      list.current?.children[1]?.querySelector<HTMLElement>("a, [aria-current]")?.focus();
    }
  }, [expanded]);
  const items = Children.toArray(children).filter(isValidElement);
  const hidden = max === undefined || expanded || items.length <= max ? 0 : items.length - max;
  const shown: ReactNode[] =
    hidden === 0
      ? items
      : [
          items[0],
          <button
            key="more"
            type="button"
            aria-label={`Show ${hidden} more`}
            onClick={() => setExpanded(true)}
            {...stylex.props(control.reset, transition.colors, focusRing.offset, styles.more)}
          >
            …
          </button>,
          ...items.slice(hidden + 1),
        ];

  return (
    <TrailContext.Provider value={{ separator }}>
      <nav aria-label={label}>
        <ol
          ref={list}
          {...stylex.props(styles.list, styles[size], mono && styles.mono, styles[align])}
        >
          {shown.map((item, i) => (
            <li
              key={isValidElement(item) && item.key !== null ? item.key : i}
              {...stylex.props(gaps.xs, styles.item)}
            >
              {i > 0 ? <Separator /> : null}
              {item}
              {trailing && i === shown.length - 1 ? <Separator /> : null}
            </li>
          ))}
        </ol>
      </nav>
    </TrailContext.Provider>
  );
};

export interface BreadcrumbItemProps extends Omit<
  AnchorHTMLAttributes<HTMLAnchorElement>,
  "className" | "style" | "aria-current"
> {
  /** Where it goes. Leave it out on the current page. */
  href?: string;
  /** This page: not a link, and marked so for screen readers. */
  current?: boolean;
  /** Before the label: an `Avatar`, an icon. */
  icon?: ReactNode;
}

/** A step on the way: a link, or the page you're on. */
const Item: FC<BreadcrumbItemProps> = ({ href, current = false, icon, children, ...rest }) => {
  const link = !current && href !== undefined;
  const inner = (
    <>
      {icon === undefined ? null : (
        <span aria-hidden="true" {...stylex.props(styles.icon)}>
          {icon}
        </span>
      )}
      <span
        {...(link && typeof children === "string" && { "data-label": children })}
        {...stylex.props(styles.label, link && styles.reserve, link && styles.hoverBold)}
      >
        {children}
      </span>
    </>
  );

  return link ? (
    <Anchor
      href={href}
      {...rest}
      {...stylex.props(transition.colors, focusRing.offset, gaps.xs, styles.link)}
    >
      {inner}
    </Anchor>
  ) : (
    <span
      {...(current && { "aria-current": "page" as const })}
      {...stylex.props(gaps.xs, current ? styles.current : null)}
    >
      {inner}
    </span>
  );
};

Breadcrumbs.Item = Item;

export default Breadcrumbs;
