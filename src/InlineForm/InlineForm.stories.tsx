import type { Meta, StoryObj } from "@storybook/react-vite";
import { expect, fn, userEvent, within } from "storybook/test";

import { withWidth } from "../stories";
import InlineForm from "./";

const meta = {
  title: "Molecules/InlineForm",
  component: InlineForm,
  args: {
    label: "Lorem ipsum, monthly",
    name: "email",
    placeholder: "you@example.com",
    action: "Dolor",
    help: "Sit amet, consectetur adipiscing elit.",
    onSubmit: fn(),
  },
  decorators: [withWidth("28rem")],
} satisfies Meta<typeof InlineForm>;

export default meta;
type Story = StoryObj<typeof meta>;

/** A label over the field, with its button beside it. */
export const Default: Story = {};

/** The label for screen readers only, where the placeholder and the button say enough. */
export const HiddenLabel: Story = {
  args: { hideLabel: true, help: undefined },
};

const sending: (() => void)[] = [];

/** Sent: the button is busy until the promise settles, then a thank-you. */
export const Sent: Story = {
  args: {
    success: "Thanks! Check your inbox.",
    onSubmit: fn(async () => {
      await new Promise<void>((resolve) => {
        sending.push(resolve);
      });
    }),
  },
  play: async ({ args, canvasElement }) => {
    const canvas = within(canvasElement);
    const input = canvas.getByRole("textbox", { name: "Lorem ipsum, monthly" });
    await userEvent.type(input, "lorem@example.com");
    await userEvent.click(canvas.getByRole("button", { name: /Dolor/ }));
    await expect(args.onSubmit).toHaveBeenCalledWith("lorem@example.com");
    const button = canvas.getByRole("button", { name: /Dolor/ });
    await expect(button).toHaveAttribute("aria-disabled", "true");
    await expect(button).toHaveFocus();
    await userEvent.type(input, "{Enter}");
    await expect(args.onSubmit).toHaveBeenCalledTimes(1);
    await expect(input).toHaveAttribute("readonly");
    await expect(canvas.getByText("Sending…").closest("[aria-hidden]")).toBeNull();
    sending.pop()?.();
    await expect(await canvas.findByText("Thanks! Check your inbox.")).toBeVisible();
    await expect(input).toHaveValue("");
    await expect(input).not.toHaveAttribute("readonly");
  },
};

/** A promise that rejects: the failure, and the field marked invalid. */
export const Failed: Story = {
  args: {
    onSubmit: fn(async () => {
      throw new Error("Lorem");
    }),
  },
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);
    const input = canvas.getByRole("textbox", { name: "Lorem ipsum, monthly" });
    await userEvent.type(input, "lorem@example.com");
    await userEvent.click(canvas.getByRole("button", { name: "Dolor" }));
    await expect(await canvas.findByText("That didn't go through. Try again?")).toBeVisible();
    await expect(input).toHaveAttribute("aria-invalid", "true");
    await expect(input).toHaveValue("lorem@example.com");
    await expect(canvas.queryByText("Sit amet, consectetur adipiscing elit.")).toBeNull();
  },
};
