import type { Meta, StoryObj } from "@storybook/react-vite";
import { expect } from "storybook/test";

import { withWidth } from "../stories";
import LabeledTextInput from "./";

const meta = {
  title: "Components/LabeledTextInput",
  component: LabeledTextInput,
  args: { name: "name", label: "Organization name" },
  decorators: [withWidth("24rem")],
} satisfies Meta<typeof LabeledTextInput>;

export default meta;
type Story = StoryObj<typeof meta>;

/** A label over the input. */
export const Default: Story = {
  play: async ({ canvas, userEvent }) => {
    const input = canvas.getByRole("textbox", { name: "Organization name" });
    await userEvent.type(input, "determinatesystems");
    await expect(input).toHaveValue("determinatesystems");
  },
};

/** Help under the input, which a screen reader reads with it. */
export const WithHelp: Story = {
  args: {
    help: "Your organization name will be part of flake URLs and can't be changed.",
  },
  play: async ({ canvas }) => {
    await expect(
      canvas.getByRole("textbox", { name: "Organization name" }),
    ).toHaveAccessibleDescription(
      "Your organization name will be part of flake URLs and can't be changed.",
    );
  },
};

/** An error: shown under the input, which is marked invalid. */
export const WithError: Story = {
  args: {
    name: "email",
    label: "Contact email",
    type: "email",
    defaultValue: "ada@",
    error: "Enter an email address, like ada@example.com.",
  },
  play: async ({ canvas }) => {
    await expect(
      canvas.getByRole("textbox", { name: "Contact email" }),
    ).toHaveAttribute("aria-invalid", "true");
  },
};

/** Disabled, with help that says why. */
export const Disabled: Story = {
  args: {
    defaultValue: "determinatesystems",
    disabled: true,
    help: "Your organization is already registered and can't be renamed.",
  },
};
