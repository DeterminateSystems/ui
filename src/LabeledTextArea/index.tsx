import { Field } from "@base-ui/react/field";
import * as stylex from "@stylexjs/stylex";
import type { ComponentPropsWithRef, FC, ReactNode } from "react";

import { FieldText, hasError, labelStyle, textControl } from "../LabeledInput";
import { gaps } from "../theme/layout";
import { control, focusRing, transition } from "../theme/styles";

export type LabeledTextAreaProps = Omit<
  ComponentPropsWithRef<"textarea">,
  "className" | "style"
> & {
  name: string;
  label: ReactNode;
  /** Shown, and marks the text area invalid. */
  error?: ReactNode;
  help?: ReactNode;
  /** Keeps a line for `error`, so one appearing doesn't move what's below. */
  reserveError?: boolean;
};

/** A labeled text area, for several lines. Other props go to the `<textarea>`. */
const LabeledTextArea: FC<LabeledTextAreaProps> = ({
  label,
  error,
  help,
  reserveError,
  disabled,
  id,
  "aria-describedby": describedBy,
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
        id={id}
        aria-describedby={describedBy}
        render={
          <textarea
            {...props}
            {...stylex.props(
              control.reset,
              transition.colors,
              focusRing.offset,
              textControl.input,
              textControl.area,
              invalid ? textControl.invalid : null,
              disabled ? textControl.disabled : null,
            )}
          />
        }
      />
      <FieldText help={help} error={invalid ? error : undefined} reserveError={reserveError} />
    </Field.Root>
  );
};

export default LabeledTextArea;
