"use client";

import { Toast as BaseToast } from "@base-ui/react/toast";
import * as stylex from "@stylexjs/stylex";
import type { FC, ReactNode } from "react";
import type { IconType } from "react-icons";
import { HiXMark } from "react-icons/hi2";
import {
  LuCircleCheck,
  LuInfo,
  LuOctagonAlert,
  LuTriangleAlert,
} from "react-icons/lu";

import BusyIcon from "../BusyIcon";
import Button from "../Button";
import { control, focusRing, surface, transition } from "../theme/styles";
import {
  colors,
  fontSizes,
  fontWeights,
  layers,
  lineHeights,
  media,
  radii,
  sizes,
  space,
} from "../theme/tokens.stylex";

/** The kinds of toast, each with its icon and color. */
export type ToastTone =
  "neutral" | "info" | "success" | "warning" | "danger" | "loading";

const icons: Partial<Record<ToastTone, IconType>> = {
  info: LuInfo,
  success: LuCircleCheck,
  warning: LuTriangleAlert,
  danger: LuOctagonAlert,
};

// How far each toast behind the front one peeks out, and the gap between them when they spread.
const PEEK = space.sm;
const GAP = space.sm;
const EASE = "cubic-bezier(0.22, 1, 0.36, 1)";
const HOVER = "@media (hover: hover)";

/*
  Stacked, each toast behind the front one is smaller and peeks out above it; on hover or focus
  they spread into a column. The arithmetic is Base UI's, from the `--toast-*` variables it sets.
*/
const styles = stylex.create({
  viewport: {
    position: "fixed",
    zIndex: layers.toast,
    width: {
      default: `calc(100vw - 2 * ${space.md})`,
      [media.sm]: sizes.toast,
    },
  },
  toast: {
    position: "absolute",
    width: "100%",
    boxSizing: "border-box",
    overflow: "visible",
    userSelect: "none",
    cursor: "default",
    zIndex: "calc(1000 - var(--toast-index))",
    height: {
      default: "var(--toast-frontmost-height, var(--toast-height))",
      ":is([data-expanded])": "var(--toast-height)",
    },
    opacity: {
      default: 1,
      ":is([data-limited], [data-ending-style])": 0,
    },
    transitionProperty: "transform, opacity, height",
    transitionDuration: "0.5s, 0.5s, 0.15s",
    transitionTimingFunction: EASE,
    // Bridges the gap to the next toast, so the stack stays spread as the pointer crosses it.
    "::after": {
      content: "''",
      position: "absolute",
      insetInline: 0,
      height: `calc(${GAP} + 1px)`,
    },
  },
  content: {
    display: "flex",
    alignItems: "center",
    gap: space.sm,
    paddingBlock: space.sm,
    paddingInlineStart: space.md,
    paddingInlineEnd: space.xs,
    overflow: "hidden",
    opacity: {
      default: 1,
      ":is([data-behind])": 0,
      ":is([data-behind][data-expanded])": 1,
    },
    transitionProperty: "opacity",
    transitionDuration: "0.25s",
    transitionTimingFunction: EASE,
  },
  // A step further from the text than the row's gap.
  icon: {
    display: "flex",
    flexShrink: 0,
    marginInlineEnd: space.xs,
  },
  glyph: { width: sizes.iconSm, height: sizes.iconSm },
  neutral: {},
  info: { color: colors.info },
  success: { color: colors.success },
  warning: { color: colors.warning },
  danger: { color: colors.danger },
  loading: { color: colors.mutedForeground },
  text: {
    flexGrow: 1,
    minWidth: 0,
    fontSize: fontSizes.sm,
    lineHeight: lineHeights.normal,
  },
  title: {
    margin: 0,
    fontWeight: fontWeights.semibold,
    color: colors.foreground,
  },
  description: {
    margin: 0,
    color: colors.mutedForeground,
  },
  action: {
    flexShrink: 0,
    alignSelf: "center",
  },
  close: {
    display: "inline-flex",
    alignItems: "center",
    justifyContent: "center",
    flexShrink: 0,
    width: sizes.controlXs,
    height: sizes.controlXs,
    borderRadius: radii.sm,
    color: {
      default: colors.mutedForeground,
      [HOVER]: { default: colors.mutedForeground, ":hover": colors.foreground },
    },
    backgroundColor: {
      default: "transparent",
      [HOVER]: { default: "transparent", ":hover": colors.accent },
    },
  },
});

// Where the stack sits, and which way it grows: up from the bottom, or down from the top.
const viewports = stylex.create({
  "bottom-right": {
    insetInlineEnd: { default: space.md, [media.sm]: space.xl },
    insetBlockEnd: { default: space.md, [media.sm]: space.xl },
  },
  "top-center": {
    insetBlockStart: { default: space.md, [media.sm]: space.xl },
    insetInline: 0,
    marginInline: "auto",
  },
});

const positions = stylex.create({
  "bottom-right": {
    insetInlineEnd: 0,
    insetBlockEnd: 0,
    transformOrigin: "bottom center",
    transform: {
      default: `translateX(var(--toast-swipe-movement-x)) translateY(calc(var(--toast-swipe-movement-y) - var(--toast-index) * ${PEEK} - (1 - max(0, 1 - var(--toast-index) * 0.1)) * var(--toast-frontmost-height, var(--toast-height)))) scale(max(0, 1 - var(--toast-index) * 0.1))`,
      ":is([data-expanded])": `translateX(var(--toast-swipe-movement-x)) translateY(calc(var(--toast-offset-y) * -1 - var(--toast-index) * ${GAP} + var(--toast-swipe-movement-y)))`,
      ":is([data-starting-style], [data-ending-style])": "translateY(150%)",
      ":is([data-ending-style][data-swipe-direction='right'])": `translateX(calc(var(--toast-swipe-movement-x) + 150%)) translateY(calc(var(--toast-offset-y) * -1 - var(--toast-index) * ${GAP}))`,
      ":is([data-ending-style][data-swipe-direction='down'])":
        "translateY(calc(var(--toast-swipe-movement-y) + 150%))",
    },
    "::after": { top: "100%" },
  },
  "top-center": {
    insetInline: 0,
    insetBlockStart: 0,
    transformOrigin: "top center",
    transform: {
      default: `translateY(calc(var(--toast-swipe-movement-y) + var(--toast-index) * ${PEEK} + (1 - max(0, 1 - var(--toast-index) * 0.1)) * var(--toast-frontmost-height, var(--toast-height)))) scale(max(0, 1 - var(--toast-index) * 0.1))`,
      ":is([data-expanded])": `translateY(calc(var(--toast-offset-y) + var(--toast-index) * ${GAP} + var(--toast-swipe-movement-y)))`,
      ":is([data-starting-style], [data-ending-style])": "translateY(-150%)",
      ":is([data-ending-style][data-swipe-direction='up'])":
        "translateY(calc(var(--toast-swipe-movement-y) - 150%))",
    },
    "::after": { bottom: "100%" },
  },
});

/** Where toasts appear. */
export type ToastPosition = keyof typeof positions;

// The swipe that dismisses a toast: away from the stack, toward the nearest edge.
const swipes = {
  "bottom-right": ["down", "right"],
  "top-center": ["up"],
} as const;

export interface ToastAction {
  /** The button's label, such as "Undo". */
  label: ReactNode;
  onClick: () => void;
}

/** How long a toast stays before it closes itself. */
export type ToastDuration = keyof typeof durations;

// In milliseconds; 0 keeps a toast until it's closed.
const durations = {
  short: 3000,
  normal: 5000,
  long: 10000,
  persistent: 0,
} as const;

export interface ToastOptions {
  /** A line under the title. */
  description?: ReactNode;
  /** A button next to the text. */
  action?: ToastAction;
  /** How long it stays: `short`, `normal` (the default), `long`, or `persistent` until it's closed. */
  duration?: ToastDuration;
  /** An ID, to update or close this toast later. */
  id?: string;
}

interface ToastData {
  action?: ToastAction;
}

const manager = BaseToast.createToastManager<ToastData>();

function add(
  tone: ToastTone,
  title: ReactNode,
  options: ToastOptions = {},
): string {
  const { description, action, duration = "normal", id } = options;
  const toast = {
    title,
    description,
    type: tone,
    timeout: durations[duration],
    priority: tone === "danger" ? ("high" as const) : ("low" as const),
    data: { action },
  };
  // An `id` already showing replaces that toast.
  return manager.add({ ...toast, id });
}

type PromiseMessage<Value> = ReactNode | ((value: Value) => ReactNode);

export interface ToastPromiseMessages<Value> {
  loading: ReactNode;
  success: PromiseMessage<Value>;
  error: PromiseMessage<unknown>;
}

function message<Value>(text: PromiseMessage<Value>, value: Value): ReactNode {
  return typeof text === "function" ? text(value) : text;
}

/**
 * Shows a toast. `toast("Saved")` for a plain one, or `toast.success`, `toast.danger` and the like
 * for one with its tone's icon. Needs a `Toaster` on the page.
 */
export const toast = Object.assign(
  (title: ReactNode, options?: ToastOptions): string =>
    add("neutral", title, options),
  {
    info: (title: ReactNode, options?: ToastOptions): string =>
      add("info", title, options),
    success: (title: ReactNode, options?: ToastOptions): string =>
      add("success", title, options),
    warning: (title: ReactNode, options?: ToastOptions): string =>
      add("warning", title, options),
    danger: (title: ReactNode, options?: ToastOptions): string =>
      add("danger", title, options),
    /** A toast that stays until it's updated or closed. */
    loading: (title: ReactNode, options?: ToastOptions): string =>
      add("loading", title, { duration: "persistent", ...options }),
    /** A loading toast that becomes a success or a danger one when `promise` settles. */
    promise: <Value,>(
      promise: Promise<Value>,
      messages: ToastPromiseMessages<Value>,
    ): Promise<Value> =>
      manager.promise(promise, {
        loading: { title: messages.loading, type: "loading" },
        success: (value: Value) => ({
          title: message(messages.success, value),
          type: "success",
        }),
        error: (error: unknown) => ({
          title: message(messages.error, error),
          type: "danger",
          priority: "high",
        }),
      }),
    /** Closes a toast by its ID, or every toast. */
    dismiss: (id?: string): void => manager.close(id),
  },
);

const TONES: readonly ToastTone[] = [
  "neutral",
  "info",
  "success",
  "warning",
  "danger",
  "loading",
];

function isTone(type: string | undefined): type is ToastTone {
  return TONES.some((tone) => tone === type);
}

interface ItemProps {
  toast: BaseToast.Root.ToastObject<ToastData>;
  position: ToastPosition;
}

const Item: FC<ItemProps> = ({ toast: item, position }) => {
  const tone = isTone(item.type) ? item.type : "neutral";
  const Icon = icons[tone];
  return (
    <BaseToast.Root
      toast={item}
      swipeDirection={[...swipes[position]]}
      {...stylex.props(
        surface.card,
        focusRing.offset,
        styles.toast,
        positions[position],
      )}
    >
      <BaseToast.Content {...stylex.props(styles.content)}>
        {tone === "loading" ? (
          <span {...stylex.props(styles.icon, styles.loading)}>
            <BusyIcon size="text" />
          </span>
        ) : Icon === undefined ? null : (
          <span aria-hidden="true" {...stylex.props(styles.icon, styles[tone])}>
            <Icon {...stylex.props(styles.glyph)} />
          </span>
        )}
        <div {...stylex.props(styles.text)}>
          <BaseToast.Title {...stylex.props(styles.title)} />
          <BaseToast.Description {...stylex.props(styles.description)} />
        </div>
        {item.data?.action === undefined ? null : (
          <span {...stylex.props(styles.action)}>
            <Button
              size="sm"
              onClick={() => {
                item.data?.action?.onClick();
                manager.close(item.id);
              }}
            >
              {item.data.action.label}
            </Button>
          </span>
        )}
        {/* Base UI hides the close button from screen readers, but it's focusable: a focusable
            control has to be announced. */}
        <BaseToast.Close
          aria-label="Dismiss"
          aria-hidden={false}
          {...stylex.props(
            control.reset,
            transition.colors,
            focusRing.offset,
            styles.close,
          )}
        >
          <HiXMark aria-hidden="true" {...stylex.props(styles.glyph)} />
        </BaseToast.Close>
      </BaseToast.Content>
    </BaseToast.Root>
  );
};

const List: FC<{ position: ToastPosition }> = ({ position }) => {
  const { toasts } = BaseToast.useToastManager<ToastData>();
  return toasts.map((item) => (
    <Item key={item.id} toast={item} position={position} />
  ));
};

export interface ToasterProps {
  /** `bottom-right` (the default) or `top-center`. */
  position?: ToastPosition;
  /** How many toasts show at once. Defaults to 3. */
  limit?: number;
}

/** Where toasts appear: once per page. */
const Toaster: FC<ToasterProps> = ({
  position = "bottom-right",
  limit = 3,
}) => (
  <BaseToast.Provider toastManager={manager} limit={limit}>
    <BaseToast.Portal>
      <BaseToast.Viewport
        {...stylex.props(styles.viewport, viewports[position])}
      >
        <List position={position} />
      </BaseToast.Viewport>
    </BaseToast.Portal>
  </BaseToast.Provider>
);

export default Toaster;
