import * as stylex from "@stylexjs/stylex";
import {
  createContext,
  useContext,
  useId,
  useState,
  type FC,
  type KeyboardEvent,
  type PropsWithChildren,
  type ReactNode,
} from "react";
import type { IconType } from "react-icons";
import { HiArrowUpRight } from "react-icons/hi2";

import { focusRing, transition } from "../theme/styles";
import {
  colors,
  fontSizes,
  fontWeights,
  media,
  radii,
  sizes,
  space,
} from "../theme/tokens.stylex";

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

  The parts render in the order they're written, so the list can go above
  the panels or below them. The look is security.determinate.systems' navbar
  items: quiet text, a pale fill under the open tab.
*/

type Variant = "card" | "plain";

interface TabsContextValue {
  value: string | undefined;
  select: (value: string) => void;
  tabId: (value: string) => string;
  panelId: (value: string) => string;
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

function slug(value: string): string {
  return value.toLowerCase().replace(/[^a-z0-9]+/g, "-");
}

const styles = stylex.create({
  card: {
    overflow: "hidden",
    borderWidth: 1,
    borderStyle: "solid",
    borderColor: colors.border,
    borderRadius: radii.lg,
    backgroundColor: colors.card,
    color: colors.foreground,
  },
  plain: {
    display: "flex",
    flexDirection: "column",
    gap: space.md,
  },

  // The row: the tablist, then anything after it that isn't a tab.
  list: {
    display: "flex",
    flexWrap: "wrap",
    alignItems: "center",
    gap: space.xxs,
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
    gap: space.xxs,
  },

  tab: {
    display: "inline-flex",
    alignItems: "center",
    gap: space.xs,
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
  // A link's arrow: it leaves the tabs.
  arrow: {
    flexShrink: 0,
    width: sizes.iconXs,
    height: sizes.iconXs,
  },

  panelCard: {
    padding: {
      default: space.lg,
      [media.sm]: space.xl,
    },
  },
});

function tabStyles(selected = false) {
  return stylex.props(
    transition.colors,
    focusRing.offset,
    styles.tab,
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
   * panel, and rules the list off from them; `plain` is the parts alone.
   */
  variant?: Variant;
}

/**
 * A set of panels, one open at a time, and a row of tabs that chooses
 * between them. Arrow keys, Home and End move between the tabs and open the
 * one they land on, per the ARIA tabs pattern.
 */
const Tabs = ({
  value: controlled,
  defaultValue,
  onValueChange,
  variant = "card",
  children,
}: PropsWithChildren<TabsProps>) => {
  const [uncontrolled, setUncontrolled] = useState(defaultValue);
  const value = controlled ?? uncontrolled;
  const id = useId();

  const context: TabsContextValue = {
    value,
    select: (next) => {
      setUncontrolled(next);
      onValueChange?.(next);
    },
    tabId: (tab) => `${id}-tab-${slug(tab)}`,
    panelId: (tab) => `${id}-panel-${slug(tab)}`,
    variant,
  };

  return (
    <TabsContext.Provider value={context}>
      <div {...stylex.props(styles[variant])}>{children}</div>
    </TabsContext.Provider>
  );
};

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

function onListKeyDown(event: KeyboardEvent<HTMLElement>) {
  const tabs = Array.from(
    event.currentTarget.querySelectorAll<HTMLElement>('[role="tab"]'),
  );
  const index = tabs.indexOf(event.target as HTMLElement);
  if (index === -1) return;

  const last = tabs.length - 1;
  let next: number;
  switch (event.key) {
    case "ArrowRight":
      next = index === last ? 0 : index + 1;
      break;
    case "ArrowLeft":
      next = index === 0 ? last : index - 1;
      break;
    case "Home":
      next = 0;
      break;
    case "End":
      next = last;
      break;
    default:
      return;
  }
  event.preventDefault();
  // Focusing opens it: the tab's own focus handler selects it.
  tabs[next]?.focus();
}

const List: FC<PropsWithChildren<TabsListProps>> = ({
  label,
  placement = "top",
  trailing,
  children,
}) => {
  const { variant } = useTabsContext("List");
  const card = variant === "card";

  return (
    <div
      {...stylex.props(
        styles.list,
        card && styles.listCard,
        card && (placement === "top" ? styles.listTop : styles.listBottom),
      )}
    >
      <div
        role="tablist"
        aria-label={label}
        onKeyDown={onListKeyDown}
        {...stylex.props(styles.tablist)}
      >
        {children}
      </div>
      {trailing}
    </div>
  );
};

export interface TabsTabProps {
  /** Matches the `value` of the panel it opens. */
  value: string;
  /** Shown before the label, from `sm` up. */
  icon?: IconType;
}

const Tab: FC<PropsWithChildren<TabsTabProps>> = ({
  value,
  icon: Icon,
  children,
}) => {
  const context = useTabsContext("Tab");
  const selected = context.value === value;

  return (
    <button
      type="button"
      role="tab"
      id={context.tabId(value)}
      aria-selected={selected}
      aria-controls={context.panelId(value)}
      // Only the open tab is in the tab order; the arrow keys reach the rest.
      // With none open yet, every tab is, so the row can still be reached.
      tabIndex={selected || context.value === undefined ? 0 : -1}
      onClick={() => context.select(value)}
      onFocus={() => {
        if (!selected) context.select(value);
      }}
      {...tabStyles(selected)}
    >
      {Icon && <Icon aria-hidden="true" {...stylex.props(styles.icon)} />}
      {children}
    </button>
  );
};

export interface TabsLinkProps {
  href: string;
  /** Shown before the label, from `sm` up. */
  icon?: IconType;
}

/**
 * Looks like a tab, but goes somewhere: for `trailing` on a `Tabs.List`. An
 * arrow after the label says it leaves.
 */
const Link: FC<PropsWithChildren<TabsLinkProps>> = ({
  href,
  icon: Icon,
  children,
}) => (
  <a href={href} {...tabStyles()}>
    {Icon && <Icon aria-hidden="true" {...stylex.props(styles.icon)} />}
    {children}
    <HiArrowUpRight aria-hidden="true" {...stylex.props(styles.arrow)} />
  </a>
);

export interface TabsPanelProps {
  /** Matches the `value` of the tab that opens it. */
  value: string;
}

const Panel: FC<PropsWithChildren<TabsPanelProps>> = ({ value, children }) => {
  const context = useTabsContext("Panel");

  return (
    <div
      role="tabpanel"
      id={context.panelId(value)}
      aria-labelledby={context.tabId(value)}
      hidden={context.value !== value}
      // Padding only: a `display` here would override `hidden`.
      {...stylex.props(context.variant === "card" && styles.panelCard)}
    >
      {children}
    </div>
  );
};

Tabs.List = List;
Tabs.Tab = Tab;
Tabs.Link = Link;
Tabs.Panel = Panel;

export default Tabs;
