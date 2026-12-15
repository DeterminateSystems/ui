import type { Meta, StoryObj } from "@storybook/react-vite";
import { expect } from "storybook/test";

import { withWidth } from "../stories";
import LabeledTextArea from "./";

const meta = {
  title: "Components/LabeledTextArea",
  component: LabeledTextArea,
  args: { name: "message", label: "How can we help?" },
  decorators: [withWidth("24rem")],
} satisfies Meta<typeof LabeledTextArea>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {
  play: async ({ canvas, userEvent }) => {
    const area = canvas.getByRole("textbox", { name: "How can we help?" });
    await userEvent.type(
      area,
      "Our team is 40 people.{enter}We build with Nix.",
    );
    await expect(area).toHaveValue(
      "Our team is 40 people.\nWe build with Nix.",
    );
  },
};

export const WithPlaceholder: Story = {
  args: {
    placeholder: "Team size, what you're building with Nix, timelines.",
  },
};

export const WithHelp: Story = {
  args: { help: "Optional. We read every one." },
  play: async ({ canvas }) => {
    await expect(
      canvas.getByRole("textbox", { name: "How can we help?" }),
    ).toHaveAccessibleDescription("Optional. We read every one.");
  },
};

export const WithError: Story = {
  args: { error: "Your message is too long (5,000 characters max)." },
  play: async ({ canvas }) => {
    await expect(
      canvas.getByRole("textbox", { name: "How can we help?" }),
    ).toHaveAttribute("aria-invalid", "true");
  },
};

export const Disabled: Story = {
  args: { disabled: true, defaultValue: "Our team is 40 people." },
};
