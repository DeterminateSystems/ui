import { Collapsible } from "@base-ui/react/collapsible";
import { NavigationMenu } from "@base-ui/react/navigation-menu";
import { useRender } from "@base-ui/react/use-render";
import * as stylex from "@stylexjs/stylex";
import {
  createContext,
  useContext,
  useState,
  type FC,
  type ReactElement,
  type ReactNode,
} from "react";
import { HiBars3, HiChevronDown, HiXMark } from "react-icons/hi2";

import Container from "../Container";
import usePortalContainer from "../hooks/usePortalContainer";
import Group from "../Group";
import Stack from "../Stack";
import { gaps } from "../theme/layout";
import { control, focusRing, transition } from "../theme/styles";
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

/*
  A site's bar across the top: its brand, its links (with menus of more
  links) and its actions, like a call to action, the color scheme and an
  account menu. On Base UI: the links on its NavigationMenu, which keeps
  them links and opens a menu on hover or from the keyboard; the phone's
  menu on its Collapsible.

  Below `lg`, the links and the actions marked `collapse` move into a panel
  under the bar, which a menu button opens. The parts render twice, in the
  bar and in the panel, and each knows which it's in: the one not shown is
  `display: none`, so a screen reader meets one copy.
*/

const styles = stylex.create({
  header: {
    position: "sticky",
    top: 0,
    zIndex: layers.sticky,
    borderBottomWidth: 1,
    borderBottomStyle: "solid",
    borderBottomColor: colors.border,
    // Translucent, so the page shows through as it scrolls under.
    backgroundColor: `color-mix(in srgb, ${colors.background} 90%, transparent)`,
    backdropFilter: "blur(8px)",
  },
  bar: {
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

  // Shown from `lg` up; below, the panel has them.
  wide: {
    display: {
      default: "none",
      [media.lg]: "flex",
    },
  },
  // Shown below `lg`.
  narrow: {
    display: {
      default: "inline-flex",
      [media.lg]: "none",
    },
  },

  list: {
    display: "flex",
    alignItems: "center",
    margin: 0,
    padding: 0,
    listStyle: "none",
  },

  // A link or a menu's trigger, in the bar: quiet until it's hovered, or
  // it's the page you're on, as on security.determinate.systems.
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
    backgroundColor: {
      default: "transparent",
      ":hover": colors.accent,
      ":is([aria-current=page])": colors.accent,
      ":is([data-active])": colors.accent,
    },
  },
  chevron: {
    display: "inline-flex",
    width: sizes.iconXs,
    height: sizes.iconXs,
    // The theme's timing, which stops for reduced motion.
    transitionProperty: "rotate",
    transitionTimingFunction: motion.easing,
    transitionDuration: motion.duration,
    rotate: {
      default: "0deg",
      ":is([data-popup-open])": "180deg",
    },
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
    backgroundColor: colors.card,
    color: colors.foreground,
  },
  content: {
    minWidth: sizes.menuMin,
  },
  // A link in a menu, or in the panel: a full-width row.
  row: {
    display: "flex",
    flexDirection: "column",
    justifyContent: "center",
    minHeight: sizes.controlSm,
    paddingBlock: space.xs,
    paddingInline: space.sm,
    boxSizing: "border-box",
    borderRadius: radii.md,
    fontSize: fontSizes.sm,
    textDecoration: "none",
    color: {
      default: colors.mutedForeground,
      ":hover": colors.foreground,
      ":is([aria-current=page])": colors.foreground,
    },
    backgroundColor: {
      default: "transparent",
      ":hover": colors.accent,
      ":is([aria-current=page])": colors.accent,
    },
  },
  rowWide: {
    // The panel's rows are the phone's: tall enough for a thumb.
    minHeight: sizes.control,
    fontSize: fontSizes.base,
  },
  description: {
    fontSize: fontSizes.xs,
    color: colors.mutedForeground,
  },

  iconButton: {
    alignItems: "center",
    justifyContent: "center",
    flexShrink: 0,
    width: sizes.control,
    height: sizes.control,
    borderRadius: radii.md,
    cursor: "pointer",
    color: colors.foreground,
    backgroundColor: {
      default: "transparent",
      ":hover": colors.accent,
    },
  },
  icon: {
    width: sizes.iconLg,
    height: sizes.iconLg,
  },

  // Over the page, below the bar, rather than in its flow: opening it
  // doesn't push the page down. As tall as the screen allows, then it
  // scrolls. Solid, so the page doesn't show through its links.
  panel: {
    display: {
      default: "block",
      [media.lg]: "none",
    },
    position: "absolute",
    top: "100%",
    insetInline: 0,
    maxHeight: `calc(100dvh - ${sizes.navbar})`,
    overflowY: "auto",
    borderBlockWidth: 1,
    borderBlockStyle: "solid",
    borderBlockColor: colors.border,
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
  panelActions: {
    paddingBlockStart: space.md,
    borderTopWidth: 1,
    borderTopStyle: "solid",
    borderTopColor: colors.border,
  },
});

/** Where a part is rendering: in the bar, or in the phone's panel. */
interface NavbarState {
  place: "bar" | "panel";
  label: string;
  /** Closes the panel: a link in it has taken you somewhere. */
  close: () => void;
}

const NavbarContext = createContext<NavbarState>({
  place: "bar",
  label: "Main",
  close: () => {},
});

export interface NavbarProps {
  /**
   * What the navigation is, for a screen reader's list of landmarks:
   * "Main" by default.
   */
  label?: string;
  /** What the phone's menu button says to a screen reader: "Menu". */
  menuLabel?: string;
  /** `Navbar.Brand`, `Navbar.Links` and `Navbar.Actions`. */
  children: ReactNode;
}

/** The bar across the top of a site's pages, sticky as they scroll. */
const Navbar = ({
  label = "Main",
  menuLabel = "Menu",
  children,
}: NavbarProps) => {
  const [open, setOpen] = useState(false);
  const close = () => setOpen(false);
  const MenuIcon = open ? HiXMark : HiBars3;

  return (
    <Collapsible.Root open={open} onOpenChange={setOpen}>
      <header {...stylex.props(styles.header)}>
        <Container size="xl">
          <Group gap="md" wrap={false} xstyle={styles.bar}>
            <NavbarContext.Provider value={{ place: "bar", label, close }}>
              {children}
            </NavbarContext.Provider>
            <Collapsible.Trigger
              aria-label={menuLabel}
              {...stylex.props(
                control.reset,
                transition.colors,
                focusRing.offset,
                styles.narrow,
                styles.iconButton,
              )}
            >
              <MenuIcon aria-hidden="true" {...stylex.props(styles.icon)} />
            </Collapsible.Trigger>
          </Group>
        </Container>
        <Collapsible.Panel {...stylex.props(styles.panel)}>
          <Container size="xl" xstyle={styles.panelBody}>
            <Stack gap="md">
              <NavbarContext.Provider value={{ place: "panel", label, close }}>
                {children}
              </NavbarContext.Provider>
            </Stack>
          </Container>
        </Collapsible.Panel>
      </header>
    </Collapsible.Root>
  );
};

/** A link's props: its address, and a router's link to be it. */
interface LinkProps {
  href: string;
  /**
   * The router's own link, for an app that routes in the browser:
   * `render={<Link to="/flakes" />}` with React Router. It's given the
   * link's props, and stays a link.
   */
  render?: ReactElement;
}

/** An `<a>`, or the router's link in its place. */
const Anchor = ({
  render,
  props,
}: {
  render?: ReactElement;
  props: Record<string, unknown>;
}) => useRender({ render: render ?? <a />, props });

export interface NavbarBrandProps extends LinkProps {
  /**
   * What the link is, when the brand is only a picture: "FlakeHub, home".
   * Leave it out when the brand's own text says it.
   */
  label?: string;
  /** The logo, and the site's name. */
  children: ReactNode;
}

/** The site's logo and name, at the start: the way home. */
const Brand: FC<NavbarBrandProps> = ({ href, render, label, children }) => {
  const { place } = useContext(NavbarContext);
  if (place === "panel") return null;

  return (
    <Anchor
      render={render}
      props={{
        href,
        "aria-label": label,
        children,
        // The marker: a `Brandmark` with `hover` brightens as the whole
        // link is hovered, not only the mark.
        ...stylex.props(
          focusRing.offset,
          styles.brand,
          gaps.sm,
          stylex.defaultMarker(),
        ),
      }}
    />
  );
};

export interface NavbarLinksProps {
  /** `Navbar.Link` and `Navbar.Menu`. */
  children: ReactNode;
}

/** The site's places to go: links, and menus of more. */
const Links: FC<NavbarLinksProps> = ({ children }) => {
  const { place, label } = useContext(NavbarContext);
  const portalContainer = usePortalContainer();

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
      // On hover, a menu opens when the pointer rests on its trigger, not as
      // it passes over the bar, and closes only once it has left, so a
      // diagonal path down into the menu keeps it. A click or the keyboard
      // opens it at once.
      delay={150}
      closeDelay={250}
      {...stylex.props(styles.wide)}
    >
      <NavigationMenu.List {...stylex.props(styles.list, gaps.xxs)}>
        {children}
      </NavigationMenu.List>
      <NavigationMenu.Portal container={portalContainer}>
        <NavigationMenu.Positioner
          side="bottom"
          align="end"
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

export interface NavbarLinkProps extends LinkProps {
  /** The page you're on, or a page in the section you're in. */
  active?: boolean;
  children: ReactNode;
}

/** A link in the bar. */
const Link: FC<NavbarLinkProps> = ({ href, render, active, children }) => {
  const { place, close } = useContext(NavbarContext);

  if (place === "panel") {
    return (
      <li>
        <Anchor
          render={render}
          props={{
            href,
            "aria-current": active ? "page" : undefined,
            onClick: close,
            children,
            ...stylex.props(
              transition.colors,
              focusRing.inset,
              styles.row,
              styles.rowWide,
            ),
          }}
        />
      </li>
    );
  }

  return (
    <NavigationMenu.Item>
      <NavigationMenu.Link
        href={href}
        render={render}
        active={active}
        {...stylex.props(transition.colors, focusRing.offset, styles.item)}
      >
        {children}
      </NavigationMenu.Link>
    </NavigationMenu.Item>
  );
};

export interface NavbarMenuProps {
  /** What it's a menu of: "Distributions". */
  label: string;
  /** The section's page is one you're in. */
  active?: boolean;
  /** `Navbar.MenuLink`. */
  children: ReactNode;
}

/**
 * A menu of more links, dropping from the bar on hover, a click or the
 * keyboard. In the phone's panel, its links are listed under its label.
 */
const Menu: FC<NavbarMenuProps> = ({ label, active, children }) => {
  const { place } = useContext(NavbarContext);

  if (place === "panel") {
    return (
      <li>
        <p {...stylex.props(styles.panelHeading)}>{label}</p>
        <Stack as="ul" gap="xxs">
          {children}
        </Stack>
      </li>
    );
  }

  return (
    <NavigationMenu.Item>
      <NavigationMenu.Trigger
        // Marked, not `aria-current`: it's a button, not the page's link.
        data-active={active ? "" : undefined}
        {...stylex.props(
          control.reset,
          transition.colors,
          focusRing.offset,
          styles.item,
          gaps.xxs,
        )}
      >
        {label}
        <NavigationMenu.Icon {...stylex.props(styles.chevron)}>
          <HiChevronDown aria-hidden="true" />
        </NavigationMenu.Icon>
      </NavigationMenu.Trigger>
      <NavigationMenu.Content {...stylex.props(styles.content)}>
        <Stack as="ul" gap="none">
          {children}
        </Stack>
      </NavigationMenu.Content>
    </NavigationMenu.Item>
  );
};

export interface NavbarMenuLinkProps extends LinkProps {
  /** The page you're on. */
  active?: boolean;
  /** A line under it, saying more. */
  description?: ReactNode;
  children: ReactNode;
}

/** A link in a `Navbar.Menu`. */
const MenuLink: FC<NavbarMenuLinkProps> = ({
  href,
  render,
  active,
  description,
  children,
}) => {
  const { place, close } = useContext(NavbarContext);
  const content = (
    <>
      <span>{children}</span>
      {description !== undefined && (
        <span {...stylex.props(styles.description)}>{description}</span>
      )}
    </>
  );

  if (place === "panel") {
    return (
      <li>
        <Anchor
          render={render}
          props={{
            href,
            "aria-current": active ? "page" : undefined,
            onClick: close,
            children: content,
            ...stylex.props(
              transition.colors,
              focusRing.inset,
              styles.row,
              styles.rowWide,
            ),
          }}
        />
      </li>
    );
  }

  return (
    <li>
      <NavigationMenu.Link
        href={href}
        render={render}
        active={active}
        closeOnClick
        {...stylex.props(transition.colors, focusRing.inset, styles.row)}
      >
        {content}
      </NavigationMenu.Link>
    </li>
  );
};

export interface NavbarActionsProps {
  /**
   * Into the phone's panel, below `lg`, with the links: for buttons that
   * would crowd the bar. Leave it off for what a phone should keep in
   * view, like the color scheme or an account menu.
   */
  collapse?: boolean;
  /** Buttons, `ColorSchemeToggle`, a `Menu`. */
  children: ReactNode;
}

/** Things to do, at the end of the bar: buttons, toggles, an account menu. */
const Actions: FC<NavbarActionsProps> = ({ collapse = false, children }) => {
  const { place } = useContext(NavbarContext);

  if (place === "panel") {
    return collapse ? (
      <Group gap="sm" xstyle={styles.panelActions}>
        {children}
      </Group>
    ) : null;
  }

  return (
    <Group gap="sm" wrap={false} xstyle={collapse && styles.wide}>
      {children}
    </Group>
  );
};

Navbar.Brand = Brand;
Navbar.Links = Links;
Navbar.Link = Link;
Navbar.Menu = Menu;
Navbar.MenuLink = MenuLink;
Navbar.Actions = Actions;

export default Navbar;
