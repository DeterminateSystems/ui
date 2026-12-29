"use client";

import { type TextDirection, useDirection } from "@base-ui/react/direction-provider";
import { Tabs as BaseTabs } from "@base-ui/react/tabs";
import * as stylex from "@stylexjs/stylex";
import {
  createContext,
  useContext,
  type FC,
  type KeyboardEvent,
  type PropsWithChildren,
  type ReactElement,
  type ReactNode,
  useSyncExternalStore,
} from "react";
import type { IconType } from "react-icons";
import { HiArrowUpRight } from "react-icons/hi2";

import Group from "../Group";
import { Anchor } from "../Link";
import { gaps } from "../theme/layout";
import { control, focusRing, surface, transition } from "../theme/styles";
import { colors, fontSizes, fontWeights, media, radii, sizes, space } from "../theme/tokens.stylex";

/*
  Tabs, in parts, the way shadcn and Mantine build them:

    <Tabs defaultValue="one">
      <Tabs.List label="Examples">
        <Tabs.Tab value="one">One</Tabs.Tab>
        <Tabs.Tab value="two">Two</Tabs.Tab>
      </Tabs.List>
      <Tabs.Panel value="one">…</Tabs.Panel>
      <Tabs.Panel value="two">…</Tabs.Panel>
    </Tabs>

  Base UI's tabs underneath do the behavior: the ARIA roles and ids, the
  roving focus, arrow keys, Home and End, and hiding the closed panels. These
  parts add the look, and render in the order they're written, so the list
  can go above the panels or below them. The look is security.determinate.systems' navbar
  items: quiet text, a pale fill under the open tab.
*/

type Variant = "card" | "outline" | "plain";

interface TabsContextValue {
  variant: Variant;
}

const TabsContext = createContext<TabsContextValue | null>(null);

function useTabsContext(part: string): TabsContextValue {
  const context = useContext(TabsContext);
  if (context === null) {
    throw new Error(`<Tabs.${part}> must be inside <Tabs>`);
  }
  return context;
}

const styles = stylex.create({
  plain: {
    display: "flex",
    flexDirection: "column",
  },

  // In a card, the list spans its width, ruled off from the panels.
  listCard: {
    paddingBlock: space.sm,
    paddingInline: {
      default: space.md,
      [media.sm]: space.lg,
    },
    borderColor: colors.border,
  },
  listTop: {
    borderBottomWidth: 1,
    borderBottomStyle: "solid",
  },
  listBottom: {
    borderTopWidth: 1,
    borderTopStyle: "solid",
  },
  tablist: {
    display: "flex",
    flexWrap: "wrap",
  },

  tab: {
    display: "inline-flex",
    alignItems: "center",
    height: sizes.control,
    paddingInline: {
      default: space.xs,
      [media.sm]: space.sm,
    },
    borderRadius: radii.sm,
    backgroundColor: {
      default: "transparent",
      ":hover": colors.accent,
    },
    color: {
      default: colors.mutedForeground,
      ":hover": colors.foreground,
    },
    fontSize: fontSizes.sm,
    fontWeight: fontWeights.medium,
    whiteSpace: "nowrap",
    textDecoration: "none",
    cursor: "pointer",
  },
  tabSelected: {
    backgroundColor: colors.accent,
    color: colors.foreground,
    cursor: "default",
  },
  // Only from `sm` up: the labels carry the meaning, and on a phone a row
  // fits more of them without.
  icon: {
    display: {
      default: "none",
      [media.sm]: "block",
    },
    flexShrink: 0,
    width: sizes.iconSm,
    height: sizes.iconSm,
  },
  // A link's arrow: it leaves the site.
  // Small, faint, and raised, like a footnote's mark: there, not loud.
  arrow: {
    flexShrink: 0,
    alignSelf: "flex-start",
    width: "0.7em",
    height: "0.7em",
    marginBlockStart: "0.15em",
    opacity: 0.55,
  },

  panelCard: {
    padding: {
      default: space.lg,
      [media.sm]: space.xl,
    },
  },
});

/** By variant: a card's frame, and its list and panels' padding and rules. */
const roots = {
  card: surface.card,
  outline: surface.outline,
  plain: [styles.plain, gaps.md],
} as const;
const framedList = {
  top: [styles.listCard, styles.listTop],
  bottom: [styles.listCard, styles.listBottom],
} as const;
const lists = {
  card: framedList,
  outline: framedList,
  plain: { top: null, bottom: null },
} as const;
const panels = {
  card: styles.panelCard,
  outline: styles.panelCard,
  plain: null,
} as const;

function tabStyles(selected = false) {
  return stylex.props(
    control.reset,
    transition.colors,
    focusRing.offset,
    styles.tab,
    gaps.xs,
    selected && styles.tabSelected,
  );
}

export interface TabsProps {
  /** The open tab's value, for a controlled `Tabs`. */
  value?: string;

  /** The tab to open first, for an uncontrolled `Tabs`. */
  defaultValue?: string;

  /** Called with a tab's value when it's chosen. */
  onValueChange?: (value: string) => void;

  /**
   * `card` (the default) frames the tabs in a bordered card, pads each
   * panel, and rules the list off from them; `outline` is the same frame
   * on the background it sits on; `plain` is the parts alone.
   */
  variant?: Variant;
}

/**
 * A set of panels, one open at a time, and a row of tabs that chooses
 * between them. Arrow keys, Home and End move between the tabs and open the
 * one they land on, per the ARIA tabs pattern.
 */
const Tabs = ({
  value,
  defaultValue,
  onValueChange,
  variant = "card",
  children,
}: PropsWithChildren<TabsProps>): ReactElement => (
  <TabsContext.Provider value={{ variant }}>
    <BaseTabs.Root
      value={value}
      defaultValue={defaultValue}
      // Base UI reports `null` when the open tab goes away.
      onValueChange={(next: unknown) => {
        if (typeof next === "string") {
          onValueChange?.(next);
        }
      }}
      {...stylex.props(roots[variant])}
    >
      {children}
    </BaseTabs.Root>
  </TabsContext.Provider>
);

export interface TabsListProps {
  /** What the tabs choose between, for a screen reader: "Operating system". */
  label: string;

  /**
   * Where the list sits relative to the panels, which sets which side a
   * card's rule is on. Write the parts in the same order.
   */
  placement?: "top" | "bottom";

  /**
   * After the tabs, in the same row but outside the tablist: a
   * `<Tabs.Link>`, say, which goes somewhere rather than opening a panel.
   */
  trailing?: ReactNode;
}

const List: FC<PropsWithChildren<TabsListProps>> = ({
  label,
  placement = "top",
  trailing,
  children,
}) => {
  const { variant } = useTabsContext("List");
  const direction = useDirection();

  return (
    <div
      onKeyDown={trailing ? (event) => arrowOntoTrailing(event, direction) : undefined}
      {...stylex.props(lists[variant][placement])}
    >
      {/* The row: the tablist, then anything after it that isn't a tab. */}
      <Group gap="xxs">
        <BaseTabs.List
          aria-label={label}
          // Arrowing onto a tab opens it: the panels are already there, so
          // there's nothing to wait for (the ARIA pattern's automatic mode).
          activateOnFocus
          // With trailing links, the arrows run on to them from the last tab
          // rather than wrapping round to the first (`arrowOntoTrailing`).
          loopFocus={!trailing}
          // Base UI's element, so the layouts' gap rather than a Group.
          {...stylex.props(styles.tablist, gaps.xxs)}
        >
          {children}
        </BaseTabs.List>
        {trailing}
      </Group>
    </div>
  );
};

export interface TabsTabProps {
  /** Matches the `value` of the panel it opens. */
  value: string;
  /** Shown before the label, from `sm` up. */
  icon?: IconType;
}

const Tab: FC<PropsWithChildren<TabsTabProps>> = ({ value, icon: Icon, children }) => (
  <BaseTabs.Tab
    value={value}
    // Base UI gives the open state as the tab renders.
    className={(state) => tabStyles(state.active).className ?? ""}
  >
    {Icon ? <Icon aria-hidden="true" {...stylex.props(styles.icon)} /> : null}
    {children}
  </BaseTabs.Tab>
);

export interface TabsLinkProps {
  href: string;
  /** Shown before the label, from `sm` up. */
  icon?: IconType;
}

/**
 * Looks like a tab, but goes somewhere: for `trailing` on a `Tabs.List`. An
 * arrow after the label says it leaves the site; a path on the same site
 * gets none.
 */
const Link: FC<PropsWithChildren<TabsLinkProps>> = ({ href, icon: Icon, children }) => {
  const origin = useSyncExternalStore(noChange, pageOrigin, noOrigin);

  return (
    <Anchor href={href} {...tabStyles()}>
      {Icon ? <Icon aria-hidden="true" {...stylex.props(styles.icon)} /> : null}
      {children}
      {isExternal(href, origin) ? (
        <HiArrowUpRight aria-hidden="true" {...stylex.props(styles.arrow)} />
      ) : null}
    </Anchor>
  );
};

const noChange = () => () => {};
const pageOrigin = () => window.location.origin;
const noOrigin = () => null;

/**
 * A URL with a scheme (`https:`, `mailto:`) or a protocol-relative one, read
 * as a browser reads it, unless it's on this page's origin. Before hydration
 * there's no page to compare with, so every such URL counts.
 */
function isExternal(href: string, origin: string | null): boolean {
  let start = 0;
  while (start < href.length && href.charCodeAt(start) <= 0x20) {
    start += 1;
  }
  const url = href.slice(start).replace(/[\t\n\r]/g, "");
  if (!/^([a-z][a-z\d+.-]*:|\/\/)/i.test(url)) {
    return false;
  }
  if (origin === null) {
    return true;
  }
  try {
    return new URL(url, origin).origin !== origin;
  } catch {
    return true;
  }
}

/**
 * Lets the arrow keys reach `trailing`'s links, which look like tabs: right
 * from the last tab moves onto the first link, and left from the first link
 * back to the last tab. The links stay outside the tablist, since they
 * aren't tabs, and Tab reaches them too. Base UI moves between the tabs.
 */
function arrowOntoTrailing(event: KeyboardEvent<HTMLElement>, direction: TextDirection) {
  const [forward, back] =
    direction === "rtl" ? ["ArrowLeft", "ArrowRight"] : ["ArrowRight", "ArrowLeft"];
  if (event.key !== forward && event.key !== back) {
    return;
  }

  const row = event.currentTarget;
  const tabs = Array.from(row.querySelectorAll<HTMLElement>('[role="tab"]:not([data-disabled])'));
  const links = Array.from(row.querySelectorAll<HTMLElement>("a[href]:not([role])"));
  const items = [...tabs, ...links];
  const at = event.target instanceof HTMLElement ? items.indexOf(event.target) : -1;
  const onLink = at >= tabs.length;
  const onLastTab = at === tabs.length - 1;
  if (at < 0 || (!onLink && !onLastTab)) {
    return;
  }

  const next = items[at + (event.key === forward ? 1 : -1)];
  if (!next || (onLastTab && event.key === back)) {
    return;
  }

  event.preventDefault();
  next.focus();
}

export interface TabsPanelProps {
  /** Matches the `value` of the tab that opens it. */
  value: string;
}

const Panel: FC<PropsWithChildren<TabsPanelProps>> = ({ value, children }) => {
  const { variant } = useTabsContext("Panel");

  return (
    <BaseTabs.Panel
      value={value}
      // Padding only: a `display` here would override `hidden`.
      {...stylex.props(panels[variant])}
    >
      {children}
    </BaseTabs.Panel>
  );
};

Tabs.List = List;
Tabs.Tab = Tab;
Tabs.Link = Link;
Tabs.Panel = Panel;

export default Tabs;
