import type { Meta, StoryObj } from "@storybook/react-vite";

import Stack from "../Stack";
import { Heading, Placeholder, Text } from "../stories";
import Container from "./";

const meta = {
  title: "Layout/Container",
  component: Container,
  parameters: { layout: "fullscreen" },
  argTypes: {
    size: { control: "inline-radio", options: ["sm", "md", "lg", "xl"] },
  },
  args: {
    children: (
      <Placeholder>Content, centered at the container's width</Placeholder>
    ),
  },
} satisfies Meta<typeof Container>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {};

/** Prose, at a readable width. */
export const Prose: Story = {
  args: {
    size: "sm",
    as: "main",
    children: (
      <Stack>
        <Heading size="lg">Install Determinate Nix</Heading>
        <Text>
          Determinate Nix installs in one command, on macOS and Linux, and the
          installer records everything it changed, so you can put it all back.
        </Text>
      </Stack>
    ),
  },
};
