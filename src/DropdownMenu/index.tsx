"use client";

import { Menu as BaseMenu } from "@base-ui/react/menu";
import * as stylex from "@stylexjs/stylex";
import type { FC, ReactElement, ReactNode } from "react";

import { Anchor } from "../Link";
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
  popup: {
    boxSizing: "border-box",
    minWidth: sizes.menuMin,
    padding: space.xxs,
    borderWidth: 1,
    borderStyle: "solid",
    borderColor: colors.border,
    borderRadius: radii.lg,
    maxHeight: "var(--available-height)",
    overflowY: "auto",
    backgroundColor: colors.background,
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
    textDecoration: "none",
    textAlign: "start",
    // Hovering an item focuses it, which isn't a reason for the ring.
    outlineStyle: {
      default: "none",
      ":focus-visible:not(:hover)": "solid",
    },
    cursor: {
      default: "pointer",
      ":is([data-disabled])": "default",
    },
    userSelect: "none",
    opacity: {
      default: 1,
      ":is([data-disabled])": 0.5,
    },
    color: {
      default: colors.mutedForeground,
      ":is([data-highlighted])": colors.foreground,
    },
    borderWidth: 1,
    borderStyle: "solid",
    borderColor: {
      default: "transparent",
      ":is([data-highlighted])": colors.border,
    },
    backgroundColor: {
      default: "transparent",
      ":is([data-highlighted])": colors.accent,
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
    marginInline: space["-xxs"],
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
  defaultOpen?: boolean;
  /** Controlled: whether it's open, with `onOpenChange`. */
  open?: boolean;
  onOpenChange?: (open: boolean) => void;
  /** `DropdownMenu.Trigger`, then `DropdownMenu.Content`. */
  children: ReactNode;
}

/** A dropdown of actions and links, like an account menu. */
const DropdownMenu: FC<DropdownMenuProps> = ({ defaultOpen, open, onOpenChange, children }) => (
  <BaseMenu.Root
    defaultOpen={defaultOpen}
    open={open}
    onOpenChange={onOpenChange ? (next) => onOpenChange(next) : undefined}
    modal={false}
  >
    {children}
  </BaseMenu.Root>
);

export interface DropdownMenuTriggerProps {
  /** Its name for screen readers, when it shows only a picture: "Account". */
  label?: string;
  /** Another element to be the trigger, such as a `<Button />`. */
  render?: ReactElement;
  children?: ReactNode;
}

/** What opens the menu. */
const Trigger: FC<DropdownMenuTriggerProps> = ({ label, render, children }) => (
  <BaseMenu.Trigger
    aria-label={label}
    render={render}
    {...(render === undefined
      ? stylex.props(control.reset, transition.colors, focusRing.offset, styles.trigger)
      : {})}
  >
    {children}
  </BaseMenu.Trigger>
);

export interface DropdownMenuContentProps {
  /** The trigger's edge it lines up with: `end` (the default), `start` or `center`. */
  align?: "start" | "center" | "end";
  children: ReactNode;
}

/** The menu itself, below its trigger. */
const Content: FC<DropdownMenuContentProps> = ({ align = "end", children }) => (
  <BaseMenu.Portal>
    <BaseMenu.Positioner
      side="bottom"
      align={align}
      sideOffset={6}
      collisionPadding={8}
      {...stylex.props(styles.positioner)}
    >
      <BaseMenu.Popup {...stylex.props(styles.popup)}>{children}</BaseMenu.Popup>
    </BaseMenu.Positioner>
  </BaseMenu.Portal>
);

interface ItemContentProps {
  /** Before the label: decoration, hidden from screen readers. */
  icon?: ReactNode;
  /** At the end: a `Badge` or a count. */
  trailing?: ReactNode;
  children: ReactNode;
}

const ItemContent: FC<ItemContentProps> = ({ icon, trailing, children }) => (
  <>
    {icon === undefined || icon === null ? null : (
      <span aria-hidden="true" {...stylex.props(styles.icon)}>
        {icon}
      </span>
    )}
    <span {...stylex.props(styles.label)}>{children}</span>
    {trailing === undefined || trailing === null ? null : (
      <span {...stylex.props(styles.trailing)}>{trailing}</span>
    )}
  </>
);

const itemStyles = () =>
  stylex.props(transition.colors, focusRing.offset, focusRing.inset, styles.item, gaps.sm);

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
}

/** A link in the menu. */
const LinkItem: FC<DropdownMenuLinkItemProps> = ({ href, ...content }) => (
  <BaseMenu.LinkItem render={<Anchor href={href} />} closeOnClick {...itemStyles()}>
    <ItemContent {...content} />
  </BaseMenu.LinkItem>
);

/** A rule between groups of items. */
const Separator: FC = () => <BaseMenu.Separator {...stylex.props(styles.separator)} />;

export interface DropdownMenuGroupProps {
  /** Its heading, which screen readers hear too. */
  label?: string;
  children: ReactNode;
}

/** Items that belong together, under a heading. */
const Group: FC<DropdownMenuGroupProps> = ({ label, children }) => (
  <BaseMenu.Group>
    {label === undefined ? null : (
      <BaseMenu.GroupLabel {...stylex.props(styles.groupLabel)}>{label}</BaseMenu.GroupLabel>
    )}
    {children}
  </BaseMenu.Group>
);

export default Object.assign(DropdownMenu, {
  Trigger,
  Content,
  Item,
  LinkItem,
  Separator,
  Group,
});
