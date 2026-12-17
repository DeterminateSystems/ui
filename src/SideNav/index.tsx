"use client";

import { Collapsible } from "@base-ui/react/collapsible";
import * as stylex from "@stylexjs/stylex";
import {
  Children,
  createContext,
  isValidElement,
  useContext,
  useLayoutEffect,
  useRef,
  useState,
  useSyncExternalStore,
  type FC,
  type ReactNode,
} from "react";
import { HiChevronRight } from "react-icons/hi2";

import { Anchor } from "../Link";
import Stack from "../Stack";
import { control, focusRing, navRow, transition } from "../theme/styles";
import {
  colors,
  fontSizes,
  motion,
  radii,
  sizes,
  space,
} from "../theme/tokens.stylex";

const styles = stylex.create({
  root: {
    fontSize: fontSizes.md,
  },
  row: {
    paddingBlock: space.xxs,
    paddingInline: space.xs,
    fontSize: "inherit",
  },
  link: {
    flexGrow: 1,
    minWidth: 0,
  },
  currentRow: {
    backgroundColor: colors.muted,
  },
  // The current page: in the brand's color on a tint, bolder without reflowing.
  current: {
    color: colors.mark,
    backgroundColor: colors.muted,
    WebkitTextStroke: "0.03em currentColor",
  },
  // A section with no page of its own: the whole row opens it.
  toggle: {
    width: "100%",
    justifyContent: "space-between",
    gap: space.xs,
    // Puts its caret where a caret button's sits.
    paddingInlineEnd: `calc((${sizes.controlSm} - ${space.xxs} - ${sizes.iconSm}) / 2)`,
    textAlign: "start",
    cursor: "pointer",
  },
  title: {
    color: colors.foreground,
  },
  // A section with a page of its own: its link and caret highlight as one row.
  sectionRow: {
    display: "flex",
    alignItems: "stretch",
    minHeight: sizes.controlSm,
    boxSizing: "border-box",
    borderRadius: radii.md,
    color: {
      default: colors.mutedForeground,
      ":hover": colors.foreground,
    },
    borderWidth: 1,
    borderStyle: "solid",
    borderColor: {
      default: "transparent",
      ":hover": colors.border,
    },
    backgroundColor: {
      default: "transparent",
      ":hover": colors.muted,
    },
  },
  inRow: {
    minHeight: 0,
    borderWidth: 0,
    backgroundColor: "transparent",
  },
  caretButton: {
    display: "grid",
    placeItems: "center",
    flexShrink: 0,
    width: `calc(${sizes.controlSm} - ${space.xxs})`,
    borderRadius: radii.md,
    color: "inherit",
    cursor: "pointer",
  },
  caret: {
    flexShrink: 0,
    width: sizes.iconSm,
    height: sizes.iconSm,
    transitionProperty: "transform",
    transitionDuration: motion.duration,
    transitionTimingFunction: motion.easing,
    transform: {
      default: "none",
      [stylex.when.ancestor(":is([aria-expanded=true])")]: "rotate(90deg)",
    },
  },
  // Indented under its title, a rule down its side.
  panel: {
    overflow: "hidden",
    height: "var(--collapsible-panel-height)",
    transitionProperty: "height",
    transitionDuration: motion.duration,
    transitionTimingFunction: motion.easing,
    ":is([data-starting-style], [data-ending-style])": {
      height: 0,
    },
  },
  // Until a saved state is restored, so it doesn't animate in.
  still: {
    transitionDuration: "0s",
  },
  nested: {
    fontSize: "0.95em",
    marginInlineStart: space.xxs,
    paddingInlineStart: space.sm,
    borderInlineStartWidth: 1,
    borderInlineStartStyle: "solid",
    borderInlineStartColor: colors.border,
  },
});

type Saved = {
  initial: () => Set<string> | null;
  save: (key: string, open: boolean) => void;
};

function read(storageKey: string): Set<string> | null {
  try {
    const value: unknown = JSON.parse(
      localStorage.getItem(storageKey) ?? "null",
    );
    return Array.isArray(value)
      ? new Set(value.filter((v) => typeof v === "string"))
      : null;
  } catch {
    return null;
  }
}

function useSaved(storageKey: string): Saved {
  const initial = useRef<Set<string> | null>(undefined);
  return {
    initial: () => {
      if (initial.current === undefined) initial.current = read(storageKey);
      return initial.current;
    },
    save: (key, open) => {
      const keys = read(storageKey) ?? new Set();
      if (open) keys.add(key);
      else keys.delete(key);
      try {
        localStorage.setItem(storageKey, JSON.stringify([...keys]));
      } catch {
        // Storage is full or turned off.
      }
    },
  };
}

const SavedContext = createContext<Saved | null>(null);

/** Whether a part sits inside a section. */
const NestedContext = createContext(false);

/** Hides the nav until `restoreScript` has set its sections. */
const hideScript =
  '(function(){var s=document.createElement("style");s.id="sidenav-pending";s.textContent="[data-sidenav]{visibility:hidden}";document.head.appendChild(s)})()';

/** Opens the saved sections as the page is parsed, before it's painted or hydrated. */
const restoreScript =
  '(function(){var n=document.currentScript.previousElementSibling,k;try{k=JSON.parse(localStorage.getItem(n.dataset.sidenav));if(Array.isArray(k))n.querySelectorAll("[data-sidenav-section]").forEach(function(s){var o=s.hasAttribute("data-sidenav-current")||k.indexOf(s.dataset.sidenavSection)>=0,p=s.querySelector("[data-sidenav-panel]");s.querySelector("[aria-expanded]").setAttribute("aria-expanded",o);p.removeAttribute("data-starting-style");if(o){p.removeAttribute("hidden");p.removeAttribute("data-closed");p.setAttribute("data-open","")}else{p.setAttribute("hidden","until-found");p.removeAttribute("data-open");p.setAttribute("data-closed","")}})}catch(e){}var h=document.getElementById("sidenav-pending");if(h)h.remove()})()';

const noop = () => () => {};

/** Whether this render is the server's, or hydrating it: the only time its scripts run. */
const useServerRender = () =>
  useSyncExternalStore(
    noop,
    () => false,
    () => true,
  );

/** Whether `children` hold the current page, however deep. */
function holdsActive(children: ReactNode): boolean {
  return Children.toArray(children).some(
    (child) =>
      isValidElement<{ active?: boolean; children?: ReactNode }>(child) &&
      (child.props.active === true || holdsActive(child.props.children)),
  );
}

export interface SideNavProps {
  /** What it's called to screen readers. Defaults to "Docs". */
  label?: string;
  /** The `localStorage` key the open sections are kept under. Defaults to "sidebar-open". */
  storageKey?: string;
  /** `SideNav.Link`s and `SideNav.Section`s. */
  children: ReactNode;
}

/** A site's pages, in sections that open and close: a docs sidebar. */
const Root: FC<SideNavProps> = ({
  label = "Docs",
  storageKey = "sidebar-open",
  children,
}) => {
  const saved = useSaved(storageKey);
  const server = useServerRender();

  return (
    <SavedContext.Provider value={saved}>
      {server ? (
        <script dangerouslySetInnerHTML={{ __html: hideScript }} />
      ) : null}
      <nav
        aria-label={label}
        data-sidenav={storageKey}
        {...stylex.props(styles.root)}
      >
        <Stack as="ul" gap="none">
          {children}
        </Stack>
      </nav>
      {server ? (
        <script dangerouslySetInnerHTML={{ __html: restoreScript }} />
      ) : null}
    </SavedContext.Provider>
  );
};

export interface SideNavLinkProps {
  href: string;
  /** The current page. */
  active?: boolean;
  children: ReactNode;
}

/** A page. */
const Link: FC<SideNavLinkProps> = ({ href, active = false, children }) => {
  const nested = useContext(NestedContext);

  return (
    <li>
      <Anchor
        href={href}
        aria-current={active ? "page" : undefined}
        {...stylex.props(
          transition.colors,
          focusRing.inset,
          navRow.base,
          styles.row,
          styles.link,
          nested ? null : styles.title,
          active ? styles.current : null,
        )}
      >
        {children}
      </Anchor>
    </li>
  );
};

export interface SideNavSectionProps {
  title: string;
  /** What its open state is saved under. Defaults to `href`, or else `title`. */
  id?: string;
  /** The section's own page. Its title links there, and a caret beside it opens the section. */
  href?: string;
  /** The section's own page is the current one. */
  active?: boolean;
  /** The current page is in it, however deep. Worked out from `children` by default: pass it when they're wrapped in components of your own. */
  holdsCurrent?: boolean;
  /** Open on a first visit, before any is saved. A section holding the current page is always open. */
  defaultOpen?: boolean;
  /** Its pages: `SideNav.Link`s, and `SideNav.Section`s nested in it. */
  children: ReactNode;
}

/** Pages under a title, shown and hidden. */
const Section: FC<SideNavSectionProps> = ({
  title,
  id,
  href,
  active = false,
  holdsCurrent,
  defaultOpen,
  children,
}) => {
  const saved = useContext(SavedContext);
  const nested = useContext(NestedContext);
  const key = id ?? href ?? title;
  const current = active || (holdsCurrent ?? holdsActive(children));
  const [open, setOpen] = useState(defaultOpen ?? current);
  const [restored, setRestored] = useState(false);

  useLayoutEffect(() => {
    if (saved === null) return;
    const keys = saved.initial();
    const next = current || (keys === null ? open : keys.has(key));
    if (current || keys === null) saved.save(key, next);
    setOpen(next);
    const frame = requestAnimationFrame(() => setRestored(true));
    return () => cancelAnimationFrame(frame);
  }, []);

  const toggle = (next: boolean) => {
    setOpen(next);
    saved?.save(key, next);
  };
  const caret = (
    <HiChevronRight aria-hidden="true" {...stylex.props(styles.caret)} />
  );

  return (
    <li>
      <Collapsible.Root
        open={open}
        onOpenChange={toggle}
        data-sidenav-section={key}
        data-sidenav-current={current ? "" : undefined}
      >
        {href !== undefined ? (
          <div
            {...stylex.props(
              styles.sectionRow,
              active ? styles.currentRow : null,
            )}
          >
            <Anchor
              href={href}
              aria-current={active ? "page" : undefined}
              {...stylex.props(
                transition.colors,
                focusRing.inset,
                navRow.base,
                styles.row,
                styles.inRow,
                styles.link,
                nested ? null : styles.title,
                active ? styles.current : null,
              )}
            >
              {title}
            </Anchor>
            <Collapsible.Trigger
              aria-label={`${title} pages`}
              suppressHydrationWarning
              {...stylex.props(
                control.reset,
                focusRing.inset,
                styles.caretButton,
                stylex.defaultMarker(),
              )}
            >
              {caret}
            </Collapsible.Trigger>
          </div>
        ) : (
          <Collapsible.Trigger
            suppressHydrationWarning
            {...stylex.props(
              control.reset,
              transition.colors,
              focusRing.inset,
              navRow.base,
              styles.row,
              styles.toggle,
              nested ? null : styles.title,
              stylex.defaultMarker(),
            )}
          >
            {title}
            {caret}
          </Collapsible.Trigger>
        )}
        <Collapsible.Panel
          hiddenUntilFound
          data-sidenav-panel=""
          suppressHydrationWarning
          {...stylex.props(styles.panel, restored ? null : styles.still)}
        >
          <div {...stylex.props(styles.nested)}>
            <NestedContext.Provider value={true}>
              <Stack as="ul" gap="none">
                {children}
              </Stack>
            </NestedContext.Provider>
          </div>
        </Collapsible.Panel>
      </Collapsible.Root>
    </li>
  );
};

const SideNav = Object.assign(Root, { Link, Section });

export default SideNav;
