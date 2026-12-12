import type { Meta, StoryObj } from "@storybook/react-vite";

import Group from "../Group";
import { Text } from "../stories";
import Avatar from "./";

const meta = {
  title: "Components/Avatar",
  component: Avatar,
  args: { name: "Ada Lovelace" },
  argTypes: { size: { control: "inline-radio", options: ["sm", "md"] } },
} satisfies Meta<typeof Avatar>;

export default meta;
type Story = StoryObj<typeof meta>;

/** No picture: the initials. */
export const Default: Story = {};

/** A picture, and the initials when one doesn't load. */
export const Sizes: Story = {
  parameters: { controls: { disable: true } },
  render: () => (
    <Group gap="sm">
      <Avatar name="Ada Lovelace" size="sm" />
      <Avatar name="Ada Lovelace" />
      <Avatar name="Grace Hopper" src="/does-not-exist.png" />
    </Group>
  ),
};

/**
 * Decoration, with `alt=""`: beside the name, or inside a control that
 * names itself, like the account menu's button. A screen reader skips it.
 */
export const Decorative: Story = {
  parameters: { controls: { disable: true } },
  render: () => (
    <Group gap="sm">
      <Avatar name="Ada Lovelace" alt="" />
      <Text>Ada Lovelace</Text>
    </Group>
  ),
};
