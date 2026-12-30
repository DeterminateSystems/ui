import { Field } from "@base-ui/react/field";
import * as stylex from "@stylexjs/stylex";
import type { FC, ReactNode } from "react";

import {
  colors,
  fontSizes,
  fontWeights,
  lineHeights,
  radii,
  sizes,
  space,
} from "../theme/tokens.stylex";

/* Shared by the labeled controls. Internal. */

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
  reserved: { minHeight: "1lh" },
});

export const labelStyle = styles.label;
export const helpStyle = styles.help;
export const errorStyle = styles.error;

/** A text control's look: `LabeledTextInput`'s and `LabeledTextArea`'s. */
export const textControl = stylex.create({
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
    // The focus ring covers the border, so focus shows one ring, not two.
    outlineOffset: -1,
    // A phone zooms into anything smaller than 16px.
    fontSize: fontSizes.base,
    color: colors.foreground,
    "::placeholder": { color: colors.placeholder },
  },
  /** Several lines: room for them, and a drag to make more. */
  area: {
    minHeight: sizes.textArea,
    paddingBlock: space.xs,
    lineHeight: lineHeights.normal,
    resize: "vertical",
  },
  invalid: {
    borderColor: {
      default: colors.danger,
      ":hover": colors.danger,
      ":focus-visible": colors.danger,
    },
    outlineColor: colors.danger,
  },
  disabled: {
    cursor: "not-allowed",
    opacity: 0.6,
  },
});

export interface FieldTextProps {
  help?: ReactNode;
  /** Shown, and marks the control invalid. */
  error?: ReactNode;
  /** Keeps a line for the error, so one appearing doesn't move what's below. */
  reserveError?: boolean;
}

export const hasError = (error: ReactNode): boolean =>
  error !== undefined && error !== null && error !== false && error !== "";

export const FieldText: FC<FieldTextProps> = ({ help, error, reserveError }) => {
  let errorLine: ReactNode = null;
  if (hasError(error)) {
    // The form library decides, not the browser's validation.
    errorLine = (
      <Field.Error match {...stylex.props(styles.error, reserveError ? styles.reserved : null)}>
        {error}
      </Field.Error>
    );
  } else if (reserveError) {
    errorLine = <p aria-hidden="true" {...stylex.props(styles.error, styles.reserved)} />;
  }
  return (
    <>
      {errorLine}
      {help === undefined ? null : (
        <Field.Description {...stylex.props(styles.help)}>{help}</Field.Description>
      )}
    </>
  );
};
