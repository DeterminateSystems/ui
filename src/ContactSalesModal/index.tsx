"use client";

import {
  useEffect,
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

/** What the reader sent, by field name, trimmed. */
export type ContactSalesValues = Record<string, string>;

/** The spam trap's own name, apart from a field a site calls `website`. */
const HONEYPOT = "contact-website";

/** By field name. A `Map`, so a field may have any name: `constructor`, even. */
type Errors = ReadonlyMap<string, string>;
type Status = "idle" | "submitting" | "success" | "error";

const EMAIL = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

interface Messages {
  required: (label: string) => string;
  email: string;
}

const checkField = (
  field: ContactSalesField,
  value: string,
  messages: Messages,
): string | undefined => {
  const trimmed = value.trim();
  if (!trimmed) {
    return field.required ? messages.required(field.label) : undefined;
  }
  if (field.type === "email" && !EMAIL.test(trimmed)) {
    return messages.email;
  }
  return field.validate?.(trimmed);
};

const checkAll = (
  fields: readonly ContactSalesField[],
  values: ContactSalesValues,
  messages: Messages,
): Errors => {
  const errors = new Map<string, string>();
  for (const field of fields) {
    const error = checkField(field, values[field.name] ?? "", messages);
    if (error) {
      errors.set(field.name, error);
    }
  }
  return errors;
};

const withError = (errors: Errors, name: string, error: string | undefined): Errors => {
  const next = new Map(errors);
  if (error === undefined) {
    next.delete(name);
  } else {
    next.set(name, error);
  }
  return next;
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
   * `honeypot` is empty unless a bot filled in the hidden field: drop those.
   * Throw an `Error` to show its message; resolve, and the reader sees
   * `successTitle`.
   */
  onSubmit: (values: ContactSalesValues, honeypot: string) => Promise<void>;

  fields: readonly ContactSalesField[];

  title: ReactNode;
  /** What happens next: who'll reply, and when. */
  description?: ReactNode;
  /** The thanks, once it's sent. */
  successTitle: ReactNode;
  successMessage?: ReactNode;

  /** Defaults to "Send". */
  submitLabel?: ReactNode;
  /** Defaults to "Sending…". */
  submittingLabel?: ReactNode;
  /** Closes the thanks. Defaults to "Done". */
  doneLabel?: ReactNode;
  /** For a required field left empty, from its label. Defaults to "Please enter your …". */
  requiredError?: (label: string) => string;
  /** Defaults to "That doesn't look like an email address". */
  emailError?: string;
  /** For a failure with no message of its own. Defaults to "Something went wrong." */
  failureMessage?: string;
  /** After a failure's message: another way to reach you. */
  errorHelp?: ReactNode;
  /** Under the form: privacy, and the spam check's terms. */
  smallPrint?: ReactNode;
  /** Opens on the thanks, as if just sent. */
  defaultSent?: boolean;
}

/**
 * A contact form in a modal, built from `Modal`, the labeled inputs, `Alert` and `Honeypot`. It
 * checks the fields, sends them with `onSubmit`, and thanks the reader, all in the site's own
 * words. A field's error appears in room kept for it, and a failure in the small print's place, so
 * the modal keeps its height. While it sends, it can't be closed.
 */
const ContactSalesModal: FC<ContactSalesModalProps> = ({
  open,
  onOpenChange,
  trigger,
  onSubmit,
  fields,
  title,
  description,
  successTitle,
  successMessage,
  submitLabel = "Send",
  submittingLabel = "Sending…",
  doneLabel = "Done",
  requiredError = (label) => `Please enter your ${label.toLowerCase()}`,
  emailError = "That doesn't look like an email address",
  failureMessage = "Something went wrong.",
  errorHelp,
  smallPrint,
  defaultSent = false,
}) => {
  const [ownOpen, setOwnOpen] = useState(false);
  const isOpen = open ?? ownOpen;
  const [values, setValues] = useState<ContactSalesValues>(() => blank(fields));
  const [errors, setErrors] = useState<Errors>(new Map());
  const [status, setStatus] = useState<Status>(defaultSent ? "success" : "idle");
  const [failure, setFailure] = useState("");
  const submitting = status === "submitting";
  const messages: Messages = { required: requiredError, email: emailError };

  const firstField = useRef<HTMLElement | null>(null);
  const noteRef = useRef<HTMLDivElement>(null);
  const controls = useRef<Record<string, HTMLElement | null>>({});

  const setOpen = (next: boolean) => {
    if (!next && submitting) {
      return;
    }
    setOwnOpen(next);
    onOpenChange?.(next);
  };

  // Once it's out of sight, so the form doesn't flash behind the thanks as it fades.
  const reset = () => {
    if (status === "success") {
      setValues(blank(fields));
      setErrors(new Map());
    }
    setStatus((current) => (current === "submitting" ? current : "idle"));
  };

  // On a small screen the form scrolls, and the failure is at its end.
  useEffect(() => {
    if (status === "error") {
      noteRef.current?.scrollIntoView({ block: "nearest" });
    }
  }, [status]);

  const submit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    if (submitting) {
      return;
    }
    const found = checkAll(fields, values, messages);
    setErrors(found);
    const firstError = fields.find((field) => found.has(field.name));
    if (firstError) {
      return controls.current[firstError.name]?.focus();
    }

    const honeypot = new FormData(event.currentTarget).get(HONEYPOT);
    setStatus("submitting");
    setFailure("");
    try {
      await onSubmit(
        Object.fromEntries(fields.map(({ name }) => [name, (values[name] ?? "").trim()])),
        typeof honeypot === "string" ? honeypot : "",
      );
      setStatus("success");
    } catch (error) {
      setStatus("error");
      setFailure(error instanceof Error && error.message ? error.message : failureMessage);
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
    <Modal
      open={isOpen}
      onOpenChange={setOpen}
      onOpenChangeComplete={(next) => {
        if (!next) {
          reset();
        }
      }}
      disablePointerDismissal={submitting}
    >
      {trigger ? <Modal.Trigger render={trigger} /> : null}
      <Modal.Content size="md" initialFocus={firstField}>
        {status === "success" ? (
          <>
            <Modal.Header icon={HiOutlineCheckCircle} tone="success">
              <Modal.Title>{successTitle}</Modal.Title>
              {successMessage ? <Modal.Description>{successMessage}</Modal.Description> : null}
            </Modal.Header>
            <Modal.Footer>
              <Modal.Close
                render={
                  <Button size="sm" autoFocus>
                    {doneLabel}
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
              {description ? <Modal.Description>{description}</Modal.Description> : null}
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
                  error: errors.get(field.name),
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
                    if (errors.has(field.name)) {
                      const error = checkField(field, value, messages);
                      setErrors((current) => withError(current, field.name, error));
                    }
                  },
                  onBlur: () => {
                    const value = values[field.name] ?? "";
                    // Passing through an empty field isn't a mistake yet; sending it is.
                    if (!canFail(field) || !value.trim()) {
                      return;
                    }
                    const error = checkField(field, value, messages);
                    setErrors((current) => withError(current, field.name, error));
                  },
                };
                return field.type === "textarea" ? (
                  <LabeledTextArea key={field.name} {...shared} />
                ) : (
                  <LabeledTextInput key={field.name} {...shared} type={field.type} />
                );
              })}
              <Honeypot name={HONEYPOT} />
              {note ? <div ref={noteRef}>{note}</div> : null}
            </Modal.Body>
            <Modal.Footer>
              <Button
                type="submit"
                variant="primary"
                size="sm"
                endIcon={<HiOutlinePaperAirplane />}
                disabled={submitting}
                focusableWhenDisabled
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
