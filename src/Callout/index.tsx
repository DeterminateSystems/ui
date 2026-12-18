"use client";

import * as stylex from "@stylexjs/stylex";
import {
  Children,
  isValidElement,
  type FC,
  type HTMLAttributes,
  type ReactElement,
  type ReactNode,
} from "react";
import type { IconType } from "react-icons";
import {
  HiOutlineExclamationCircle,
  HiOutlineExclamationTriangle,
  HiOutlineInformationCircle,
  HiOutlineLightBulb,
  HiOutlinePencilSquare,
  HiOutlineSparkles,
  HiXMark,
} from "react-icons/hi2";

import Button from "../Button";
import Group from "../Group";
import useDismissed from "../hooks/useDismissed";
import Stack from "../Stack";
import { a11y } from "../theme/styles";
import { colors, fontWeights, lineHeights, radii, sizes, space } from "../theme/tokens.stylex";

const styles = stylex.create({
  callout: {
    paddingBlock: space.sm,
    paddingInline: space.md,
    borderWidth: 1,
    borderStyle: "solid",
    borderColor: "color-mix(in srgb, currentColor 50%, transparent)",
    borderRadius: radii.lg,
    backgroundColor: "color-mix(in srgb, currentColor 4%, transparent)",
    lineHeight: lineHeights.relaxed,
  },

  neutral: { color: colors.mutedForeground, borderColor: colors.border },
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
  title: {
    margin: 0,
    fontWeight: fontWeights.semibold,
  },
});

export type CalloutTone = "neutral" | "info" | "success" | "highlight" | "warning" | "danger";

const tones: Record<CalloutTone, { icon: IconType; name: string }> = {
  neutral: { icon: HiOutlinePencilSquare, name: "Note" },
  info: { icon: HiOutlineInformationCircle, name: "Info" },
  success: { icon: HiOutlineLightBulb, name: "Tip" },
  highlight: { icon: HiOutlineSparkles, name: "Featured" },
  warning: { icon: HiOutlineExclamationTriangle, name: "Warning" },
  danger: { icon: HiOutlineExclamationCircle, name: "Danger" },
};

export interface CalloutProps extends Omit<HTMLAttributes<HTMLDivElement>, "className" | "style"> {
  /** Defaults to `info`. `highlight`, in violet, features something: a new release, a webinar. */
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
}: CalloutProps): ReactElement | null => {
  const [dismissed, dismiss] = useDismissed(dismissId);
  if (dismissed) {
    return null;
  }

  const Icon = icon === undefined ? tones[tone].icon : icon;
  // The title over the rest, a step apart; the rest is a plain block, so
  // prose spaces its own parts, and its first sits level with the icon.
  const parts = Children.toArray(children);
  const titles = parts.filter(isTitle);
  const body = parts.filter((part) => !isTitle(part));

  return (
    <div role="note" {...rest} {...stylex.props(styles.callout, styles[tone])}>
      <Group gap="sm" align="start" wrap={false}>
        {Icon ? (
          <span aria-hidden="true" {...stylex.props(styles.icon)}>
            <Icon {...stylex.props(styles.glyph)} />
          </span>
        ) : null}
        {/*
          Read first, but out of the content, so the content's first child is
          its own: a paragraph from prose keeps no space above it.
        */}
        {titles.length > 0 ? null : (
          <span {...stylex.props(a11y.visuallyHidden)}>{tones[tone].name}: </span>
        )}
        <div {...stylex.props(styles.content)}>
          {titles.length > 0 ? (
            <Stack gap="xs">
              {titles}
              <div>{body}</div>
            </Stack>
          ) : (
            body
          )}
        </div>
        {dismissId === undefined ? null : (
          <span {...stylex.props(styles.close)}>
            <Button
              variant="ghost"
              size="sm"
              icon={<HiXMark />}
              aria-label="Dismiss"
              onClick={dismiss}
            />
          </span>
        )}
      </Group>
    </div>
  );
};

function isTitle(child: ReactNode): boolean {
  return isValidElement(child) && child.type === Title;
}

export interface CalloutTitleProps extends Omit<
  HTMLAttributes<HTMLParagraphElement>,
  "className" | "style"
> {
  children: ReactNode;
}

/** The callout's title. */
const Title: FC<CalloutTitleProps> = (props) => <p {...props} {...stylex.props(styles.title)} />;

Callout.Title = Title;

export default Callout;
