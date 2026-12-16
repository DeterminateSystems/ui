"use client";

import { Dialog } from "@base-ui/react/dialog";
import * as stylex from "@stylexjs/stylex";
import {
  createContext,
  useContext,
  useRef,
  type ComponentProps,
  type ComponentPropsWithRef,
  type FC,
  type KeyboardEvent,
  type PropsWithChildren,
  type RefObject,
} from "react";
import type { IconType } from "react-icons";
import { HiXMark } from "react-icons/hi2";

import Card from "../Card";
import Group from "../Group";
import Stack from "../Stack";
import { control, focusRing, transition } from "../theme/styles";
import {
  colors,
  fontSizes,
  fontWeights,
  layers,
  lineHeights,
  media,
  motion,
  radii,
  sizes,
  space,
} from "../theme/tokens.stylex";

const OUT = ":is([data-starting-style], [data-ending-style])";

const styles = stylex.create({
  backdrop: {
    position: "fixed",
    inset: 0,
    zIndex: layers.modal,
    backgroundColor: colors.overlay,
    backdropFilter: "blur(4px)",
    opacity: { default: 1, [OUT]: 0 },
    transitionProperty: "opacity",
    transitionDuration: motion.duration,
    transitionTimingFunction: motion.easing,
  },
  viewport: {
    position: "fixed",
    inset: 0,
    zIndex: layers.modal,
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
    padding: { default: space.md, [media.sm]: space.xl },
  },
  // In the upper part of the window, where it stays as its content grows.
  top: {
    alignItems: "flex-start",
    paddingBlockStart: { default: space.md, [media.sm]: "12vh" },
  },
  popup: {
    position: "relative",
    display: "flex",
    flexDirection: "column",
    width: "100%",
    maxHeight: "100%",
    borderRadius: radii.xl,
    backgroundColor: colors.background,
    outline: "none",
    opacity: { default: 1, [OUT]: 0 },
    transform: {
      default: "none",
      [OUT]: `translateY(${space.sm}) scale(0.98)`,
    },
    transitionProperty: "opacity, transform",
    transitionDuration: motion.duration,
    transitionTimingFunction: motion.easing,
  },
  close: {
    position: "absolute",
    top: { default: space.md, [media.sm]: space.lg },
    insetInlineEnd: { default: space.md, [media.sm]: space.lg },
    display: "inline-flex",
    alignItems: "center",
    justifyContent: "center",
    width: sizes.controlSm,
    height: sizes.controlSm,
    borderRadius: radii.md,
    color: {
      default: colors.mutedForeground,
      ":hover": colors.foreground,
    },
    backgroundColor: {
      default: "transparent",
      ":hover": colors.accent,
    },
  },
  closeIcon: {
    width: sizes.iconMd,
    height: sizes.iconMd,
  },
  // A card part's side padding, the end clear of the close button.
  header: {
    flexShrink: 0,
    paddingInlineStart: { default: space.lg, [media.sm]: space.xl },
    paddingInlineEnd: space["4xl"],
  },
  icon: {
    display: "flex",
    flexShrink: 0,
    alignItems: "center",
    justifyContent: "center",
    width: sizes.controlSm,
    height: sizes.controlSm,
    borderRadius: radii.md,
    backgroundColor: "color-mix(in srgb, currentColor 12%, transparent)",
  },
  iconGlyph: {
    width: sizes.iconSm,
    height: sizes.iconSm,
  },
  title: {
    margin: 0,
    fontWeight: fontWeights.semibold,
    lineHeight: lineHeights.tight,
  },
  description: {
    margin: 0,
    color: colors.mutedForeground,
    fontSize: fontSizes.sm,
    lineHeight: lineHeights.normal,
  },
  body: {
    flexGrow: 1,
    minHeight: 0,
    overflowY: "auto",
    paddingInline: { default: space.lg, [media.sm]: space.xl },
    fontSize: fontSizes.sm,
    lineHeight: lineHeights.normal,
  },
  footer: {
    flexShrink: 0,
    paddingInline: { default: space.lg, [media.sm]: space.xl },
  },
  // The form wraps the body and the footer without boxing them.
  form: { display: "contents" },
  note: {
    margin: 0,
    color: colors.mutedForeground,
    fontSize: fontSizes.xs,
    lineHeight: lineHeights.normal,
  },
});

const tones = stylex.create({
  neutral: { color: colors.mutedForeground },
  info: { color: colors.info },
  success: { color: colors.success },
  highlight: { color: colors.highlight },
  warning: { color: colors.warning },
  danger: { color: colors.danger },
});

export type ModalTone = keyof typeof tones;

const widths = stylex.create({
  sm: { maxWidth: sizes.modalSm },
  md: { maxWidth: sizes.modalMd },
  lg: { maxWidth: sizes.modalLg },
});

const titleSizes = stylex.create({
  sm: { fontSize: fontSizes.base },
  md: { fontSize: fontSizes.xl },
  lg: { fontSize: fontSizes.xl },
});

export type ModalSize = keyof typeof widths;

const SizeContext = createContext<ModalSize>("md");

export type ModalProps = PropsWithChildren<
  Pick<
    ComponentProps<typeof Dialog.Root>,
    "open" | "defaultOpen" | "onOpenChange" | "disablePointerDismissal"
  >
>;

/**
 * A dialog over the page, which holds focus until it closes. Put a
 * `Modal.Trigger` and a `Modal.Content` inside. Opened from the keyboard,
 * focus goes to the first control, so put the safe choice first.
 */
const Modal: FC<ModalProps> = (props) => <Dialog.Root {...props} />;

export type ModalTriggerProps = Pick<
  ComponentProps<typeof Dialog.Trigger>,
  "render" | "children"
>;

/** Opens the modal. Pass your button as `render`: `render={<Button>…</Button>}`. */
const Trigger: FC<ModalTriggerProps> = (props) => <Dialog.Trigger {...props} />;

export interface ModalContentProps {
  /** How wide it gets. Defaults to `md`. */
  size?: ModalSize;
  /** `center` (the default), or `top` for the upper part of the window. */
  placement?: "center" | "top";
  /** Takes focus as it opens, however it was opened: a form's first field, or `true` for the first control. */
  initialFocus?: RefObject<HTMLElement | null> | boolean;
  /** `none` for contents that run to its edges, as a search's list does. */
  padding?: "base" | "none";
  /** The close button in its corner. On by default. */
  closeButton?: boolean;
}

/** The modal itself, over a dimmed page, with a close button in its corner. */
const Content: FC<PropsWithChildren<ModalContentProps>> = ({
  size = "md",
  placement = "center",
  initialFocus,
  padding = "base",
  closeButton = true,
  children,
}) => {
  const popup = useRef<HTMLDivElement>(null);

  return (
    <Dialog.Portal>
      <Dialog.Backdrop {...stylex.props(styles.backdrop)} />
      <Dialog.Viewport
        {...stylex.props(
          styles.viewport,
          placement === "top" ? styles.top : null,
        )}
      >
        <Dialog.Popup
          ref={popup}
          initialFocus={
            initialFocus ??
            ((openType) => (openType === "keyboard" ? true : popup.current))
          }
          {...stylex.props(styles.popup, widths[size])}
        >
          <SizeContext value={size}>
            <Card padding={padding}>{children}</Card>
          </SizeContext>
          {closeButton ? (
            <Dialog.Close
              aria-label="Close"
              {...stylex.props(
                control.reset,
                transition.colors,
                focusRing.offset,
                styles.close,
              )}
            >
              <HiXMark aria-hidden="true" {...stylex.props(styles.closeIcon)} />
            </Dialog.Close>
          ) : null}
        </Dialog.Popup>
      </Dialog.Viewport>
    </Dialog.Portal>
  );
};

export interface ModalHeaderProps {
  /** An icon in a tinted tile before the title. */
  icon?: IconType;
  /** The icon's color: `danger` for a destructive action. Defaults to `neutral`. */
  tone?: ModalTone;
}

/** The title and description, clear of the close button. */
const Header: FC<PropsWithChildren<ModalHeaderProps>> = ({
  icon: Icon,
  tone = "neutral",
  children,
}) => (
  <div {...stylex.props(styles.header)}>
    {Icon ? (
      <Group gap="sm" align="start" wrap={false}>
        <span {...stylex.props(styles.icon, tones[tone])}>
          <Icon aria-hidden="true" {...stylex.props(styles.iconGlyph)} />
        </span>
        <Stack gap="sm">{children}</Stack>
      </Group>
    ) : (
      <Stack gap="sm">{children}</Stack>
    )}
  </div>
);

/** Names the modal, for screen readers too. */
const Title: FC<PropsWithChildren> = ({ children }) => (
  <Dialog.Title
    {...stylex.props(styles.title, titleSizes[useContext(SizeContext)])}
  >
    {children}
  </Dialog.Title>
);

/** A line under the title, which screen readers read with it. */
const Description: FC<PropsWithChildren> = ({ children }) => (
  <Dialog.Description {...stylex.props(styles.description)}>
    {children}
  </Dialog.Description>
);

/** What the modal holds, spaced as paragraphs. It scrolls when it's taller than the screen. */
const Body: FC<PropsWithChildren> = ({ children }) => (
  <div {...stylex.props(styles.body)}>
    <Stack gap="md">{children}</Stack>
  </div>
);

/** Small print, such as privacy terms, in the body. */
const Note: FC<PropsWithChildren> = ({ children }) => (
  <p {...stylex.props(styles.note)}>{children}</p>
);

/** The actions, at the end: the one to take last. */
const Footer: FC<PropsWithChildren> = ({ children }) => (
  <div {...stylex.props(styles.footer)}>
    <Group gap="sm" justify="end" wrap>
      {children}
    </Group>
  </div>
);

export type ModalFormProps = Omit<
  ComponentPropsWithRef<"form">,
  "className" | "style"
>;

/** A form around the body and footer, so a footer button submits it. ⌘↵ or Ctrl+↵ submits from any field. */
const Form: FC<ModalFormProps> = ({ onKeyDown, ...props }) => {
  const submitShortcut = (event: KeyboardEvent<HTMLFormElement>) => {
    onKeyDown?.(event);
    if (event.key === "Enter" && (event.metaKey || event.ctrlKey)) {
      event.preventDefault();
      event.currentTarget.requestSubmit();
    }
  };

  return (
    <form
      noValidate
      {...props}
      onKeyDown={submitShortcut}
      {...stylex.props(styles.form)}
    />
  );
};

export type ModalCloseProps = Pick<
  ComponentProps<typeof Dialog.Close>,
  "render" | "children"
>;

/** Closes the modal: a footer's Cancel, say. Pass your button as `render`. */
const Close: FC<ModalCloseProps> = (props) => <Dialog.Close {...props} />;

export default Object.assign(Modal, {
  Trigger,
  Content,
  Header,
  Title,
  Description,
  Body,
  Note,
  Form,
  Footer,
  Close,
});
