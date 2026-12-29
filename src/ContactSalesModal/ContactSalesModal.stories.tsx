import type { Meta, StoryObj } from "@storybook/react-vite";
import { expect, fn, screen, waitFor } from "storybook/test";

import { phoneModes } from "../../.storybook/modes";
import Button from "../Button";
import ContactSalesModal, { contactSalesFields } from "./";

const meta = {
  title: "Organisms/ContactSalesModal",
  component: ContactSalesModal,
  args: {
    trigger: <Button variant="primary">Contact sales</Button>,
    onSubmit: fn(
      async () =>
        new Promise<void>((done) => {
          setTimeout(done, 400);
        }),
    ),
    smallPrint: "We'll only use this to get back to you. This form is protected by reCAPTCHA.",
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
    await userEvent.click(canvas.getByRole("button", { name: "Contact sales" }));
    await screen.findByRole("dialog");
    await waitFor(async () => expect(screen.getByRole("textbox", { name: "Name" })).toHaveFocus());
  },
};

/** Sent: the reader is thanked. */
export const Success: Story = {
  args: { open: true, trigger: undefined, defaultSent: true },
  play: async () => {
    await expect(await screen.findByText("Thanks, we'll be in touch!")).toBeVisible();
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
    await userEvent.click(canvas.getByRole("button", { name: "Contact sales" }));
    const email = await screen.findByRole("textbox", { name: "Work email" });
    const dialog = screen.getByRole("dialog");
    await waitFor(async () => expect(dialog).toBeVisible());
    const height = dialog.offsetHeight;
    await userEvent.type(email, "ada@");
    await userEvent.click(screen.getByRole("button", { name: "Send" }));
    const name = screen.getByRole("textbox", { name: "Name" });
    await expect(name).toHaveAttribute("aria-invalid", "true");
    await expect(name).toHaveFocus();
    await expect(screen.getByText("That doesn't look like an email address")).toBeVisible();
    await expect(args.onSubmit).not.toHaveBeenCalled();
    await expect(Math.abs(dialog.offsetHeight - height)).toBeLessThanOrEqual(1);
  },
};

/** The send failed: its message, and another way to reach us, in the small print's place. */
export const Failure: Story = {
  args: {
    onSubmit: fn(async () => Promise.reject(new Error("We couldn't reach our server."))),
    errorHelp: "Try again, or email sales@determinate.systems.",
  },
  play: async ({ args, canvas, userEvent }) => {
    await userEvent.click(canvas.getByRole("button", { name: "Contact sales" }));
    const name = await screen.findByRole("textbox", { name: "Name" });
    const dialog = screen.getByRole("dialog");
    await waitFor(async () => expect(dialog).toBeVisible());
    const height = dialog.offsetHeight;
    await userEvent.type(name, "Ada");
    await userEvent.type(screen.getByRole("textbox", { name: "Work email" }), "ada@example.com");
    await userEvent.click(screen.getByRole("button", { name: "Send" }));
    await expect(await screen.findByRole("alert")).toHaveTextContent(
      "We couldn't reach our server. Try again, or email sales@determinate.systems.",
    );
    await expect(Math.abs(dialog.offsetHeight - height)).toBeLessThanOrEqual(1);
    await expect(args.onSubmit).toHaveBeenCalledWith(
      expect.objectContaining({ name: "Ada", email: "ada@example.com" }),
      "",
    );
    await expect(screen.getByRole("button", { name: "Send" })).toHaveFocus();
  },
};

/** Fields of a site's own: the defaults with a required role, and no company. */
export const CustomFields: Story = {
  args: {
    title: "Talk to us about your team",
    fields: [
      ...contactSalesFields.filter((field) => field.name !== "company"),
      {
        name: "role",
        label: "Role",
        autoComplete: "organization-title",
        required: true,
      },
    ],
  },
  play: async ({ canvas, userEvent }) => {
    await userEvent.click(canvas.getByRole("button", { name: "Contact sales" }));
    await expect(await screen.findByRole("textbox", { name: "Role" })).toBeRequired();
    await expect(screen.queryByRole("textbox", { name: /Company/ })).not.toBeInTheDocument();
  },
};

/** On a phone, where the form scrolls: a failure at its end comes into view. */
export const PhoneFailure: Story = {
  ...Failure,
  globals: { viewport: { value: "mobile1" } },
  parameters: { chromatic: { modes: phoneModes } },
  play: async ({ canvas, userEvent }) => {
    await userEvent.click(canvas.getByRole("button", { name: "Contact sales" }));
    const name = await screen.findByRole("textbox", { name: "Name" });
    await waitFor(async () => expect(name).toHaveFocus());
    await userEvent.type(name, "Lorem");
    await userEvent.type(
      screen.getByRole("textbox", { name: "Work email" }),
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
      { name: "website", label: "Website", type: "url", required: true },
      // A name every object has already.
      { name: "constructor", label: "Lorem" },
    ],
  },
  play: async ({ args, canvas, userEvent }) => {
    await userEvent.click(canvas.getByRole("button", { name: "Contact sales" }));
    const website = await screen.findByRole("textbox", { name: "Website" });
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
    await expect(dialog).toHaveTextContent("Thanks, we'll be in touch!");
    await waitFor(async () => expect(dialog).not.toBeInTheDocument());
    await userEvent.click(canvas.getByRole("button", { name: "Contact sales" }));
    await expect(await screen.findByRole("textbox", { name: "Website" })).toHaveValue("");
  },
};
