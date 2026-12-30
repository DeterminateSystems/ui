import type { Meta, StoryObj } from "@storybook/react-vite";
import { expect, fn, screen, waitFor } from "storybook/test";

import { phoneModes } from "../../.storybook/modes";
import Button from "../Button";
import ContactSalesModal, { type ContactSalesField } from "./";

const fields: ContactSalesField[] = [
  { name: "name", label: "Lorem", autoComplete: "name", required: true },
  { name: "email", label: "Ipsum dolor", type: "email", autoComplete: "email", required: true },
  { name: "company", label: "Sit amet (optional)", autoComplete: "organization" },
  {
    name: "message",
    label: "Consectetur adipiscing? (optional)",
    type: "textarea",
    placeholder: "Sed do eiusmod, tempor incididunt ut labore, et dolore magna aliqua.",
  },
];

const meta = {
  title: "Organisms/ContactSalesModal",
  component: ContactSalesModal,
  args: {
    trigger: <Button variant="primary">Lorem ipsum</Button>,
    onSubmit: fn(
      async () =>
        new Promise<void>((done) => {
          setTimeout(done, 400);
        }),
    ),
    fields,
    title: "Lorem ipsum",
    description: "Dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt.",
    successTitle: "Ut enim ad minim!",
    successMessage: "Quis nostrud exercitation ullamco laboris nisi ut aliquip.",
    smallPrint:
      "Duis aute irure dolor in reprehenderit in voluptate velit esse cillum dolore eu fugiat nulla pariatur.",
  },
  argTypes: { trigger: { control: false } },
} satisfies Meta<typeof ContactSalesModal>;

export default meta;
type Story = StoryObj<typeof meta>;

/** Opened from its trigger, with the first field focused. */
export const Default: Story = {
  // It looks like the open one, below.
  parameters: { chromatic: { disableSnapshot: true } },
  play: async ({ canvas, userEvent }) => {
    await userEvent.click(canvas.getByRole("button", { name: "Lorem ipsum" }));
    await screen.findByRole("dialog");
    await waitFor(async () => expect(screen.getByRole("textbox", { name: "Lorem" })).toHaveFocus());
  },
};

/** Sent: the reader is thanked. */
export const Success: Story = {
  args: { open: true, trigger: undefined, defaultSent: true },
  play: async () => {
    await expect(await screen.findByText("Ut enim ad minim!")).toBeVisible();
    await waitFor(async () => expect(screen.getByRole("button", { name: "Done" })).toHaveFocus());
  },
};

/** Open, as a page shows it. */
export const Open: Story = {
  args: { open: true, trigger: undefined },
};

/**
 * Sent without a name or email: each says what's missing, in room kept for it, and the first takes
 * focus.
 */
export const Invalid: Story = {
  play: async ({ args, canvas, userEvent }) => {
    await userEvent.click(canvas.getByRole("button", { name: "Lorem ipsum" }));
    const email = await screen.findByRole("textbox", { name: "Ipsum dolor" });
    const dialog = screen.getByRole("dialog");
    await waitFor(async () => expect(dialog).toBeVisible());
    const height = dialog.offsetHeight;
    await userEvent.type(email, "lorem@");
    await userEvent.click(screen.getByRole("button", { name: "Send" }));
    const name = screen.getByRole("textbox", { name: "Lorem" });
    await expect(name).toHaveAttribute("aria-invalid", "true");
    await expect(name).toHaveFocus();
    await expect(screen.getByText("That doesn't look like an email address")).toBeVisible();
    await expect(args.onSubmit).not.toHaveBeenCalled();
    await expect(Math.abs(dialog.offsetHeight - height)).toBeLessThanOrEqual(1);
  },
};

/** The send failed: its message, and another way to get in touch, in the small print's place. */
export const Failure: Story = {
  args: {
    onSubmit: fn(async () => Promise.reject(new Error("Excepteur sint occaecat."))),
    errorHelp: "Cupidatat non proident, sunt in culpa.",
  },
  play: async ({ args, canvas, userEvent }) => {
    await userEvent.click(canvas.getByRole("button", { name: "Lorem ipsum" }));
    const name = await screen.findByRole("textbox", { name: "Lorem" });
    const dialog = screen.getByRole("dialog");
    await waitFor(async () => expect(dialog).toBeVisible());
    const height = dialog.offsetHeight;
    await userEvent.type(name, "Lorem");
    await userEvent.type(screen.getByRole("textbox", { name: "Ipsum dolor" }), "lorem@example.com");
    await userEvent.click(screen.getByRole("button", { name: "Send" }));
    await expect(await screen.findByRole("alert")).toHaveTextContent(
      "Excepteur sint occaecat. Cupidatat non proident, sunt in culpa.",
    );
    await expect(Math.abs(dialog.offsetHeight - height)).toBeLessThanOrEqual(1);
    await expect(args.onSubmit).toHaveBeenCalledWith(
      expect.objectContaining({ name: "Lorem", email: "lorem@example.com" }),
      "",
    );
    await expect(screen.getByRole("button", { name: "Send" })).toHaveFocus();
  },
};

/** Fields, buttons and errors in a site's own words, with no description. */
export const CustomFields: Story = {
  args: {
    description: undefined,
    fields: [
      { name: "role", label: "Veniam", required: true },
      { name: "email", label: "Nostrud", type: "email" },
    ],
    submitLabel: "Aliqua",
    requiredError: (label) => `${label} deserunt mollit.`,
    emailError: "Anim id est laborum.",
  },
  play: async ({ canvas, userEvent }) => {
    await userEvent.click(canvas.getByRole("button", { name: "Lorem ipsum" }));
    const role = await screen.findByRole("textbox", { name: "Veniam" });
    await waitFor(async () => expect(role).toHaveFocus());
    await waitFor(async () => expect(screen.getByRole("dialog")).toBeVisible());
    await userEvent.type(screen.getByRole("textbox", { name: "Nostrud" }), "lorem@");
    await userEvent.click(screen.getByRole("button", { name: "Aliqua" }));
    await expect(screen.getByText("Veniam deserunt mollit.")).toBeVisible();
    await expect(screen.getByText("Anim id est laborum.")).toBeVisible();
    await expect(screen.getByRole("dialog")).not.toHaveAccessibleDescription();
  },
};

/** On a phone, where the form scrolls: a failure at its end comes into view. */
export const PhoneFailure: Story = {
  ...Failure,
  globals: { viewport: { value: "mobile1" } },
  parameters: { chromatic: { modes: phoneModes } },
  play: async ({ canvas, userEvent }) => {
    await userEvent.click(canvas.getByRole("button", { name: "Lorem ipsum" }));
    const name = await screen.findByRole("textbox", { name: "Lorem" });
    await waitFor(async () => expect(name).toHaveFocus());
    await userEvent.type(name, "Lorem");
    await userEvent.type(
      screen.getByRole("textbox", { name: "Ipsum dolor" }),
      "lorem@example.com{Control>}{Enter}{/Control}",
    );
    const alert = await screen.findByRole("alert");
    await waitFor(async () => {
      const send = screen.getByRole("button", { name: "Send" }).getBoundingClientRect();
      await expect(alert.getBoundingClientRect().bottom).toBeLessThanOrEqual(send.top);
    });
  },
};

/** A site's own `website` field is sent as typed, apart from the honeypot, and trimmed. */
export const WebsiteField: Story = {
  tags: ["!dev"],
  parameters: { chromatic: { disableSnapshot: true } },
  args: {
    fields: [
      { name: "website", label: "Amet", type: "url", required: true },
      // A name every object has already.
      { name: "constructor", label: "Lorem" },
    ],
  },
  play: async ({ args, canvas, userEvent }) => {
    await userEvent.click(canvas.getByRole("button", { name: "Lorem ipsum" }));
    const website = await screen.findByRole("textbox", { name: "Amet" });
    await waitFor(async () => expect(website).toHaveFocus());

    // Leaving it empty isn't an error until it's sent.
    await userEvent.tab();
    await expect(website).not.toHaveAttribute("aria-invalid", "true");

    await userEvent.type(website, "https://example.com");
    await userEvent.click(screen.getByRole("textbox", { name: "Lorem" }));
    await userEvent.paste(" Ipsum ");
    await expect(screen.getByRole("dialog")).toHaveAttribute("data-open");
    await userEvent.click(screen.getByRole("button", { name: "Send" }));
    await waitFor(async () =>
      expect(args.onSubmit).toHaveBeenCalledWith(
        { website: "https://example.com", constructor: "Ipsum" },
        "",
      ),
    );
    // Sending, it can't be closed, and the button keeps focus.
    await expect(screen.getByRole("button", { name: "Sending…" })).toHaveFocus();
    await userEvent.keyboard("{Escape}");

    // The thanks stay until it's closed, and the next time it's a blank form.
    const done = await screen.findByRole("button", { name: "Done" });
    const dialog = screen.getByRole("dialog");
    await userEvent.click(done);
    await expect(dialog).toHaveTextContent("Ut enim ad minim!");
    await waitFor(async () => expect(dialog).not.toBeInTheDocument());
    await userEvent.click(canvas.getByRole("button", { name: "Lorem ipsum" }));
    await expect(await screen.findByRole("textbox", { name: "Amet" })).toHaveValue("");
  },
};
