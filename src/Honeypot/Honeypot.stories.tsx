import type { Meta, StoryObj } from "@storybook/react-vite";
import { expect } from "storybook/test";

import Honeypot from "./";

const meta = {
  title: "Atoms/Honeypot",
  component: Honeypot,
  args: { name: "lorem" },
  // There's nothing to see.
  parameters: { chromatic: { disableSnapshot: true } },
} satisfies Meta<typeof Honeypot>;

export default meta;
type Story = StoryObj<typeof meta>;

/** Nothing shows, takes focus, or is read out. */
export const Default: Story = {
  play: async ({ canvas, canvasElement, userEvent }) => {
    const input = canvasElement.querySelector('input[name="lorem"]');
    await expect(input).toBeInTheDocument();
    await expect(canvas.queryByRole("textbox")).toBeNull();
    await userEvent.tab();
    await expect(input).not.toHaveFocus();
  },
};
