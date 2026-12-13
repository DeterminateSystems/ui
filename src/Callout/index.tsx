"use client";

import { Button as BaseButton } from "@base-ui/react/button";
import * as stylex from "@stylexjs/stylex";
import {
  Children,
  isValidElement,
  type FC,
  type HTMLAttributes,
  type ReactNode,
} from "react";
import type { IconType } from "react-icons";
import {
  HiCheckCircle,
  HiExclamationTriangle,
  HiInformationCircle,
  HiPencilSquare,
  HiSparkles,
  HiXCircle,
  HiXMark,
} from "react-icons/hi2";

import Group from "../Group";
import useDismissed from "../hooks/useDismissed";
import Stack from "../Stack";
import { a11y, control, focusRing, transition } from "../theme/styles";
import {
  colors,
  fontWeights,
  lineHeights,
  radii,
  sizes,
  space,
} from "../theme/tokens.stylex";

const styles = stylex.create({
  callout: {
    paddingBlock: space.sm,
    paddingInline: space.md,
    borderWidth: 1,
    borderStyle: "solid",
    borderColor: "color-mix(in srgb, currentColor 30%, transparent)",
    borderRadius: radii.lg,
    backgroundColor: "color-mix(in srgb, currentColor 8%, transparent)",
    lineHeight: lineHeights.relaxed,
  },

  neutral: { color: colors.mutedForeground },
  info: { color: colors.info },
  success: { color: colors.success },
  highlight: { color: colors.highlight },
  warning: { color: colors.warning },
  danger: { color: colors.danger },

  icon: {
    display: "flex",
    alignItems: "center",
    height: "1lh",
  },
  glyph: {
    width: sizes.iconSm,
    height: sizes.iconSm,
  },

  content: {
    flexGrow: 1,
    minWidth: 0,
    color: colors.foreground,
  },
  close: {
    display: "flex",
    alignItems: "center",
    height: "1lh",
  },
  closeButton: {
    display: "inline-flex",
    alignItems: "center",
    justifyContent: "center",
    width: sizes.controlXs,
    height: sizes.controlXs,
    borderRadius: radii.sm,
    color: {
      default: colors.mutedForeground,
      ":hover": colors.foreground,
    },
    cursor: "pointer",
  },
  title: {
    margin: 0,
    fontWeight: fontWeights.semibold,
  },
});

const hover = (color: string) => ({
  backgroundColor: {
    default: "transparent",
    ":hover": `color-mix(in srgb, ${color} 16%, transparent)`,
  },
});

const closeHovers = stylex.create({
  neutral: hover(colors.mutedForeground),
  info: hover(colors.info),
  success: hover(colors.success),
  highlight: hover(colors.highlight),
  warning: hover(colors.warning),
  danger: hover(colors.danger),
});

export type CalloutTone =
  "neutral" | "info" | "success" | "highlight" | "warning" | "danger";

const tones: Record<CalloutTone, { icon: IconType; name: string }> = {
  neutral: { icon: HiPencilSquare, name: "Note" },
  info: { icon: HiInformationCircle, name: "Info" },
  success: { icon: HiCheckCircle, name: "Tip" },
  highlight: { icon: HiSparkles, name: "Important" },
  warning: { icon: HiExclamationTriangle, name: "Warning" },
  danger: { icon: HiXCircle, name: "Danger" },
};

export interface CalloutProps extends Omit<
  HTMLAttributes<HTMLDivElement>,
  "className" | "style"
> {
  /** Defaults to `info`. */
  tone?: CalloutTone;

  /** Replaces the tone's icon, or `false` for none. */
  icon?: IconType | false;

  /** Adds a close button. Once closed, a callout with this ID stays closed, kept in localStorage. */
  dismissId?: string;

  /** Without a `Callout.Title`, a screen reader hears the tone's name first. */
  children: ReactNode;
}

/** A tip, a warning or an aside, set apart from the text around it. */
const Callout = ({
  tone = "info",
  icon,
  dismissId,
  children,
  ...rest
}: CalloutProps) => {
  const [dismissed, dismiss] = useDismissed(dismissId);
  if (dismissed) return null;

  const Icon = icon === undefined ? tones[tone].icon : icon;

  return (
    <div role="note" {...rest} {...stylex.props(styles.callout, styles[tone])}>
      <Group gap="sm" align="start" wrap={false}>
        {Icon ? (
          <span aria-hidden="true" {...stylex.props(styles.icon)}>
            <Icon {...stylex.props(styles.glyph)} />
          </span>
        ) : null}
        <div {...stylex.props(styles.content)}>
          <Stack gap="xs">
            {hasTitle(children) ? null : (
              <span {...stylex.props(a11y.visuallyHidden)}>
                {tones[tone].name}:{" "}
              </span>
            )}
            {children}
          </Stack>
        </div>
        {dismissId !== undefined ? (
          <span {...stylex.props(styles.close)}>
            <BaseButton
              type="button"
              onClick={dismiss}
              aria-label="Dismiss"
              {...stylex.props(
                control.reset,
                transition.colors,
                focusRing.offset,
                styles.closeButton,
                closeHovers[tone],
              )}
            >
              <HiXMark aria-hidden="true" {...stylex.props(styles.glyph)} />
            </BaseButton>
          </span>
        ) : null}
      </Group>
    </div>
  );
};

function hasTitle(children: ReactNode): boolean {
  return Children.toArray(children).some(
    (child) => isValidElement(child) && child.type === Title,
  );
}

export interface CalloutTitleProps extends Omit<
  HTMLAttributes<HTMLParagraphElement>,
  "className" | "style"
> {
  children: ReactNode;
}

/** The callout's title. */
const Title: FC<CalloutTitleProps> = (props) => (
  <p {...props} {...stylex.props(styles.title)} />
);

Callout.Title = Title;

export default Callout;
