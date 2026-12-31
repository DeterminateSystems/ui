"use client";

import { Toast as BaseToast } from "@base-ui/react/toast";
import * as stylex from "@stylexjs/stylex";
import { useLayoutEffect, type FC, type ReactNode } from "react";
import type { IconType } from "react-icons";
import {
  HiOutlineCheckCircle,
  HiOutlineExclamationCircle,
  HiOutlineExclamationTriangle,
  HiOutlineInformationCircle,
  HiXMark,
} from "react-icons/hi2";

import BusyIcon from "../BusyIcon";
import Button from "../Button";
import { gaps } from "../theme/layout";
import { focusRing, surface } from "../theme/styles";
import {
  colors,
  fontSizes,
  fontWeights,
  layers,
  lineHeights,
  media,
  motion,
  sizes,
  space,
} from "../theme/tokens.stylex";

/** The kinds of toast, each with its icon and color. */
export type ToastTone = "neutral" | "info" | "success" | "warning" | "danger" | "loading";

const icons: Partial<Record<ToastTone, IconType>> = {
  info: HiOutlineInformationCircle,
  success: HiOutlineCheckCircle,
  warning: HiOutlineExclamationTriangle,
  danger: HiOutlineExclamationCircle,
};

// How far each toast behind the front one peeks out, and the gap between them when they spread.
const PEEK = space.sm;
const GAP = space.sm;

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
  // It floats over the page, so it paints the page's own background.
  toast: {
    position: "absolute",
    width: "100%",
    backgroundColor: colors.background,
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
    transitionDuration: `${motion.slow}, ${motion.slow}, ${motion.fast}`,
    transitionTimingFunction: motion.easeOut,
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
    transitionDuration: motion.duration,
    transitionTimingFunction: motion.easeOut,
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
  // Set apart from the text, as a choice and not more of the message.
  action: {
    flexShrink: 0,
    alignSelf: "center",
    marginInlineStart: space.sm,
  },
});

// At the top center, the stack grows downward, and a swipe up dismisses a toast.
const place = stylex.create({
  viewport: {
    insetBlockStart: { default: space.md, [media.sm]: space.xl },
    insetInline: 0,
    marginInline: "auto",
  },
  toast: {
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

function add(tone: ToastTone, title: ReactNode, options: ToastOptions = {}): string {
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
  (title: ReactNode, options?: ToastOptions): string => add("neutral", title, options),
  {
    info: (title: ReactNode, options?: ToastOptions): string => add("info", title, options),
    success: (title: ReactNode, options?: ToastOptions): string => add("success", title, options),
    warning: (title: ReactNode, options?: ToastOptions): string => add("warning", title, options),
    danger: (title: ReactNode, options?: ToastOptions): string => add("danger", title, options),
    /** A toast that stays until it's updated or closed. */
    loading: (title: ReactNode, options?: ToastOptions): string =>
      add("loading", title, { duration: "persistent", ...options }),
    /** A loading toast that becomes a success or a danger one when `promise` settles. */
    promise: async <Value,>(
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
          priority: "high",
        }),
      }),
    /** Closes a toast by its ID, or every toast. */
    dismiss: (id?: string): void => manager.close(id),
  },
);

const TONES: readonly ToastTone[] = ["neutral", "info", "success", "warning", "danger", "loading"];

function isTone(type: string | undefined): type is ToastTone {
  return TONES.some((tone) => tone === type);
}

/** A toast's tone, from its type: a failed promise's is `error`, which Base UI sets. */
function toneOf(type: string | undefined): ToastTone {
  if (type === "error") {
    return "danger";
  }
  return isTone(type) ? type : "neutral";
}

const Item: FC<{ toast: BaseToast.Root.ToastObject<ToastData> }> = ({ toast: item }) => {
  const tone = toneOf(item.type);
  const Icon = icons[tone];
  let mark: ReactNode = null;
  if (tone === "loading") {
    mark = (
      <span {...stylex.props(styles.icon, styles.loading)}>
        <BusyIcon size="text" />
      </span>
    );
  } else if (Icon !== undefined) {
    mark = (
      <span aria-hidden="true" {...stylex.props(styles.icon, styles[tone])}>
        <Icon {...stylex.props(styles.glyph)} />
      </span>
    );
  }
  return (
    <BaseToast.Root
      toast={item}
      swipeDirection="up"
      {...stylex.props(surface.card, focusRing.offset, styles.toast, place.toast)}
    >
      <BaseToast.Content {...stylex.props(styles.content, gaps.sm)}>
        {mark}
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
          aria-hidden={false}
          render={<Button variant="ghost" size="sm" icon={<HiXMark />} aria-label="Dismiss" />}
        />
      </BaseToast.Content>
    </BaseToast.Root>
  );
};

/** Whether a toast stays until it's closed: a persistent one, or one still loading. */
const stays = (item: BaseToast.Root.ToastObject<ToastData>): boolean =>
  item.timeout === 0 || item.type === "loading";

/**
 * Past the limit, closes the oldest toasts that would time out. Ones that stay are never pushed
 * out, and neither is the newest, which nobody has read yet.
 */
const List: FC<{ limit: number }> = ({ limit }) => {
  const { toasts, close } = BaseToast.useToastManager<ToastData>();

  useLayoutEffect(() => {
    const open = toasts.filter((item) => item.transitionStatus !== "ending");
    const extra = open.length - limit;
    if (extra > 0) {
      open
        .slice(1)
        .filter((item) => !stays(item))
        .slice(-extra)
        .forEach((item) => close(item.id));
    }
  }, [toasts, limit, close]);

  return toasts.map((item) => <Item key={item.id} toast={item} />);
};

export interface ToasterProps {
  /** How many toasts show at once. Defaults to 3. Persistent ones stay even past it. */
  limit?: number;
}

/** Where toasts appear, at the top center: once per page. */
const Toaster: FC<ToasterProps> = ({ limit = 3 }) => (
  <BaseToast.Provider toastManager={manager} limit={Number.MAX_SAFE_INTEGER}>
    <BaseToast.Portal>
      <BaseToast.Viewport {...stylex.props(styles.viewport, place.viewport)}>
        <List limit={limit} />
      </BaseToast.Viewport>
    </BaseToast.Portal>
  </BaseToast.Provider>
);

export default Toaster;
