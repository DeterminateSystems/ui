"use client";

import { Field } from "@base-ui/react/field";
import * as stylex from "@stylexjs/stylex";
import { useState, type FC, type FormEvent, type ReactNode } from "react";
import { HiCheckCircle, HiPaperAirplane } from "react-icons/hi2";

import BusyIcon from "../BusyIcon";
import Button from "../Button";
import { FieldText, labelStyle } from "../LabeledInput";
import { gaps } from "../theme/layout";
import { a11y, control, focusRing, transition } from "../theme/styles";
import { colors, fontSizes, media, radii, sizes, space } from "../theme/tokens.stylex";

const styles = stylex.create({
  form: {
    width: "100%",
    maxWidth: sizes.inlineForm,
  },
  root: {
    display: "flex",
    flexDirection: "column",
  },
  // As tall as the button beside it, with the same corners.
  input: {
    flexGrow: 1,
    minWidth: 0,
    boxSizing: "border-box",
    minHeight: sizes.control,
    paddingInline: space.sm,
    borderWidth: 1,
    borderStyle: "solid",
    borderRadius: radii.sm,
    borderColor: {
      default: colors.border,
      ":hover": colors.borderHover,
      ":focus-visible": colors.ring,
    },
    // White in light; a step up from the page in dark, not its black.
    backgroundColor: colors.card,
    // A phone zooms into anything smaller than 16px.
    fontSize: fontSizes.base,
    color: colors.foreground,
    "::placeholder": { color: colors.placeholder },
  },
  invalid: {
    borderColor: {
      default: colors.danger,
      ":hover": colors.danger,
      ":focus-visible": colors.danger,
    },
  },
  // Stacked on a phone, the button full width; side by side from `sm`,
  // stretched to one height, whichever is taller.
  row: {
    display: "flex",
    flexDirection: {
      default: "column",
      [media.sm]: "row",
    },
    alignItems: "stretch",
  },
  button: {
    display: "flex",
    flexDirection: "column",
    flexShrink: 0,
  },
  done: {
    display: "flex",
    alignItems: "center",
    margin: 0,
    fontSize: fontSizes.sm,
    color: colors.success,
  },
  doneIcon: {
    flexShrink: 0,
    width: sizes.iconSm,
    height: sizes.iconSm,
  },
});

type Status = "idle" | "busy" | "done" | "failed";

export interface InlineFormProps {
  /** Names the field. Shown above it, unless `hideLabel`. */
  label: ReactNode;
  /** Keep the label for screen readers only, where the placeholder and the button say enough. */
  hideLabel?: boolean;
  name: string;
  /** Defaults to `email`. */
  type?: "email" | "text" | "url" | "search";
  placeholder?: string;
  autoComplete?: string;
  /** The button's label: "Subscribe". */
  action: ReactNode;
  /** A line under the field. */
  help?: ReactNode;
  /**
   * Called with the value. Return a promise to show the button busy until
   * it settles, then `success`, or `failure` if it rejects.
   */
  onSubmit: (value: string) => void | Promise<void>;
  /** Told to screen readers while it sends. Defaults to "Sending…". */
  pending?: string;
  /** In place of `help`, once sent. Defaults to "Thanks!". */
  success?: ReactNode;
  /** Shown if sending fails. Defaults to "That didn't go through. Try again?". */
  failure?: ReactNode;
}

/** One field and its button, side by side: a sign-up, an invite. */
const InlineForm: FC<InlineFormProps> = ({
  label,
  hideLabel = false,
  name,
  type = "email",
  placeholder,
  autoComplete = type === "email" ? "email" : undefined,
  action,
  help,
  onSubmit,
  pending = "Sending…",
  success = "Thanks!",
  failure = "That didn't go through. Try again?",
}) => {
  const [value, setValue] = useState("");
  const [status, setStatus] = useState<Status>("idle");
  const failed = status === "failed";

  const submit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    if (status === "busy") {
      return;
    }
    setStatus("busy");
    try {
      await onSubmit(value);
      setValue("");
      setStatus("done");
    } catch {
      setStatus("failed");
    }
  };

  return (
    <form
      {...stylex.props(styles.form)}
      onSubmit={(event) => {
        submit(event).catch(() => undefined);
      }}
    >
      <Field.Root name={name} invalid={failed} {...stylex.props(styles.root, gaps.xs)}>
        <Field.Label {...stylex.props(labelStyle, hideLabel && a11y.visuallyHidden)}>
          {label}
        </Field.Label>
        <div {...stylex.props(styles.row, gaps.xs)}>
          <Field.Control
            type={type}
            required
            value={value}
            // Or what's typed while it sends would be cleared with it.
            readOnly={status === "busy"}
            placeholder={placeholder}
            autoComplete={autoComplete}
            onChange={(event) => {
              setValue(event.target.value);
              if (status !== "busy") {
                setStatus("idle");
              }
            }}
            {...stylex.props(
              control.reset,
              transition.colors,
              focusRing.offset,
              styles.input,
              failed && styles.invalid,
            )}
          />
          <span {...stylex.props(styles.button)}>
            <Button
              type="submit"
              variant="primary"
              shape="rounded"
              disabled={status === "busy"}
              focusableWhenDisabled
              endIcon={status === "busy" ? <BusyIcon size="text" /> : <HiPaperAirplane />}
            >
              {action}
            </Button>
          </span>
        </div>
        <div aria-live="polite">
          {status === "busy" ? <span {...stylex.props(a11y.visuallyHidden)}>{pending}</span> : null}
          {status === "done" ? (
            <p {...stylex.props(styles.done, gaps.xs)}>
              <HiCheckCircle aria-hidden="true" {...stylex.props(styles.doneIcon)} />
              {success}
            </p>
          ) : (
            <FieldText help={failed ? undefined : help} error={failed ? failure : undefined} />
          )}
        </div>
      </Field.Root>
    </form>
  );
};

export default InlineForm;
