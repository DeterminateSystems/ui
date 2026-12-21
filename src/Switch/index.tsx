"use client";

import { Field } from "@base-ui/react/field";
import { Switch as BaseSwitch } from "@base-ui/react/switch";
import * as stylex from "@stylexjs/stylex";
import type { FC, ReactNode, Ref } from "react";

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
  checked: {
    borderColor: colors.foreground,
    backgroundColor: colors.foreground,
  },
  disabled: {
    cursor: "not-allowed",
    opacity: 0.6,
  },
  thumb: {
    display: "block",
    flexShrink: 0,
    borderRadius: radii.full,
    backgroundColor: colors.mutedForeground,
    transitionProperty: "transform, background-color",
    transitionDuration: motion.duration,
    transitionTimingFunction: motion.easing,
  },
  thumbChecked: {
    backgroundColor: colors.background,
  },
  label: {
    cursor: "pointer",
  },
});

/** The thumb, inside the border and the inset. */
const thumbSize = (height: string) => `calc(${height} - 2px - 2 * ${sizes.switchInset})`;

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
});

const thumbs = stylex.create({
  sm: {
    width: thumbSize(sizes.switchHeightSm),
    height: thumbSize(sizes.switchHeightSm),
  },
  md: {
    width: thumbSize(sizes.switchHeightMd),
    height: thumbSize(sizes.switchHeightMd),
  },
});

const thumbsOn = stylex.create({
  sm: { transform: `translateX(calc(${sizes.switchWidthSm} - ${sizes.switchHeightSm}))` },
  md: { transform: `translateX(calc(${sizes.switchWidthMd} - ${sizes.switchHeightMd}))` },
});

export type SwitchSize = keyof typeof tracks;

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
  /** `md` (the default), or `sm`. */
  size?: SwitchSize;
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
            state.checked && styles.checked,
            state.disabled && styles.disabled,
          )}
        />
      )}
    >
      <BaseSwitch.Thumb
        render={(props, state) => (
          <span
            {...props}
            {...stylex.props(
              styles.thumb,
              thumbs[size],
              state.checked && styles.thumbChecked,
              state.checked && thumbsOn[size],
            )}
          />
        )}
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
