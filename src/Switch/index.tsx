"use client";

import { Field } from "@base-ui/react/field";
import { Switch as BaseSwitch } from "@base-ui/react/switch";
import * as stylex from "@stylexjs/stylex";
import type { FC, ReactNode, Ref } from "react";
import type { IconType } from "react-icons";

import { FieldText, labelStyle } from "../LabeledInput";
import Stack from "../Stack";
import { gaps } from "../theme/layout";
import { focusRing, transition } from "../theme/styles";
import { colors, fontSizes, lineHeights, motion, radii, sizes } from "../theme/tokens.stylex";

const styles = stylex.create({
  root: {
    display: "flex",
    alignItems: "flex-start",
    fontSize: fontSizes.sm,
    lineHeight: lineHeights.normal,
  },
  start: {
    flexDirection: "row-reverse",
    justifyContent: "space-between",
    width: "100%",
  },
  track: {
    display: "inline-flex",
    flexShrink: 0,
    alignItems: "center",
    padding: sizes.switchInset,
    borderWidth: 1,
    borderStyle: "solid",
    // Darker than an input's border, as a control this small needs 3:1 contrast.
    borderColor: {
      default: colors.mutedForeground,
      ":hover": colors.foreground,
    },
    borderRadius: radii.full,
    cursor: "pointer",
  },
  trackTight: {
    padding: sizes.switchInsetTight,
  },
  checked: {
    borderColor: colors.foreground,
    backgroundColor: colors.foreground,
  },
  disabled: {
    cursor: "not-allowed",
    opacity: 0.6,
  },
  thumb: {
    display: "flex",
    flexShrink: 0,
    alignItems: "center",
    justifyContent: "center",
    borderRadius: radii.full,
    backgroundColor: colors.mutedForeground,
    color: colors.background,
    transitionProperty: "transform, background-color, color",
    transitionDuration: motion.duration,
    transitionTimingFunction: motion.easing,
  },
  thumbChecked: {
    backgroundColor: colors.background,
    color: colors.foreground,
  },
  icon: {
    width: "70%",
    height: "70%",
  },
  label: {
    cursor: "pointer",
  },
});

/** The thumb, inside the border and the inset. */
const thumbSize = (height: string, inset: string) => `calc(${height} - 2px - 2 * ${inset})`;

const tracks = stylex.create({
  sm: {
    width: sizes.switchWidthSm,
    height: sizes.switchHeightSm,
    // Centers it on the label's first line.
    marginBlockStart: `calc((1lh - ${sizes.switchHeightSm}) / 2)`,
  },
  md: {
    width: sizes.switchWidthMd,
    height: sizes.switchHeightMd,
    marginBlockStart: `calc((1lh - ${sizes.switchHeightMd}) / 2)`,
  },
  lg: {
    width: sizes.switchWidthLg,
    height: sizes.switchHeightLg,
    marginBlockStart: `calc((1lh - ${sizes.switchHeightLg}) / 2)`,
  },
});

const thumbs = stylex.create({
  sm: {
    width: thumbSize(sizes.switchHeightSm, sizes.switchInset),
    height: thumbSize(sizes.switchHeightSm, sizes.switchInset),
  },
  md: {
    width: thumbSize(sizes.switchHeightMd, sizes.switchInset),
    height: thumbSize(sizes.switchHeightMd, sizes.switchInset),
  },
  lg: {
    width: thumbSize(sizes.switchHeightLg, sizes.switchInset),
    height: thumbSize(sizes.switchHeightLg, sizes.switchInset),
  },
});

/** A thumb with an icon, on the tighter inset. */
const iconThumbs = stylex.create({
  sm: {
    width: thumbSize(sizes.switchHeightSm, sizes.switchInsetTight),
    height: thumbSize(sizes.switchHeightSm, sizes.switchInsetTight),
  },
  md: {
    width: thumbSize(sizes.switchHeightMd, sizes.switchInsetTight),
    height: thumbSize(sizes.switchHeightMd, sizes.switchInsetTight),
  },
  lg: {
    width: thumbSize(sizes.switchHeightLg, sizes.switchInsetTight),
    height: thumbSize(sizes.switchHeightLg, sizes.switchInsetTight),
  },
});

const thumbsOn = stylex.create({
  sm: { transform: `translateX(calc(${sizes.switchWidthSm} - ${sizes.switchHeightSm}))` },
  md: { transform: `translateX(calc(${sizes.switchWidthMd} - ${sizes.switchHeightMd}))` },
  lg: { transform: `translateX(calc(${sizes.switchWidthLg} - ${sizes.switchHeightLg}))` },
});

export type SwitchSize = keyof typeof tracks;

/** One icon for both states, or one for each. */
export type SwitchIcon = IconType | { on: IconType; off: IconType };

const iconFor = (icon: SwitchIcon | undefined, checked: boolean): IconType | undefined => {
  if (icon === undefined || typeof icon === "function") {
    return icon;
  }
  return checked ? icon.on : icon.off;
};

interface CommonProps {
  /** On at first, uncontrolled. */
  defaultChecked?: boolean;
  /** On or off, controlled. Pass it with `onCheckedChange`. */
  checked?: boolean;
  onCheckedChange?: (checked: boolean) => void;
  /** The form field it submits as. */
  name?: string;
  /** What it submits when on. */
  value?: string;
  required?: boolean;
  disabled?: boolean;
  readOnly?: boolean;
  /** `sm`, `md` (the default), or `lg`. */
  size?: SwitchSize;
  /**
   * In the thumb: one icon, or `{ on, off }` to change with it. Heroicons' mini icons read best at
   * this size.
   */
  icon?: SwitchIcon;
  /**
   * `end` (the default), the label after the switch, or `start`, a settings row with the switch at
   * the far end.
   */
  labelPosition?: "start" | "end";
  /** The hidden input that holds its value, for a form library. */
  inputRef?: Ref<HTMLInputElement>;
}

export type SwitchProps = CommonProps &
  (
    | {
        label: ReactNode;
        /** Under the label, in a quieter color. */
        help?: ReactNode;
        "aria-label"?: never;
      }
    | {
        label?: never;
        help?: never;
        /** Names it when there's no label beside it. */
        "aria-label": string;
      }
  );

/** A switch that turns a setting on or off at once, with its label. */
const Switch: FC<SwitchProps> = ({
  label,
  help,
  size = "md",
  icon,
  labelPosition = "end",
  disabled,
  onCheckedChange,
  "aria-label": ariaLabel,
  ...rest
}) => (
  <Field.Root
    disabled={disabled}
    {...stylex.props(styles.root, gaps.sm, labelPosition === "start" && styles.start)}
  >
    <BaseSwitch.Root
      {...rest}
      disabled={disabled}
      aria-label={ariaLabel}
      onCheckedChange={(checked) => onCheckedChange?.(checked)}
      render={(props, state) => (
        <span
          {...props}
          {...stylex.props(
            transition.colors,
            focusRing.offset,
            styles.track,
            tracks[size],
            icon === undefined ? null : styles.trackTight,
            state.checked && styles.checked,
            state.disabled && styles.disabled,
          )}
        />
      )}
    >
      <BaseSwitch.Thumb
        render={(props, state) => {
          const Icon = iconFor(icon, state.checked);
          return (
            <span
              {...props}
              {...stylex.props(
                styles.thumb,
                icon === undefined ? thumbs[size] : iconThumbs[size],
                state.checked && styles.thumbChecked,
                state.checked && thumbsOn[size],
              )}
            >
              {Icon === undefined ? null : (
                <Icon aria-hidden="true" {...stylex.props(styles.icon)} />
              )}
            </span>
          );
        }}
      />
    </BaseSwitch.Root>
    {label === undefined ? null : (
      <Stack gap="none">
        <Field.Label {...stylex.props(labelStyle, styles.label, disabled && styles.disabled)}>
          {label}
        </Field.Label>
        <FieldText help={help} />
      </Stack>
    )}
  </Field.Root>
);

export default Switch;
