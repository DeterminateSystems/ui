import type { Meta, StoryObj } from "@storybook/react-vite";

import Group from "../Group";
import { Text } from "../stories";
import Kbd from "./";

const meta = {
  title: "Components/Kbd",
  component: Kbd,
  args: { children: "Esc" },
} satisfies Meta<typeof Kbd>;

export default meta;
type Story = StoryObj<typeof meta>;

/** One key. */
export const Default: Story = {};

/** In a line of text. */
export const InText: Story = {
  parameters: { controls: { disable: true } },
  render: () => (
    <Group gap="xs">
      <Text>Press</Text>
      <Kbd>⌘ K</Kbd>
      <Text>to search.</Text>
    </Group>
  ),
};
