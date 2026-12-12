import type { Meta, StoryObj } from "@storybook/react-vite";
import { expect, userEvent, within } from "storybook/test";

import ColorSchemeToggle from "./";

const meta = {
  title: "Components/ColorSchemeToggle",
  component: ColorSchemeToggle,
} satisfies Meta<typeof ColorSchemeToggle>;

export default meta;
type Story = StoryObj<typeof meta>;

/** Each press, the next: light, dark, then the system's. */
export const Default: Story = {
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);
    const toggle = () => canvas.getByRole("button", { name: /^Color scheme/ });

    // The story opens on the system's scheme.
    await expect(toggle()).toHaveAccessibleName(
      "Color scheme: system. Switch to light.",
    );
    await userEvent.click(toggle());
    await expect(toggle()).toHaveAccessibleName(
      "Color scheme: light. Switch to dark.",
    );
    await userEvent.click(toggle());
    await expect(toggle()).toHaveAccessibleName(
      "Color scheme: dark. Switch to system.",
    );
    await userEvent.click(toggle());
  },
};
