import type { Meta, StoryObj } from "@storybook/react-vite";

import Stack from "../Stack";
import { Heading, Placeholder, Text } from "../stories";
import Container from "./";

const meta = {
  title: "Layout/Container",
  component: Container,
  parameters: { layout: "fullscreen" },
  argTypes: {
    size: { control: "inline-radio", options: ["sm", "md", "lg", "xl", "2xl"] },
  },
  args: {
    children: (
      <Placeholder>Lorem ipsum, centered at the container's width</Placeholder>
    ),
  },
} satisfies Meta<typeof Container>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {};

export const Narrow: Story = {
  args: {
    size: "sm",
    as: "main",
    children: (
      <Stack>
        <Heading size="lg">Lorem ipsum dolor</Heading>
        <Text>
          Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do
          eiusmod tempor incididunt ut labore et dolore magna aliqua.
        </Text>
      </Stack>
    ),
  },
};
