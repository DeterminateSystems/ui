import type { Meta, StoryObj } from "@storybook/react-vite";
import { expect } from "storybook/test";

import Group from "../Group";
import BusyIcon from "./";

const meta = {
  title: "Components/BusyIcon",
  component: BusyIcon,
  argTypes: {
    size: { control: "inline-radio", options: ["sm", "md", "lg"] },
  },
  // Otherwise a snapshot catches a random frame.
  parameters: { chromatic: { pauseAnimationAtEnd: true } },
} satisfies Meta<typeof BusyIcon>;

export default meta;
type Story = StoryObj<typeof meta>;

/** Working. */
export const Default: Story = {
  play: async ({ canvas }) => {
    await expect(canvas.getByRole("status")).toHaveAttribute(
      "aria-busy",
      "true",
    );
    await expect(canvas.getByRole("img", { name: "Working" })).toBeVisible();
  },
};

/** Done. */
export const Complete: Story = {
  args: { complete: true },
  play: async ({ canvas }) => {
    await expect(canvas.getByRole("img", { name: "Done" })).toBeVisible();
  },
};

export const Sizes: Story = {
  parameters: { controls: { disable: true } },
  render: () => (
    <Group gap="lg" align="center">
      <BusyIcon size="sm" label="Saving" />
      <BusyIcon size="md" label="Saving" />
      <BusyIcon size="lg" label="Saving" />
    </Group>
  ),
};
