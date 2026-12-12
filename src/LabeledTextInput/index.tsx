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
  name: string;
  label: ReactNode;
  /** Shown, and marks the input invalid. */
  error?: ReactNode;
  help?: ReactNode;
  /** Defaults to `text`. */
  type?: "text" | "email" | "url" | "search" | "tel" | "password";
};

/** A labeled text input. Other props go to the `<input>`, so `register` spreads onto it. */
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
