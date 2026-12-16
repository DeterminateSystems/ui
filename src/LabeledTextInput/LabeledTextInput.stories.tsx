import type { Meta, StoryObj } from "@storybook/react-vite";
import { expect } from "storybook/test";

import { withWidth } from "../stories";
import LabeledTextInput from "./";

const meta = {
  title: "Molecules/LabeledTextInput",
  component: LabeledTextInput,
  args: { name: "name", label: "Consectetur adipiscing" },
  decorators: [withWidth("24rem")],
} satisfies Meta<typeof LabeledTextInput>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {
  play: async ({ canvas, userEvent }) => {
    const input = canvas.getByRole("textbox", {
      name: "Consectetur adipiscing",
    });
    await userEvent.type(input, "lorem-ipsum");
    await expect(input).toHaveValue("lorem-ipsum");
  },
};

export const WithHelp: Story = {
  args: {
    help: "Ut enim ad minim veniam, quis nostrud exercitation.",
  },
  play: async ({ canvas }) => {
    await expect(
      canvas.getByRole("textbox", { name: "Consectetur adipiscing" }),
    ).toHaveAccessibleDescription(
      "Ut enim ad minim veniam, quis nostrud exercitation.",
    );
  },
};

export const WithError: Story = {
  args: {
    name: "email",
    label: "Lorem ipsum",
    type: "email",
    defaultValue: "ada@",
    error: "Dolor sit amet, like lorem@example.com.",
  },
  play: async ({ canvas }) => {
    await expect(
      canvas.getByRole("textbox", { name: "Lorem ipsum" }),
    ).toHaveAttribute("aria-invalid", "true");
  },
};

export const Disabled: Story = {
  args: {
    defaultValue: "lorem-ipsum",
    disabled: true,
    help: "Sed do eiusmod tempor incididunt ut labore.",
  },
};
