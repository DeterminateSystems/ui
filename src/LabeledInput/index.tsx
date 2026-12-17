import { Field } from "@base-ui/react/field";
import * as stylex from "@stylexjs/stylex";
import type { FC, ReactNode } from "react";

import { colors, fontSizes, fontWeights } from "../theme/tokens.stylex";

/* Shared by `LabeledTextInput` and `LabeledRadioInput`. Internal. */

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

export const labelStyle = styles.label;
export const helpStyle = styles.help;
export const errorStyle = styles.error;

export interface FieldTextProps {
  help?: ReactNode;
  /** Shown, and marks the control invalid. */
  error?: ReactNode;
}

export const hasError = (error: ReactNode): boolean =>
  error !== undefined && error !== null && error !== false && error !== "";

export const FieldText: FC<FieldTextProps> = ({ help, error }) => (
  <>
    {hasError(error) ? (
      // The form library decides, not the browser's validation.
      <Field.Error match {...stylex.props(styles.error)}>
        {error}
      </Field.Error>
    ) : null}
    {help === undefined ? null : (
      <Field.Description {...stylex.props(styles.help)}>{help}</Field.Description>
    )}
  </>
);
