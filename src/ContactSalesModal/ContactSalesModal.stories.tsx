import type { Meta, StoryObj } from "@storybook/react-vite";
import { expect, fn, screen, waitFor } from "storybook/test";

import Button from "../Button";
import ContactSalesModal, { contactSalesFields } from "./";

const meta = {
  title: "Determinate/ContactSalesModal",
  component: ContactSalesModal,
  args: {
    trigger: <Button variant="primary">Contact sales</Button>,
    onSubmit: fn(() => new Promise<void>((done) => setTimeout(done, 400))),
    smallPrint:
      "We'll only use this to get back to you. This form is protected by reCAPTCHA.",
  },
  argTypes: { trigger: { control: false } },
} satisfies Meta<typeof ContactSalesModal>;

export default meta;
type Story = StoryObj<typeof meta>;

/** Filled in and sent: the reader is thanked. */
export const Default: Story = {
  play: async ({ args, canvas, userEvent }) => {
    await userEvent.click(
      canvas.getByRole("button", { name: "Contact sales" }),
    );
    const dialog = await screen.findByRole("dialog");
    await waitFor(() =>
      expect(screen.getByRole("textbox", { name: "Name" })).toHaveFocus(),
    );
    await userEvent.type(screen.getByRole("textbox", { name: "Name" }), "Ada");
    await userEvent.type(
      screen.getByRole("textbox", { name: "Work email" }),
      "ada@example.com",
    );
    await userEvent.click(screen.getByRole("button", { name: "Send" }));
    await expect(
      await screen.findByText("Thanks, we'll be in touch!"),
    ).toBeVisible();
    await expect(args.onSubmit).toHaveBeenCalledWith(
      expect.objectContaining({ name: "Ada", email: "ada@example.com" }),
    );
    await waitFor(() =>
      expect(screen.getByRole("button", { name: "Done" })).toHaveFocus(),
    );
    await expect(dialog).toBeVisible();
  },
};

/** Open, as a page shows it. */
export const Open: Story = {
  args: { open: true, trigger: undefined },
};

/** Sent without a name or email: each says what's missing, in room kept for it, and the first takes focus. */
export const Invalid: Story = {
  play: async ({ args, canvas, userEvent }) => {
    await userEvent.click(
      canvas.getByRole("button", { name: "Contact sales" }),
    );
    const email = await screen.findByRole("textbox", { name: "Work email" });
    const dialog = screen.getByRole("dialog");
    await waitFor(() => expect(dialog).toBeVisible());
    const height = dialog.offsetHeight;
    await userEvent.type(email, "ada@");
    await userEvent.click(screen.getByRole("button", { name: "Send" }));
    const name = screen.getByRole("textbox", { name: "Name" });
    await expect(name).toHaveAttribute("aria-invalid", "true");
    await expect(name).toHaveFocus();
    await expect(
      screen.getByText("That doesn't look like an email address"),
    ).toBeVisible();
    await expect(args.onSubmit).not.toHaveBeenCalled();
    await expect(Math.abs(dialog.offsetHeight - height)).toBeLessThanOrEqual(1);
  },
};

/** The send failed: its message, and another way to reach us, in the small print's place. */
export const Failure: Story = {
  args: {
    onSubmit: fn(() =>
      Promise.reject(new Error("We couldn't reach our server.")),
    ),
    errorHelp: "Try again, or email sales@determinate.systems.",
  },
  play: async ({ canvas, userEvent }) => {
    await userEvent.click(
      canvas.getByRole("button", { name: "Contact sales" }),
    );
    const name = await screen.findByRole("textbox", { name: "Name" });
    const dialog = screen.getByRole("dialog");
    await waitFor(() => expect(dialog).toBeVisible());
    const height = dialog.offsetHeight;
    await userEvent.type(name, "Ada");
    await userEvent.type(
      screen.getByRole("textbox", { name: "Work email" }),
      "ada@example.com",
    );
    await userEvent.click(screen.getByRole("button", { name: "Send" }));
    await expect(await screen.findByRole("alert")).toHaveTextContent(
      "We couldn't reach our server. Try again, or email sales@determinate.systems.",
    );
    await expect(Math.abs(dialog.offsetHeight - height)).toBeLessThanOrEqual(1);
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
  play: async ({ args, canvas, userEvent }) => {
    await userEvent.click(
      canvas.getByRole("button", { name: "Contact sales" }),
    );
    await userEvent.type(
      await screen.findByRole("textbox", { name: "Name" }),
      "Ada",
    );
    await userEvent.type(
      screen.getByRole("textbox", { name: "Work email" }),
      "ada@example.com",
    );
    await expect(
      screen.queryByRole("textbox", { name: "Company" }),
    ).not.toBeInTheDocument();
    await userEvent.click(screen.getByRole("button", { name: "Send" }));
    await expect(screen.getByRole("textbox", { name: "Role" })).toHaveFocus();
    await expect(screen.getByText("Please enter your role")).toBeVisible();
    await userEvent.type(screen.getByRole("textbox", { name: "Role" }), "CTO");
    await userEvent.click(screen.getByRole("button", { name: "Send" }));
    await expect(args.onSubmit).toHaveBeenCalledWith(
      expect.objectContaining({ role: "CTO", website: "" }),
    );
  },
};
