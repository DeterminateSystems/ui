import { Field } from "@base-ui/react/field";
import * as stylex from "@stylexjs/stylex";
import type { ComponentPropsWithRef, FC, ReactNode } from "react";

import { FieldText, hasError, labelStyle } from "../LabeledInput";
import { gaps } from "../theme/layout";
import { control, focusRing, transition } from "../theme/styles";
import { colors, fontSizes, radii, sizes, space } from "../theme/tokens.stylex";

const styles = stylex.create({
  root: { display: "flex", flexDirection: "column" },
  input: {
    width: "100%",
    minHeight: sizes.input,
    paddingInline: space.sm,
    borderWidth: 1,
    borderStyle: "solid",
    borderColor: {
      default: colors.border,
      ":hover": colors.borderHover,
      ":focus-visible": colors.ring,
    },
    borderRadius: radii.md,
    // A phone zooms into anything smaller than 16px.
    fontSize: fontSizes.base,
    color: colors.foreground,
    "::placeholder": { color: colors.mutedForeground },
  },
  invalid: {
    borderColor: {
      default: colors.danger,
      ":hover": colors.danger,
      ":focus-visible": colors.danger,
    },
  },
  disabled: {
    cursor: "not-allowed",
    opacity: 0.6,
  },
});

export type LabeledTextInputProps = Omit<
  ComponentPropsWithRef<"input">,
  "type" | "className" | "style"
> & {
  /** The field's name, for the form, and for `register` from React Hook Form. */
  name: string;
  /** What to enter, over the input. */
  label: ReactNode;
  /** What's wrong with the value. Shown, and the input marked invalid. */
  error?: ReactNode;
  /** Help under the input: what it's for, or what it takes. */
  help?: ReactNode;
  /** The kind of text. Defaults to `text`. */
  type?: "text" | "email" | "url" | "search" | "tel" | "password";
};

/**
 * A text input with its label, and help or an error under it. Every other
 * prop goes to the `<input>`, so React Hook Form's `register` spreads onto
 * it as onto a plain one.
 */
const LabeledTextInput: FC<LabeledTextInputProps> = ({
  label,
  error,
  help,
  type = "text",
  disabled,
  ...props
}) => {
  const invalid = hasError(error);

  return (
    <Field.Root
      name={props.name}
      invalid={invalid}
      disabled={disabled}
      {...stylex.props(styles.root, gaps.xs)}
    >
      <Field.Label {...stylex.props(labelStyle)}>{label}</Field.Label>
      <Field.Control
        {...props}
        type={type}
        {...stylex.props(
          control.reset,
          transition.colors,
          focusRing.offset,
          styles.input,
          invalid && styles.invalid,
          disabled && styles.disabled,
        )}
      />
      <FieldText help={help} error={invalid ? error : undefined} />
    </Field.Root>
  );
};

export default LabeledTextInput;
