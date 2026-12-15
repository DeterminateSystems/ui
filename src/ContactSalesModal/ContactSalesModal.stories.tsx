import type { Meta, StoryObj } from "@storybook/react-vite";
import { expect, fn, screen, waitFor } from "storybook/test";

import Button from "../Button";
import ContactModal from "./";

const meta = {
  title: "Components/ContactModal",
  component: ContactModal,
  args: {
    trigger: <Button variant="primary">Contact sales</Button>,
    onSubmit: fn(() => new Promise<void>((done) => setTimeout(done, 400))),
    smallPrint:
      "We'll only use this to get back to you. This form is protected by reCAPTCHA.",
  },
  argTypes: { trigger: { control: false } },
} satisfies Meta<typeof ContactModal>;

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

/** Sent without a name or email: each says what's missing, and the first takes focus. */
export const Invalid: Story = {
  play: async ({ args, canvas, userEvent }) => {
    await userEvent.click(
      canvas.getByRole("button", { name: "Contact sales" }),
    );
    await userEvent.type(
      await screen.findByRole("textbox", { name: "Work email" }),
      "ada@",
    );
    await userEvent.click(screen.getByRole("button", { name: "Send" }));
    const name = screen.getByRole("textbox", { name: "Name" });
    await expect(name).toHaveAttribute("aria-invalid", "true");
    await expect(name).toHaveFocus();
    await expect(
      screen.getByText("That doesn't look like an email address"),
    ).toBeVisible();
    await expect(args.onSubmit).not.toHaveBeenCalled();
  },
};

/** The send failed: its message, and another way to reach us. */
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
    await userEvent.type(
      await screen.findByRole("textbox", { name: "Name" }),
      "Ada",
    );
    await userEvent.type(
      screen.getByRole("textbox", { name: "Work email" }),
      "ada@example.com",
    );
    await userEvent.click(screen.getByRole("button", { name: "Send" }));
    await expect(await screen.findByRole("alert")).toHaveTextContent(
      "We couldn't reach our server. Try again, or email sales@determinate.systems.",
    );
  },
};
