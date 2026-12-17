import type { Meta, StoryObj } from "@storybook/react-vite";
import { expect } from "storybook/test";

import { withWidth } from "../stories";
import LabeledTextArea from "./";

const meta = {
  title: "Molecules/LabeledTextArea",
  component: LabeledTextArea,
  args: { name: "message", label: "Lorem ipsum?" },
  decorators: [withWidth("24rem")],
} satisfies Meta<typeof LabeledTextArea>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {
  play: async ({ canvas, userEvent }) => {
    const area = canvas.getByRole("textbox", { name: "Lorem ipsum?" });
    await userEvent.type(area, "Lorem ipsum dolor.{enter}Sit amet.");
    await expect(area).toHaveValue("Lorem ipsum dolor.\nSit amet.");
  },
};

export const WithPlaceholder: Story = {
  args: {
    placeholder: "Consectetur, adipiscing, elit.",
  },
};

export const WithHelp: Story = {
  args: { help: "Sed do eiusmod tempor." },
  play: async ({ canvas }) => {
    await expect(canvas.getByRole("textbox", { name: "Lorem ipsum?" })).toHaveAccessibleDescription(
      "Sed do eiusmod tempor.",
    );
  },
};

export const WithError: Story = {
  args: { error: "Incididunt ut labore et dolore." },
  play: async ({ canvas }) => {
    await expect(canvas.getByRole("textbox", { name: "Lorem ipsum?" })).toHaveAttribute(
      "aria-invalid",
      "true",
    );
  },
};

export const Disabled: Story = {
  args: { disabled: true, defaultValue: "Lorem ipsum dolor." },
};
