import type { Meta, StoryObj } from "@storybook/react-vite";
import { expect } from "storybook/test";

import Group from "../Group";
import Stack from "../Stack";
import { Text } from "../stories";
import Kbd from "./";

const meta = {
  title: "Components/Kbd",
  component: Kbd,
  tags: ["!autodocs"],
} satisfies Meta<typeof Kbd>;

export default meta;
type Story = StoryObj<typeof meta>;

/** A key, by its label. */
export const Key: Story = {
  args: { children: "K" },
};

/** Keys with a symbol of their own, named for screen readers. */
export const NamedKeys: Story = {
  args: { name: "command" },
  render: () => (
    <Group gap="sm">
      <Kbd name="command" />
      <Kbd name="shift" />
      <Kbd name="option" />
      <Kbd name="control" />
      <Kbd name="enter" />
      <Kbd name="tab" />
      <Kbd name="backspace" />
      <Kbd name="escape" />
      <Kbd name="up" />
      <Kbd name="down" />
      <Kbd name="left" />
      <Kbd name="right" />
    </Group>
  ),
  play: async ({ canvas }) => {
    const command = canvas.getByTitle("Command");
    await expect(command).toHaveTextContent("Command");
    await expect(command.querySelector("[aria-hidden]")).toHaveTextContent("⌘");
  },
};

/** Keys pressed together, with or without a separator. */
export const Combinations: Story = {
  args: { children: "K" },
  render: () => (
    <Stack gap="sm" align="start">
      <Kbd.Group>
        <Kbd name="command" />
        <Kbd>K</Kbd>
      </Kbd.Group>
      <Kbd.Group separator="+">
        <Kbd>Ctrl</Kbd>
        <Kbd name="shift" />
        <Kbd>P</Kbd>
      </Kbd.Group>
    </Stack>
  ),
  play: async ({ canvasElement }) => {
    const [first] = canvasElement.querySelectorAll(":scope kbd:has(> kbd)");
    await expect(first?.querySelectorAll(":scope > kbd")).toHaveLength(2);
  },
};

/** In a sentence, a key takes the text's size. */
export const InText: Story = {
  args: { children: "K" },
  render: () => (
    <Stack gap="sm">
      <Text size="sm">
        Press{" "}
        <Kbd.Group>
          <Kbd name="command" />
          <Kbd>K</Kbd>
        </Kbd.Group>{" "}
        to search the docs.
      </Text>
      <Text size="lg">
        Press <Kbd>Ctrl</Kbd> <Kbd>C</Kbd> to stop a build.
      </Text>
    </Stack>
  ),
};
