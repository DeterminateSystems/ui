import { Menu as BaseMenu } from "@base-ui/react/menu";
import * as stylex from "@stylexjs/stylex";
import type { FC, ReactElement, ReactNode } from "react";

import usePortalContainer from "../hooks/usePortalContainer";
import { gaps } from "../theme/layout";
import { control, focusRing, transition } from "../theme/styles";
import {
  colors,
  fontSizes,
  fontWeights,
  layers,
  radii,
  sizes,
  space,
} from "../theme/tokens.stylex";

/*
  A dropdown of actions and links, like an account menu: on Base UI's Menu,
  which gives it the keyboard (arrows between items, a letter to jump,
  Escape to close) and the ARIA. For a site's own navigation, use `Navbar`,
  which keeps its links links.
*/

const styles = stylex.create({
  trigger: {
    display: "inline-flex",
    alignItems: "center",
    borderRadius: radii.full,
    cursor: "pointer",
  },
  positioner: {
    zIndex: layers.popover,
  },
  // The card's surface, as a popover: a border, no shadow.
  popup: {
    boxSizing: "border-box",
    minWidth: sizes.menuMin,
    padding: space.xxs,
    borderWidth: 1,
    borderStyle: "solid",
    borderColor: colors.border,
    borderRadius: radii.lg,
    backgroundColor: colors.card,
    color: colors.foreground,
    outlineStyle: "none",
  },
  item: {
    display: "flex",
    alignItems: "center",
    width: "100%",
    minHeight: sizes.controlSm,
    paddingInline: space.sm,
    boxSizing: "border-box",
    borderRadius: radii.md,
    fontSize: fontSizes.sm,
    color: colors.mutedForeground,
    textDecoration: "none",
    textAlign: "start",
    cursor: "pointer",
    outlineStyle: "none",
    userSelect: "none",
    // Highlighted by pointer or by arrow key alike: Base UI marks it.
    backgroundColor: {
      default: "transparent",
      ":is([data-highlighted])": colors.accent,
    },
  },
  highlighted: {
    color: {
      default: colors.mutedForeground,
      ":is([data-highlighted])": colors.foreground,
    },
  },
  disabled: {
    opacity: {
      default: 1,
      ":is([data-disabled])": 0.5,
    },
    cursor: {
      default: "pointer",
      ":is([data-disabled])": "default",
    },
  },
  icon: {
    display: "inline-flex",
    flexShrink: 0,
    width: sizes.iconSm,
    height: sizes.iconSm,
  },
  label: {
    flexGrow: 1,
    minWidth: 0,
  },
  trailing: {
    display: "inline-flex",
    alignItems: "center",
    marginInlineStart: "auto",
  },
  separator: {
    height: 1,
    marginBlock: space.xxs,
    marginInline: `calc(-1 * ${space.xxs})`,
    borderWidth: 0,
    backgroundColor: colors.border,
  },
  groupLabel: {
    paddingBlock: space.xs,
    paddingInline: space.sm,
    fontSize: fontSizes.xs,
    fontWeight: fontWeights.medium,
    color: colors.mutedForeground,
  },
});

export interface DropdownMenuProps {
  /** Open on first render, without a click. */
  defaultOpen?: boolean;
  /** Controlled: whether it's open, with `onOpenChange`. */
  open?: boolean;
  onOpenChange?: (open: boolean) => void;
  /** `DropdownMenu.Trigger`, then `DropdownMenu.Content`. */
  children: ReactNode;
}

/** A dropdown of actions and links, opened from a trigger. */
const DropdownMenu = ({
  defaultOpen,
  open,
  onOpenChange,
  children,
}: DropdownMenuProps) => (
  <BaseMenu.Root
    defaultOpen={defaultOpen}
    open={open}
    onOpenChange={onOpenChange && ((next) => onOpenChange(next))}
    // A page behind an open menu still scrolls, as on GitHub and Linear.
    modal={false}
  >
    {children}
  </BaseMenu.Root>
);

export interface DropdownMenuTriggerProps {
  /**
   * What the menu is, for a screen reader, when the trigger shows only a
   * picture: "Account", say, for an avatar. Make the picture decoration
   * then (`<Avatar alt="" />`), so the label is the button's whole name.
   */
  label?: string;
  /**
   * Another element to be the trigger, like a `<Button />`: Base UI gives
   * it the menu's props and keeps its look.
   */
  render?: ReactElement;
  children?: ReactNode;
}

/** What opens the menu: plain, around an avatar, say, or a `render`ed button. */
const Trigger: FC<DropdownMenuTriggerProps> = ({ label, render, children }) => (
  <BaseMenu.Trigger
    aria-label={label}
    render={render}
    {...(render === undefined &&
      stylex.props(
        control.reset,
        transition.colors,
        focusRing.offset,
        styles.trigger,
      ))}
  >
    {children}
  </BaseMenu.Trigger>
);

export interface DropdownMenuContentProps {
  /** Which edge of the trigger it lines up with: `end` (the default), `start` or `center`. */
  align?: "start" | "center" | "end";
  /** `DropdownMenu.Item`, `DropdownMenu.LinkItem`, `DropdownMenu.Separator` and `DropdownMenu.Group`. */
  children: ReactNode;
}

/** The menu itself, below its trigger. */
const Content: FC<DropdownMenuContentProps> = ({ align = "end", children }) => {
  const container = usePortalContainer();

  return (
    <BaseMenu.Portal container={container}>
      <BaseMenu.Positioner
        side="bottom"
        align={align}
        sideOffset={6}
        collisionPadding={8}
        {...stylex.props(styles.positioner)}
      >
        <BaseMenu.Popup {...stylex.props(styles.popup)}>
          {children}
        </BaseMenu.Popup>
      </BaseMenu.Positioner>
    </BaseMenu.Portal>
  );
};

interface ItemContentProps {
  /** Before the label: decoration, so hidden from a screen reader. */
  icon?: ReactNode;
  /**
   * After the label, at the end: a `Badge`, a count, a dot. Say what it
   * means in the label too, if it means something.
   */
  trailing?: ReactNode;
  children: ReactNode;
}

const ItemContent = ({ icon, trailing, children }: ItemContentProps) => (
  <>
    {icon !== undefined && (
      <span aria-hidden="true" {...stylex.props(styles.icon)}>
        {icon}
      </span>
    )}
    <span {...stylex.props(styles.label)}>{children}</span>
    {trailing !== undefined && (
      <span {...stylex.props(styles.trailing)}>{trailing}</span>
    )}
  </>
);

const itemStyles = () =>
  stylex.props(
    transition.colors,
    styles.item,
    gaps.sm,
    styles.highlighted,
    styles.disabled,
  );

export interface DropdownMenuItemProps extends ItemContentProps {
  /** What it does. The menu closes after. */
  onClick?: () => void;
  disabled?: boolean;
}

/** An action: a button in the menu. */
const Item: FC<DropdownMenuItemProps> = ({ onClick, disabled, ...content }) => (
  <BaseMenu.Item onClick={onClick} disabled={disabled} {...itemStyles()}>
    <ItemContent {...content} />
  </BaseMenu.Item>
);

export interface DropdownMenuLinkItemProps extends ItemContentProps {
  href: string;
  /**
   * The router's own link, for an app that routes in the browser:
   * `render={<Link to="/settings" />}` with React Router. It's given the
   * item's props, and stays a link.
   */
  render?: ReactElement;
}

/** A link: an `<a>` in the menu, as a link should be. */
const LinkItem: FC<DropdownMenuLinkItemProps> = ({
  href,
  render,
  ...content
}) => (
  <BaseMenu.LinkItem href={href} render={render} closeOnClick {...itemStyles()}>
    <ItemContent {...content} />
  </BaseMenu.LinkItem>
);

/** A rule between groups of items. */
const Separator: FC = () => (
  <BaseMenu.Separator {...stylex.props(styles.separator)} />
);

export interface DropdownMenuGroupProps {
  /** Its heading, as a screen reader hears it too. */
  label?: string;
  children: ReactNode;
}

/** Items that belong together, under a heading. */
const Group: FC<DropdownMenuGroupProps> = ({ label, children }) => (
  <BaseMenu.Group>
    {label !== undefined && (
      <BaseMenu.GroupLabel {...stylex.props(styles.groupLabel)}>
        {label}
      </BaseMenu.GroupLabel>
    )}
    {children}
  </BaseMenu.Group>
);

DropdownMenu.Trigger = Trigger;
DropdownMenu.Content = Content;
DropdownMenu.Item = Item;
DropdownMenu.LinkItem = LinkItem;
DropdownMenu.Separator = Separator;
DropdownMenu.Group = Group;

export default DropdownMenu;
