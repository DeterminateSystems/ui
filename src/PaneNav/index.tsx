"use client";

import * as stylex from "@stylexjs/stylex";
import {
  Children,
  useLayoutEffect,
  useRef,
  type AnchorHTMLAttributes,
  type FC,
  type ReactElement,
  type ReactNode,
} from "react";

import { Anchor } from "../Link";
import { gaps } from "../theme/layout";
import { focusRing, transition } from "../theme/styles";
import { colors, fontSizes, fontWeights, radii, sizes, space } from "../theme/tokens.stylex";

const styles = stylex.create({
  // One row, scrolling sideways when it's wider than its place, over a rule.
  list: {
    display: "flex",
    margin: 0,
    paddingInline: 0,
    paddingBlockEnd: space.xs,
    listStyle: "none",
    overflowX: "auto",
    scrollbarWidth: "none",
    borderBlockEndWidth: 1,
    borderBlockEndStyle: "solid",
    borderBlockEndColor: colors.border,
  },
  li: {
    flexShrink: 0,
  },
  // Quiet text, firming up on hover.
  item: {
    position: "relative",
    display: "inline-flex",
    alignItems: "center",
    height: sizes.control,
    paddingInline: space.sm,
    borderRadius: radii.sm,
    fontSize: fontSizes.sm,
    fontWeight: fontWeights.medium,
    whiteSpace: "nowrap",
    textDecoration: "none",
    color: {
      default: colors.mutedForeground,
      ":hover": colors.foreground,
    },
    // A bar under it, on the rule: faint on hover, bold on the current one.
    "::after": {
      content: '""',
      position: "absolute",
      insetInline: space.sm,
      insetBlockEnd: space["-xs"],
      height: 2,
      borderRadius: radii.full,
      backgroundColor: {
        default: "transparent",
        ":hover": colors.borderHover,
      },
    },
  },
  current: {
    color: colors.foreground,
    "::after": {
      backgroundColor: {
        default: colors.foreground,
        ":hover": colors.foreground,
      },
    },
  },
  icon: {
    display: "inline-flex",
    flexShrink: 0,
    fontSize: sizes.iconSm,
  },
  trailing: {
    display: "inline-flex",
    fontSize: fontSizes.xs,
    fontWeight: fontWeights.medium,
    color: colors.mutedForeground,
    fontVariantNumeric: "tabular-nums",
  },
});

export interface PaneNavProps {
  /** Names the navigation for screen readers: "Settings", say. */
  "aria-label": string;
  /** `PaneNav.Item`s. */
  children: ReactNode;
}

/**
 * A row of links, one per pane of a page, the current one marked: account,
 * organizations, tokens. Each pane has its own address. Wider than its
 * place, the row scrolls sideways, the current pane in view.
 */
const PaneNav = ({ "aria-label": label, children }: PaneNavProps): ReactElement => {
  const list = useRef<HTMLUListElement>(null);

  // Keeps the current pane in view: before the first paint, so the row
  // doesn't jump, and whenever the row or the item changes size, as when the
  // page's fonts load or the window narrows.
  useLayoutEffect(() => {
    const row = list.current;
    const current = row?.querySelector<HTMLElement>('[aria-current="page"]');
    if (row === null || current === null || current === undefined) {
      return;
    }
    const reveal = () => {
      const start = current.offsetLeft - row.offsetLeft;
      const end = start + current.offsetWidth;
      if (start < row.scrollLeft || end > row.scrollLeft + row.clientWidth) {
        row.scrollLeft = start - (row.clientWidth - current.offsetWidth) / 2;
      }
    };
    reveal();
    const observer = new ResizeObserver(reveal);
    observer.observe(row);
    observer.observe(current);
    return () => observer.disconnect();
  }, []);

  return (
    <nav aria-label={label}>
      <ul ref={list} role="list" {...stylex.props(styles.list, gaps.xxs)}>
        {Children.map(children, (child) => (
          <li {...stylex.props(styles.li)}>{child}</li>
        ))}
      </ul>
    </nav>
  );
};

export interface PaneNavItemProps extends Omit<
  AnchorHTMLAttributes<HTMLAnchorElement>,
  "className" | "style" | "aria-current"
> {
  href: string;
  /** The pane shown now. */
  current?: boolean;
  /** Before the label, as decoration: `<HiKey />`. */
  icon?: ReactNode;
  /** After the label: a count. */
  trailing?: ReactNode;
}

/** A pane to go to. */
const Item: FC<PaneNavItemProps> = ({ current = false, icon, trailing, children, ...rest }) => (
  <Anchor
    {...rest}
    {...(current && { "aria-current": "page" as const })}
    {...stylex.props(
      transition.colors,
      focusRing.offset,
      focusRing.inset,
      gaps.xs,
      styles.item,
      current && styles.current,
    )}
  >
    {icon === undefined ? null : (
      <span aria-hidden="true" {...stylex.props(styles.icon)}>
        {icon}
      </span>
    )}
    {children}
    {trailing === undefined ? null : <span {...stylex.props(styles.trailing)}>{trailing}</span>}
  </Anchor>
);

PaneNav.Item = Item;

export default PaneNav;
