"use client";

import {
  useRef,
  useState,
  type FC,
  type FormEvent,
  type ReactElement,
  type ReactNode,
} from "react";
import { HiOutlineCheckCircle, HiOutlinePaperAirplane } from "react-icons/hi2";

import Alert from "../Alert";
import Button from "../Button";
import Honeypot from "../Honeypot";
import LabeledTextArea from "../LabeledTextArea";
import LabeledTextInput from "../LabeledTextInput";
import Modal from "../Modal";

/** One of the form's fields. */
export interface ContactSalesField {
  name: string;
  label: string;
  /** `textarea` for several lines. Defaults to `text`. */
  type?: "text" | "email" | "url" | "tel" | "textarea";
  required?: boolean;
  autoComplete?: string;
  placeholder?: string;
  help?: ReactNode;
  /** An error for the value, or `undefined`, after `required` and an email's format pass. */
  validate?: (value: string) => string | undefined;
}

/** The fields every site uses today: name, work email, company and a message. */
export const contactSalesFields: readonly ContactSalesField[] = [
  { name: "name", label: "Name", autoComplete: "name", required: true },
  {
    name: "email",
    label: "Work email",
    type: "email",
    autoComplete: "email",
    required: true,
  },
  { name: "company", label: "Company", autoComplete: "organization" },
  {
    name: "message",
    label: "How can we help? (optional)",
    type: "textarea",
    placeholder:
      "Team size, what you're building with Nix, timelines, anything you'd like us to know.",
  },
];

/** What the reader sent, by field name, with the honeypot's `website`: drop anything that fills it. */
export type ContactSalesValues = Record<string, string>;

type Errors = Record<string, string>;
type Status = "idle" | "submitting" | "success" | "error";

const EMAIL = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

const checkField = (field: ContactSalesField, value: string): string | undefined => {
  const trimmed = value.trim();
  if (!trimmed) {
    return field.required ? `Please enter your ${field.label.toLowerCase()}` : undefined;
  }
  if (field.type === "email" && !EMAIL.test(trimmed)) {
    return "That doesn't look like an email address";
  }
  return field.validate?.(trimmed);
};

const checkAll = (fields: readonly ContactSalesField[], values: ContactSalesValues): Errors => {
  const errors: Errors = {};
  for (const field of fields) {
    const error = checkField(field, values[field.name] ?? "");
    if (error) {
      errors[field.name] = error;
    }
  }
  return errors;
};

const canFail = (field: ContactSalesField): boolean =>
  Boolean(field.required || field.type === "email" || field.validate);

const blank = (fields: readonly ContactSalesField[]): ContactSalesValues =>
  Object.fromEntries(fields.map((field) => [field.name, ""]));

export interface ContactSalesModalProps {
  /** Open it from anywhere on the page. Leave out with `trigger`. */
  open?: boolean;
  onOpenChange?: (open: boolean) => void;
  /** A button that opens it, for a page with one way in. */
  trigger?: ReactElement;

  /**
   * Sends the form, with whatever the site adds: context, a reCAPTCHA token.
   * Throw an `Error` to show its message; resolve, and the reader sees
   * `successTitle`.
   */
  onSubmit: (values: ContactSalesValues) => Promise<void>;

  /** Defaults to {@link contactSalesFields}. */
  fields?: readonly ContactSalesField[];

  title?: ReactNode;
  /** What happens next: who'll reply, and when. */
  description?: ReactNode;
  submitLabel?: ReactNode;
  submittingLabel?: ReactNode;
  successTitle?: ReactNode;
  successMessage?: ReactNode;
  /** After a failure's message: another way to reach you. */
  errorHelp?: ReactNode;
  /** Under the form: privacy, and the spam check's terms. */
  smallPrint?: ReactNode;
  /** Opens on the thanks, as if just sent. */
  defaultSent?: boolean;
}

/**
 * A contact form in a modal, built from `Modal`, the labeled inputs, `Alert`
 * and `Honeypot`. It checks the fields, sends them with `onSubmit`, and
 * thanks the reader. A field's error appears in room kept for it, and a
 * failure in the small print's place, so the modal keeps its height. While
 * it sends, it can't be closed.
 */
const ContactSalesModal: FC<ContactSalesModalProps> = ({
  open,
  onOpenChange,
  trigger,
  onSubmit,
  fields = contactSalesFields,
  title = "Contact sales",
  description = "Tell us a little about yourself and we'll follow up, usually within one business day.",
  submitLabel = "Send",
  submittingLabel = "Sending…",
  successTitle = "Thanks, we'll be in touch!",
  successMessage = "Your message is on its way. Expect a reply within one business day.",
  errorHelp,
  smallPrint,
  defaultSent = false,
}) => {
  const [ownOpen, setOwnOpen] = useState(false);
  const isOpen = open ?? ownOpen;
  const [values, setValues] = useState<ContactSalesValues>(() => blank(fields));
  const [errors, setErrors] = useState<Errors>({});
  const [status, setStatus] = useState<Status>(defaultSent ? "success" : "idle");
  const [failure, setFailure] = useState("");
  const submitting = status === "submitting";

  const firstField = useRef<HTMLElement | null>(null);
  const controls = useRef<Record<string, HTMLElement | null>>({});

  const setOpen = (next: boolean) => {
    if (!next && submitting) {
      return;
    }
    if (!next) {
      if (status === "success") {
        setValues(blank(fields));
        setErrors({});
      }
      setStatus("idle");
    }
    setOwnOpen(next);
    onOpenChange?.(next);
  };

  const submit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    if (submitting) {
      return;
    }
    const found = checkAll(fields, values);
    setErrors(found);
    const firstError = fields.find((field) => field.name in found);
    if (firstError) {
      return controls.current[firstError.name]?.focus();
    }

    const honeypot = new FormData(event.currentTarget).get("website");
    setStatus("submitting");
    setFailure("");
    try {
      await onSubmit({
        ...values,
        website: typeof honeypot === "string" ? honeypot : "",
      });
      setStatus("success");
    } catch (error) {
      setStatus("error");
      setFailure(error instanceof Error && error.message ? error.message : "Something went wrong.");
    }
  };

  let note: ReactNode = null;
  if (status === "error") {
    note = (
      <Alert>
        {failure} {errorHelp}
      </Alert>
    );
  } else if (smallPrint) {
    note = <Modal.Note>{smallPrint}</Modal.Note>;
  }

  return (
    <Modal open={isOpen} onOpenChange={setOpen} disablePointerDismissal={submitting}>
      {trigger ? <Modal.Trigger render={trigger} /> : null}
      <Modal.Content size="md" initialFocus={firstField}>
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
          <Modal.Form
            onSubmit={(event) => {
              submit(event).catch(() => undefined);
            }}
          >
            <Modal.Header>
              <Modal.Title>{title}</Modal.Title>
              <Modal.Description>{description}</Modal.Description>
            </Modal.Header>
            <Modal.Body>
              {fields.map((field, index) => {
                const shared = {
                  name: field.name,
                  label: field.label,
                  value: values[field.name] ?? "",
                  required: field.required,
                  autoComplete: field.autoComplete,
                  placeholder: field.placeholder,
                  help: field.help,
                  error: errors[field.name],
                  reserveError: canFail(field),
                  ref: (element: HTMLInputElement | HTMLTextAreaElement | null) => {
                    controls.current[field.name] = element;
                    if (index === 0) {
                      firstField.current = element;
                    }
                  },
                  onChange: (event: { currentTarget: { value: string } }) => {
                    const { value } = event.currentTarget;
                    setValues((current) => ({
                      ...current,
                      [field.name]: value,
                    }));
                    if (field.name in errors) {
                      const error = checkField(field, value);
                      setErrors(({ [field.name]: _, ...rest }) =>
                        error ? { ...rest, [field.name]: error } : rest,
                      );
                    }
                  },
                  onBlur: () => {
                    if (!canFail(field)) {
                      return;
                    }
                    const error = checkField(field, values[field.name] ?? "");
                    setErrors(({ [field.name]: _, ...rest }) =>
                      error ? { ...rest, [field.name]: error } : rest,
                    );
                  },
                };
                return field.type === "textarea" ? (
                  <LabeledTextArea key={field.name} {...shared} />
                ) : (
                  <LabeledTextInput key={field.name} {...shared} type={field.type} />
                );
              })}
              <Honeypot />
              {note}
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
          </Modal.Form>
        )}
      </Modal.Content>
    </Modal>
  );
};

export default ContactSalesModal;
