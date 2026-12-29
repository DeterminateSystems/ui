"use client";

import { Collapsible } from "@base-ui/react/collapsible";
import { NavigationMenu } from "@base-ui/react/navigation-menu";
import * as stylex from "@stylexjs/stylex";
import {
  createContext,
  useContext,
  useEffect,
  useId,
  useRef,
  useState,
  type FC,
  type ReactNode,
} from "react";
import type { IconType } from "react-icons";
import { HiBars3, HiChevronDown, HiXMark } from "react-icons/hi2";

import Brandmark from "../Brandmark";
import Button from "../Button";
import Container from "../Container";
import Grid from "../Grid";
import Group from "../Group";
import { Anchor } from "../Link";
import Logo from "../Logo";
import Stack from "../Stack";
import { gaps } from "../theme/layout";
import { control, currentLink, focusRing, navRow, transition } from "../theme/styles";
import {
  colors,
  fontSizes,
  fontWeights,
  layers,
  media,
  motion,
  radii,
  sizes,
  space,
} from "../theme/tokens.stylex";

const styles = stylex.create({
  header: {
    position: "sticky",
    top: 0,
    zIndex: layers.sticky,
    borderBottomWidth: 1,
    borderBottomStyle: "solid",
    borderBottomColor: colors.border,
    backgroundColor: `color-mix(in srgb, ${colors.background} 90%, transparent)`,
    backdropFilter: "blur(8px)",
  },
  bar: {
    display: "grid",
    alignItems: "center",
    height: sizes.navbar,
  },
  brand: {
    display: "inline-flex",
    alignItems: "center",
    flexShrink: 0,
    marginInlineEnd: "auto",
    borderRadius: radii.md,
    fontSize: fontSizes.lg,
    fontWeight: fontWeights.semibold,
    color: "inherit",
    textDecoration: "none",
  },
  wide: {
    display: { default: "none", [media.lg]: "flex" },
  },
  narrow: {
    display: { default: "inline-flex", [media.lg]: "none" },
  },
  phone: {
    display: { default: "inline-flex", [media.sm]: "none" },
  },
  notPhone: {
    display: { default: "none", [media.sm]: "inline-flex" },
  },
  list: {
    display: "flex",
    alignItems: "center",
    margin: 0,
    padding: 0,
    listStyle: "none",
  },
  item: {
    display: "inline-flex",
    alignItems: "center",
    height: sizes.control,
    paddingInline: space.sm,
    borderRadius: radii.md,
    fontSize: fontSizes.sm,
    fontWeight: fontWeights.medium,
    textDecoration: "none",
    whiteSpace: "nowrap",
    cursor: "pointer",
    color: {
      default: colors.mutedForeground,
      ":hover": colors.foreground,
      ":is([aria-current=page])": colors.foreground,
      ":is([data-active])": colors.foreground,
      ":is([data-popup-open])": colors.foreground,
    },
  },
  chevron: {
    display: "inline-flex",
    width: sizes.iconXs,
    height: sizes.iconXs,
    transitionProperty: "rotate",
    transitionTimingFunction: motion.easing,
    transitionDuration: motion.duration,
    rotate: { default: "0deg", ":is([data-popup-open])": "180deg" },
  },
  positioner: {
    zIndex: layers.popover,
  },
  popup: {
    boxSizing: "border-box",
    padding: space.xxs,
    borderWidth: 1,
    borderStyle: "solid",
    borderColor: colors.border,
    borderRadius: radii.lg,
    backgroundColor: colors.background,
    color: colors.foreground,
  },
  content: {
    minWidth: sizes.menuMin,
  },
  // A shared nav row, its contents stacked: a label, a description under it.
  row: {
    flexDirection: "column",
    alignItems: "stretch",
    justifyContent: "center",
  },
  rowTall: {
    minHeight: sizes.control,
    fontSize: fontSizes.base,
  },
  description: {
    fontSize: fontSizes.xs,
    color: colors.mutedForeground,
  },
  panel: {
    display: { default: "block", ":is([hidden])": "none", [media.lg]: "none" },
    position: "absolute",
    top: "100%",
    insetInline: 0,
    maxHeight: `calc(100dvh - ${sizes.navbar})`,
    overflowY: "auto",
    borderBottomWidth: 1,
    borderBottomStyle: "solid",
    borderBottomColor: colors.border,
    backgroundColor: colors.background,
  },
  panelBody: {
    paddingBlock: space.md,
  },
  panelHeading: {
    margin: 0,
    paddingInline: space.sm,
    paddingBlockStart: space.sm,
    fontSize: fontSizes.xs,
    fontWeight: fontWeights.medium,
    color: colors.mutedForeground,
  },
  section: {
    minWidth: sizes.menuMin,
  },
  rowIcon: {
    flexShrink: 0,
    width: sizes.iconMd,
    height: sizes.iconMd,
    marginBlockStart: space.xxs,
    color: colors.mutedForeground,
  },
});

interface NavbarState {
  /** In the bar, or in the phone's panel. */
  place: "bar" | "panel";
  label: string;
  /** Closes the panel, once a link in it is followed. */
  close: () => void;
}

const NavbarContext = createContext<NavbarState>({
  place: "bar",
  label: "Main",
  close: () => {},
});

export interface NavbarProps {
  /** The navigation's name in a screen reader's landmarks: "Main" by default. */
  label?: string;
  /** The phone's menu button's name: "Menu" by default. */
  menuLabel?: string;
  /** `Navbar.Brand`, `Navbar.Links` and `Navbar.Actions`. */
  children: ReactNode;
}

/** The bar across the top of a site's pages, sticky as they scroll. */
const Navbar: FC<NavbarProps> = ({ label = "Main", menuLabel = "Menu", children }) => {
  const [open, setOpen] = useState(false);
  const close = () => setOpen(false);
  const MenuIcon = open ? HiXMark : HiBars3;
  const trigger = useRef<HTMLButtonElement>(null);
  const panel = useRef<HTMLDivElement>(null);

  // Escape closes it, as does going back or forward, which no link here sees.
  useEffect(() => {
    if (!open) {
      return;
    }
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key !== "Escape") {
        return;
      }
      const inside = panel.current?.contains(document.activeElement) ?? false;
      setOpen(false);
      if (inside) {
        trigger.current?.focus();
      }
    };
    const onPopState = () => setOpen(false);
    document.addEventListener("keydown", onKeyDown);
    window.addEventListener("popstate", onPopState);
    return () => {
      document.removeEventListener("keydown", onKeyDown);
      window.removeEventListener("popstate", onPopState);
    };
  }, [open]);

  return (
    <Collapsible.Root
      open={open}
      onOpenChange={setOpen}
      render={<header />}
      {...stylex.props(styles.header)}
    >
      <Container size="2xl">
        <div {...stylex.props(styles.bar)}>
          <Group gap="md" wrap={false}>
            <NavbarContext.Provider value={{ place: "bar", label, close }}>
              {children}
            </NavbarContext.Provider>
            <div {...stylex.props(styles.narrow)}>
              <Collapsible.Trigger
                ref={trigger}
                render={
                  <Button variant="ghost" size="sm" icon={<MenuIcon />} aria-label={menuLabel} />
                }
              />
            </div>
          </Group>
        </div>
      </Container>
      {/* Kept mounted, so a dialog an action in it opened stays open once it closes. */}
      <Collapsible.Panel keepMounted ref={panel} {...stylex.props(styles.panel)}>
        <Container size="2xl">
          <div {...stylex.props(styles.panelBody)}>
            <Stack gap="md">
              <NavbarContext.Provider value={{ place: "panel", label, close }}>
                {children}
              </NavbarContext.Provider>
            </Stack>
          </div>
        </Container>
      </Collapsible.Panel>
    </Collapsible.Root>
  );
};

export interface NavbarBrandProps {
  href: string;
  /** Its name, when the brand is only a picture: "Determinate Systems, home". */
  label?: string;
  /** Our `Logo` by default, only its `Brandmark` on a phone; or a `Brandmark` and the site's name. */
  children?: ReactNode;
}

/** The site's logo, at the start: the way home. */
const Brand: FC<NavbarBrandProps> = ({ href, label, children }) => {
  const { place } = useContext(NavbarContext);
  if (place === "panel") {
    return null;
  }

  return (
    <Anchor
      href={href}
      aria-label={label}
      {...stylex.props(focusRing.offset, styles.brand, gaps.sm, stylex.defaultMarker())}
    >
      {children ?? (
        <>
          <span {...stylex.props(styles.phone)}>
            <Brandmark label="Determinate Systems" size="lg" hover />
          </span>
          <span {...stylex.props(styles.notPhone)}>
            <Logo size="lg" hover />
          </span>
        </>
      )}
    </Anchor>
  );
};

export interface NavbarLinksProps {
  /** `Navbar.Link` and `Navbar.Menu`. */
  children: ReactNode;
}

/** The site's places to go: links, and menus of more. */
const Links: FC<NavbarLinksProps> = ({ children }) => {
  const { place, label } = useContext(NavbarContext);

  if (place === "panel") {
    return (
      <nav aria-label={label}>
        <Stack as="ul" gap="xxs">
          {children}
        </Stack>
      </nav>
    );
  }

  return (
    <NavigationMenu.Root
      aria-label={label}
      delay={150}
      closeDelay={250}
      {...stylex.props(styles.wide)}
    >
      <NavigationMenu.List {...stylex.props(styles.list, gaps.xxs)}>{children}</NavigationMenu.List>
      <NavigationMenu.Portal>
        <NavigationMenu.Positioner
          side="bottom"
          align="start"
          sideOffset={6}
          collisionPadding={8}
          {...stylex.props(styles.positioner)}
        >
          <NavigationMenu.Popup {...stylex.props(styles.popup)}>
            <NavigationMenu.Viewport />
          </NavigationMenu.Popup>
        </NavigationMenu.Positioner>
      </NavigationMenu.Portal>
    </NavigationMenu.Root>
  );
};

export interface NavbarLinkProps {
  href: string;
  /** The page you're on, or one in its section. */
  active?: boolean;
  children: ReactNode;
}

/** A link in the bar. */
const Link: FC<NavbarLinkProps> = ({ href, active, children }) => {
  const { place, close } = useContext(NavbarContext);

  if (place === "panel") {
    return (
      <li>
        <Anchor
          href={href}
          aria-current={active ? "page" : undefined}
          onClick={close}
          {...stylex.props(
            transition.colors,
            focusRing.inset,
            navRow.base,
            styles.row,
            styles.rowTall,
          )}
        >
          <span {...stylex.props(active ? currentLink.text : null)}>{children}</span>
        </Anchor>
      </li>
    );
  }

  return (
    <NavigationMenu.Item>
      <NavigationMenu.Link
        render={<Anchor href={href} />}
        active={active}
        {...stylex.props(
          transition.colors,
          focusRing.offset,
          styles.item,
          active ? currentLink.text : null,
        )}
      >
        {children}
      </NavigationMenu.Link>
    </NavigationMenu.Item>
  );
};

export interface NavbarMenuProps {
  /** What it's a menu of: "Products". */
  label: string;
  /** For the section you're in, as the current page's link is marked. */
  active?: boolean;
  /** Lays out `Navbar.MenuSection`s side by side: a megamenu. */
  columns?: number;
  /** `Navbar.MenuLink`, or with `columns`, `Navbar.MenuSection`. */
  children: ReactNode;
}

/** A menu of more links in the bar. */
const Menu: FC<NavbarMenuProps> = ({ label, active, columns, children }) => {
  const { place } = useContext(NavbarContext);

  if (place === "panel") {
    return (
      <li>
        {columns ? (
          <Stack gap="sm">{children}</Stack>
        ) : (
          <>
            <p {...stylex.props(styles.panelHeading)}>{label}</p>
            <Stack as="ul" gap="xxs">
              {children}
            </Stack>
          </>
        )}
      </li>
    );
  }

  return (
    <NavigationMenu.Item>
      <NavigationMenu.Trigger
        data-active={active ? "" : undefined}
        {...stylex.props(
          control.reset,
          transition.colors,
          focusRing.offset,
          styles.item,
          gaps.xxs,
          active ? currentLink.text : null,
        )}
      >
        {label}
        <NavigationMenu.Icon {...stylex.props(styles.chevron)}>
          <HiChevronDown aria-hidden="true" />
        </NavigationMenu.Icon>
      </NavigationMenu.Trigger>
      <NavigationMenu.Content {...stylex.props(styles.content)}>
        {columns ? (
          <Grid columns={columns} gap="sm">
            {children}
          </Grid>
        ) : (
          <Stack as="ul" gap="none">
            {children}
          </Stack>
        )}
      </NavigationMenu.Content>
    </NavigationMenu.Item>
  );
};

export interface NavbarMenuLinkProps {
  href: string;
  /** The page you're on. */
  active?: boolean;
  /** A line under it, saying more. */
  description?: ReactNode;
  /** Before it, as in a megamenu. */
  icon?: IconType;
  children: ReactNode;
}

export interface NavbarMenuSectionProps {
  title: string;
  /** `Navbar.MenuLink`. */
  children: ReactNode;
}

/** A titled column of links in a megamenu. */
const MenuSection: FC<NavbarMenuSectionProps> = ({ title, children }) => {
  const { place } = useContext(NavbarContext);
  const id = useId();

  return (
    <div {...stylex.props(place === "bar" ? styles.section : null)}>
      <Stack gap="xxs">
        <p id={id} {...stylex.props(styles.panelHeading)}>
          {title}
        </p>
        <Stack as="ul" gap={place === "panel" ? "xxs" : "none"} aria-labelledby={id}>
          {children}
        </Stack>
      </Stack>
    </div>
  );
};

/** A link in a `Navbar.Menu`. */
const MenuLink: FC<NavbarMenuLinkProps> = ({ href, active, description, icon: Icon, children }) => {
  const { place, close } = useContext(NavbarContext);
  const text = (
    <>
      <span {...stylex.props(active ? currentLink.text : null)}>{children}</span>
      {description === undefined ? null : (
        <span {...stylex.props(styles.description)}>{description}</span>
      )}
    </>
  );
  const content = Icon ? (
    <Group gap="sm" align="start" wrap={false}>
      <Icon aria-hidden="true" {...stylex.props(styles.rowIcon)} />
      <Stack gap="none">{text}</Stack>
    </Group>
  ) : (
    text
  );

  if (place === "panel") {
    return (
      <li>
        <Anchor
          href={href}
          aria-current={active ? "page" : undefined}
          onClick={close}
          {...stylex.props(
            transition.colors,
            focusRing.inset,
            navRow.base,
            styles.row,
            styles.rowTall,
          )}
        >
          {content}
        </Anchor>
      </li>
    );
  }

  return (
    <li>
      <NavigationMenu.Link
        render={<Anchor href={href} />}
        active={active}
        closeOnClick
        {...stylex.props(transition.colors, focusRing.inset, navRow.base, styles.row)}
      >
        {content}
      </NavigationMenu.Link>
    </li>
  );
};

export interface NavbarActionsProps {
  /** Moves into the phone's menu, below `lg`, which closes when one is pressed. */
  collapse?: boolean;
  /** Buttons, `ColorSchemeToggle`, a `DropdownMenu`. */
  children: ReactNode;
}

/** Things to do, at the end of the bar. */
const Actions: FC<NavbarActionsProps> = ({ collapse = false, children }) => {
  const { place, close } = useContext(NavbarContext);

  if (place === "panel") {
    // A link followed, or a button pressed, closes the panel: a call to
    // action that opens a dialog shouldn't leave it open behind.
    return collapse ? (
      <div
        onClick={(event) => {
          if (event.target instanceof Element && event.target.closest("a[href], button")) {
            close();
          }
        }}
      >
        <Group gap="sm">{children}</Group>
      </div>
    ) : null;
  }

  return collapse ? (
    <div {...stylex.props(styles.wide)}>
      <Group gap="sm" wrap={false}>
        {children}
      </Group>
    </div>
  ) : (
    <Group gap="sm" wrap={false}>
      {children}
    </Group>
  );
};

export default Object.assign(Navbar, {
  Brand,
  Links,
  Link,
  Menu,
  MenuSection,
  MenuLink,
  Actions,
});
