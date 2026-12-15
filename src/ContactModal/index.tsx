"use client";

import * as stylex from "@stylexjs/stylex";
import {
  useRef,
  useState,
  type FC,
  type FormEvent,
  type KeyboardEvent,
  type ReactElement,
  type ReactNode,
} from "react";
import {
  HiOutlineCheckCircle,
  HiOutlineExclamationTriangle,
  HiOutlinePaperAirplane,
} from "react-icons/hi2";

import Button from "../Button";
import Group from "../Group";
import LabeledTextArea from "../LabeledTextArea";
import LabeledTextInput from "../LabeledTextInput";
import Modal from "../Modal";
import { a11y } from "../theme/styles";
import {
  colors,
  fontSizes,
  fontWeights,
  lineHeights,
  sizes,
} from "../theme/tokens.stylex";

const styles = stylex.create({
  // The form wraps the body and the footer without boxing them.
  form: { display: "contents" },
  alert: {
    margin: 0,
    fontSize: fontSizes.sm,
    fontWeight: fontWeights.medium,
    lineHeight: lineHeights.normal,
    color: colors.danger,
  },
  alertIcon: {
    flexShrink: 0,
    width: sizes.iconMd,
    height: sizes.iconMd,
  },
  smallPrint: {
    margin: 0,
    fontSize: fontSizes.xs,
    lineHeight: lineHeights.normal,
    color: colors.mutedForeground,
  },
});

/** What the reader sent. `website` is a trap for bots: drop anything that fills it. */
export interface ContactValues {
  name: string;
  email: string;
  company: string;
  message: string;
  website: string;
}

type Field = "name" | "email";
type Status = "idle" | "submitting" | "success" | "error";

const blank: ContactValues = {
  name: "",
  email: "",
  company: "",
  message: "",
  website: "",
};

const check = (values: ContactValues): Partial<Record<Field, string>> => {
  const errors: Partial<Record<Field, string>> = {};
  if (!values.name.trim()) errors.name = "Please enter your name";
  const email = values.email.trim();
  if (!email) errors.email = "Please enter your email";
  else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email))
    errors.email = "That doesn't look like an email address";
  return errors;
};

export interface ContactModalProps {
  /** Open it from anywhere on the page. Leave out with `trigger`. */
  open?: boolean;
  onOpenChange?: (open: boolean) => void;
  /** A button that opens it, for a page with one way in. */
  trigger?: ReactElement;

  /**
   * Sends the form. Throw an `Error` to show its message; resolve, and the
   * reader sees `successTitle`.
   */
  onSubmit: (values: ContactValues) => Promise<void>;

  title?: ReactNode;
  /** What happens next: who'll reply, and when. */
  description?: ReactNode;
  messageLabel?: ReactNode;
  messagePlaceholder?: string;
  submitLabel?: ReactNode;
  submittingLabel?: ReactNode;
  successTitle?: ReactNode;
  successMessage?: ReactNode;
  /** After a failure's message: another way to reach you. */
  errorHelp?: ReactNode;
  /** Under the form: privacy, and the spam check's terms. */
  smallPrint?: ReactNode;
}

/**
 * A contact form in a modal: name, work email, company and a message. It
 * checks the fields, sends them with `onSubmit`, and thanks the reader.
 * While it sends, it can't be closed.
 */
const ContactModal: FC<ContactModalProps> = ({
  open,
  onOpenChange,
  trigger,
  onSubmit,
  title = "Contact sales",
  description = "Tell us a little about yourself and we'll follow up, usually within one business day.",
  messageLabel = "How can we help? (optional)",
  messagePlaceholder = "Team size, what you're building with Nix, timelines, anything that helps us help you.",
  submitLabel = "Send",
  submittingLabel = "Sending…",
  successTitle = "Thanks, we'll be in touch!",
  successMessage = "Your message is on its way. Expect a reply within one business day.",
  errorHelp,
  smallPrint,
}) => {
  const [ownOpen, setOwnOpen] = useState(false);
  const isOpen = open ?? ownOpen;
  const [values, setValues] = useState<ContactValues>(blank);
  const [errors, setErrors] = useState<Partial<Record<Field, string>>>({});
  const [status, setStatus] = useState<Status>("idle");
  const [failure, setFailure] = useState("");
  const submitting = status === "submitting";

  const firstField = useRef<HTMLInputElement>(null);
  const emailField = useRef<HTMLInputElement>(null);

  const setOpen = (next: boolean) => {
    if (!next && submitting) return;
    if (!next) {
      if (status === "success") {
        setValues(blank);
        setErrors({});
      }
      if (status !== "submitting") setStatus("idle");
    }
    setOwnOpen(next);
    onOpenChange?.(next);
  };

  const field = (name: keyof ContactValues) => ({
    name,
    value: values[name],
    onChange: (event: { currentTarget: { value: string } }) => {
      const next = { ...values, [name]: event.currentTarget.value };
      setValues(next);
      if (name in errors) setErrors(check(next));
    },
  });

  const blur = (name: Field) => () => {
    const found = check(values)[name];
    setErrors((current) => {
      const { [name]: _, ...rest } = current;
      return found ? { ...rest, [name]: found } : rest;
    });
  };

  const submit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    if (submitting) return;
    const found = check(values);
    setErrors(found);
    if (found.name) return firstField.current?.focus();
    if (found.email) return emailField.current?.focus();

    setStatus("submitting");
    setFailure("");
    try {
      await onSubmit(values);
      setStatus("success");
    } catch (error) {
      setStatus("error");
      setFailure(
        error instanceof Error && error.message
          ? error.message
          : "Something went wrong.",
      );
    }
  };

  // ⌘↵ or Ctrl+↵ sends from anywhere in the form, the message included.
  const sendShortcut = (event: KeyboardEvent<HTMLFormElement>) => {
    if (event.key === "Enter" && (event.metaKey || event.ctrlKey)) {
      event.preventDefault();
      event.currentTarget.requestSubmit();
    }
  };

  return (
    <Modal
      open={isOpen}
      onOpenChange={setOpen}
      disablePointerDismissal={submitting}
    >
      {trigger ? <Modal.Trigger render={trigger} /> : null}
      <Modal.Content size="sm" initialFocus={firstField}>
        {status === "success" ? (
          <>
            <Modal.Header icon={HiOutlineCheckCircle} tone="success">
              <Modal.Title>{successTitle}</Modal.Title>
              <Modal.Description>{successMessage}</Modal.Description>
            </Modal.Header>
            <Modal.Footer>
              <Modal.Close
                render={
                  <Button size="sm" autoFocus>
                    Done
                  </Button>
                }
              />
            </Modal.Footer>
          </>
        ) : (
          <form
            noValidate
            onSubmit={submit}
            onKeyDown={sendShortcut}
            {...stylex.props(styles.form)}
          >
            <Modal.Header>
              <Modal.Title>{title}</Modal.Title>
              <Modal.Description>{description}</Modal.Description>
            </Modal.Header>
            <Modal.Body>
              <LabeledTextInput
                {...field("name")}
                ref={firstField}
                label="Name"
                autoComplete="name"
                required
                onBlur={blur("name")}
                error={errors.name}
              />
              <LabeledTextInput
                {...field("email")}
                ref={emailField}
                label="Work email"
                type="email"
                autoComplete="email"
                required
                onBlur={blur("email")}
                error={errors.email}
              />
              <LabeledTextInput
                {...field("company")}
                label="Company"
                autoComplete="organization"
              />
              <LabeledTextArea
                {...field("message")}
                label={messageLabel}
                placeholder={messagePlaceholder}
              />
              <div aria-hidden="true" {...stylex.props(a11y.visuallyHidden)}>
                <LabeledTextInput
                  {...field("website")}
                  label="Website"
                  tabIndex={-1}
                  autoComplete="off"
                />
              </div>
              {status === "error" ? (
                <Group gap="xs" align="start" wrap={false}>
                  <HiOutlineExclamationTriangle
                    aria-hidden="true"
                    {...stylex.props(styles.alert, styles.alertIcon)}
                  />
                  <p role="alert" {...stylex.props(styles.alert)}>
                    {failure} {errorHelp}
                  </p>
                </Group>
              ) : null}
              {smallPrint ? (
                <p {...stylex.props(styles.smallPrint)}>{smallPrint}</p>
              ) : null}
            </Modal.Body>
            <Modal.Footer>
              <Button
                type="submit"
                variant="primary"
                size="sm"
                endIcon={<HiOutlinePaperAirplane />}
                disabled={submitting}
                aria-busy={submitting || undefined}
              >
                {submitting ? submittingLabel : submitLabel}
              </Button>
            </Modal.Footer>
          </form>
        )}
      </Modal.Content>
    </Modal>
  );
};

export default ContactModal;
