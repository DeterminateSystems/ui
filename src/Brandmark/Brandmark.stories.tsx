import type { Meta, StoryObj } from "@storybook/react-vite";
import { expect } from "storybook/test";

import Group from "../Group";
import Brandmark from "./";

const meta = {
  title: "Components/Brandmark",
  component: Brandmark,
  args: { label: "Determinate Systems" },
  argTypes: {
    size: { control: "inline-radio", options: ["sm", "md", "lg"] },
  },
} satisfies Meta<typeof Brandmark>;

export default meta;
type Story = StoryObj<typeof meta>;

/** On its own, named for a screen reader. */
export const Default: Story = {
  play: async ({ canvas }) => {
    await expect(
      canvas.getByRole("img", { name: "Determinate Systems" }),
    ).toBeVisible();
  },
};

/** Beside small text, in a navbar, and on its own. */
export const Sizes: Story = {
  parameters: { controls: { disable: true } },
  render: () => (
    <Group gap="lg" align="center">
      <Brandmark size="sm" label="Determinate Systems, small" />
      <Brandmark size="md" label="Determinate Systems, medium" />
      <Brandmark size="lg" label="Determinate Systems, large" />
    </Group>
  ),
};

/** Beside the name, the mark is decoration: a screen reader skips it. */
export const Decorative: Story = {
  args: { label: undefined },
  play: async ({ canvas }) => {
    await expect(canvas.queryByRole("img")).toBeNull();
  },
};
