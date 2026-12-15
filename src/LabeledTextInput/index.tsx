import { Field } from "@base-ui/react/field";
import * as stylex from "@stylexjs/stylex";
import type { ComponentPropsWithRef, FC, ReactNode } from "react";

import { FieldText, hasError, labelStyle, textControl } from "../LabeledInput";
import { gaps } from "../theme/layout";
import { control, focusRing, transition } from "../theme/styles";

export type LabeledTextInputProps = Omit<
  ComponentPropsWithRef<"input">,
  "type" | "className" | "style"
> & {
  name: string;
  label: ReactNode;
  /** Shown, and marks the input invalid. */
  error?: ReactNode;
  help?: ReactNode;
  /** Keeps a line for `error`, so one appearing doesn't move what's below. */
  reserveError?: boolean;
  /** Defaults to `text`. */
  type?: "text" | "email" | "url" | "search" | "tel" | "password";
};

/** A labeled text input. Other props go to the `<input>`, so `register` spreads onto it. */
const LabeledTextInput: FC<LabeledTextInputProps> = ({
  label,
  error,
  help,
  reserveError,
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
      {...stylex.props(textControl.root, gaps.xs)}
    >
      <Field.Label {...stylex.props(labelStyle)}>{label}</Field.Label>
      <Field.Control
        {...props}
        type={type}
        {...stylex.props(
          control.reset,
          transition.colors,
          focusRing.offset,
          textControl.input,
          invalid ? textControl.invalid : null,
          disabled ? textControl.disabled : null,
        )}
      />
      <FieldText
        help={help}
        error={invalid ? error : undefined}
        reserveError={reserveError}
      />
    </Field.Root>
  );
};

export default LabeledTextInput;
