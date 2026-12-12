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
  // A row: the radio, then its text, which may run to a few lines.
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
    // Level with the first line of text: the line's height, less its own.
    marginBlockStart: `calc((1lh - ${sizes.iconSm}) / 2)`,
    padding: 0,
    borderWidth: 1,
    borderStyle: "solid",
    borderColor: {
      default: colors.borderHover,
      ":hover": colors.mutedForeground,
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
  /** The value the form gets when it's chosen. */
  value: string;
  /** What it says beside the radio. */
  children: ReactNode;
}

/**
 * What `onChange` and `onBlur` get: the field's name and its value, as an
 * input's own events carry. Enough for React Hook Form's `register`, which
 * finds the field by `target.name`.
 */
export interface RadioInputEvent {
  target: { name: string; value: string };
  type: "change" | "blur";
}

export interface LabeledRadioInputProps {
  /** The field's name, for the form, and for `register` from React Hook Form. */
  name: string;
  /** The question the options answer, over them. */
  label: ReactNode;
  /** The choices, in order. */
  options: RadioOptionProps[];
  /** The value chosen to begin with. */
  selected?: string;
  /** What's wrong with the choice. Shown, and the group marked invalid. */
  error?: ReactNode;
  /** Help under the options. */
  help?: ReactNode;
  required?: boolean;
  disabled?: boolean;
  /** A choice is made. */
  onChange?: (event: RadioInputEvent) => void;
  /** Focus leaves the group: not as the arrow keys move between options. */
  onBlur?: (event: RadioInputEvent) => void;
  /** The group's hidden input, which holds the value: `register`'s ref. */
  ref?: Ref<HTMLInputElement>;
}

/**
 * A set of choices, one at a time, under a question: Base UI's radio group,
 * whose arrow keys move between them. Spread React Hook Form's `register`
 * onto it as onto an input.
 */
const LabeledRadioInput: FC<LabeledRadioInputProps> = ({
  name,
  label,
  options,
  selected,
  error,
  help,
  required,
  disabled,
  onChange,
  onBlur,
  ref,
}) => {
  const invalid = hasError(error);
  // The choice so far, for `onBlur`: the group keeps its own, uncontrolled.
  const [value, setValue] = useState(selected ?? "");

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
            defaultValue={selected}
            required={required}
            inputRef={ref}
            onValueChange={(next) => {
              setValue(String(next));
              onChange?.({
                target: { name, value: String(next) },
                type: "change",
              });
            }}
            onBlur={(event) => {
              if (event.currentTarget.contains(event.relatedTarget)) return;
              onBlur?.({ target: { name, value }, type: "blur" });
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
