"use client";

import { Field } from "@base-ui/react/field";
import { Fieldset } from "@base-ui/react/fieldset";
import { Radio } from "@base-ui/react/radio";
import { RadioGroup } from "@base-ui/react/radio-group";
import * as stylex from "@stylexjs/stylex";
import { useState, type FC, type ReactNode, type Ref } from "react";

import { FieldText, hasError, labelStyle } from "../LabeledInput";
import { gaps } from "../theme/layout";
import { focusRing, transition } from "../theme/styles";
import {
  colors,
  fontSizes,
  lineHeights,
  radii,
  sizes,
  space,
} from "../theme/tokens.stylex";

const styles = stylex.create({
  root: { display: "flex", flexDirection: "column" },
  fieldset: {
    display: "flex",
    flexDirection: "column",
    margin: 0,
    padding: 0,
    borderWidth: 0,
  },
  legend: { padding: 0, marginBlockEnd: space.xs },
  option: {
    display: "flex",
    alignItems: "flex-start",
    fontSize: fontSizes.sm,
    lineHeight: lineHeights.normal,
    color: colors.foreground,
    cursor: "pointer",
  },
  disabled: { cursor: "not-allowed", opacity: 0.6 },
  radio: {
    display: "inline-flex",
    alignItems: "center",
    justifyContent: "center",
    flexShrink: 0,
    width: sizes.iconSm,
    height: sizes.iconSm,
    // Centers it on the first line.
    marginBlockStart: `calc((1lh - ${sizes.iconSm}) / 2)`,
    padding: 0,
    borderWidth: 1,
    borderStyle: "solid",
    // Darker than an input's border, as a ring this small needs 3:1 contrast.
    borderColor: {
      default: colors.mutedForeground,
      ":hover": colors.foreground,
    },
    borderRadius: radii.full,
    backgroundColor: "transparent",
    cursor: "inherit",
  },
  checked: {
    borderColor: {
      default: colors.foreground,
      ":hover": colors.foreground,
    },
  },
  invalid: {
    borderColor: {
      default: colors.danger,
      ":hover": colors.danger,
    },
  },
  dot: {
    width: "50%",
    height: "50%",
    borderRadius: radii.full,
    backgroundColor: colors.foreground,
  },
});

export interface RadioOptionProps {
  value: string;
  children: ReactNode;
}

/** Shaped like an input's event, for React Hook Form's `register`. */
export interface RadioInputEvent {
  target: { name: string; value: string };
  type: "change" | "blur";
}

export interface LabeledRadioInputProps {
  name: string;
  label: ReactNode;
  options: RadioOptionProps[];
  /** The starting choice, uncontrolled. */
  selected?: string;
  /** Controls the choice. With React Hook Form, pass `watch(name)`. */
  value?: string;
  /** Shown, and marks the group invalid. */
  error?: ReactNode;
  help?: ReactNode;
  required?: boolean;
  disabled?: boolean;
  onChange?: (event: RadioInputEvent) => void;
  /** Focus leaves the group, not moves within it. */
  onBlur?: (event: RadioInputEvent) => void;
  /** The hidden input holding the value: `register`'s ref. */
  ref?: Ref<HTMLInputElement>;
}

/** A radio group. Takes React Hook Form's `register` like an input. */
const LabeledRadioInput: FC<LabeledRadioInputProps> = ({
  name,
  label,
  options,
  selected,
  value: controlled,
  error,
  help,
  required,
  disabled,
  onChange,
  onBlur,
  ref,
}) => {
  const invalid = hasError(error);
  const [chosen, setChosen] = useState<string | null>(selected ?? null);
  // Always controlled, so a value the form sets shows, and a blur reports it.
  const value = controlled ?? chosen;

  return (
    <Field.Root
      name={name}
      invalid={invalid}
      disabled={disabled}
      {...stylex.props(styles.root, gaps.xs)}
    >
      <Fieldset.Root
        render={
          <RadioGroup
            name={name}
            value={value}
            required={required}
            inputRef={ref}
            onValueChange={(next) => {
              setChosen(String(next));
              onChange?.({
                target: { name, value: String(next) },
                type: "change",
              });
            }}
            onBlur={(event) => {
              if (event.currentTarget.contains(event.relatedTarget)) return;
              onBlur?.({ target: { name, value: value ?? "" }, type: "blur" });
            }}
          />
        }
        {...stylex.props(styles.fieldset, gaps.sm)}
      >
        <Fieldset.Legend {...stylex.props(labelStyle, styles.legend)}>
          {label}
        </Fieldset.Legend>
        {options.map(({ value, children }) => (
          <Field.Item key={value}>
            <Field.Label
              {...stylex.props(
                styles.option,
                gaps.sm,
                disabled && styles.disabled,
              )}
            >
              <Radio.Root
                value={value}
                render={(props, state) => (
                  <button
                    {...props}
                    {...stylex.props(
                      transition.colors,
                      focusRing.offset,
                      styles.radio,
                      state.checked && styles.checked,
                      invalid && styles.invalid,
                    )}
                  />
                )}
              >
                <Radio.Indicator {...stylex.props(styles.dot)} />
              </Radio.Root>
              <span>{children}</span>
            </Field.Label>
          </Field.Item>
        ))}
      </Fieldset.Root>
      <FieldText help={help} error={invalid ? error : undefined} />
    </Field.Root>
  );
};

export default LabeledRadioInput;
