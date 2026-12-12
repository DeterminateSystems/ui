import { Field } from "@base-ui/react/field";
import * as stylex from "@stylexjs/stylex";
import type { FC, ReactNode } from "react";

import { colors, fontSizes, fontWeights } from "../theme/tokens.stylex";

/*
  What `LabeledTextInput` and `LabeledRadioInput` share: the label, the help
  under the control, and the error. On Base UI's Field, which ties each to
  the control for a screen reader. Not exported: the two fields are.
*/

const styles = stylex.create({
  label: {
    fontSize: fontSizes.sm,
    fontWeight: fontWeights.medium,
    color: colors.foreground,
  },
  help: {
    margin: 0,
    fontSize: fontSizes.sm,
    color: colors.mutedForeground,
  },
  error: {
    margin: 0,
    fontSize: fontSizes.sm,
    fontWeight: fontWeights.medium,
    color: colors.danger,
  },
});

/** The field's name, over its control. */
export const labelStyle = styles.label;

export interface FieldTextProps {
  /** Help under the control: what it's for, or what it takes. */
  help?: ReactNode;
  /** What's wrong with the value. Shown, and the control marked invalid. */
  error?: ReactNode;
}

/** Whether `error` says something. */
export const hasError = (error: ReactNode): boolean =>
  error !== undefined && error !== null && error !== false && error !== "";

/** The help and the error, under the control, the error first. */
export const FieldText: FC<FieldTextProps> = ({ help, error }) => (
  <>
    {hasError(error) && (
      // Shown whenever there's an error: the form library decides, not the
      // browser's own validation.
      <Field.Error match {...stylex.props(styles.error)}>
        {error}
      </Field.Error>
    )}
    {help !== undefined && (
      <Field.Description {...stylex.props(styles.help)}>
        {help}
      </Field.Description>
    )}
  </>
);
