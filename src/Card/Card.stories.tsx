import type { Meta, StoryObj } from "@storybook/react-vite";

import { Text, withWidth } from "../stories";
import Card from "./";

const meta = {
  title: "Components/Card",
  component: Card,
  decorators: [withWidth("24rem")],
  args: {
    children: (
      <Text>
        A surface set apart from the page, for a modal's contents or a group of
        related things.
      </Text>
    ),
  },
} satisfies Meta<typeof Card>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {};

/** No padding, for contents that pad themselves. */
export const NoPadding: Story = {
  args: { padding: "none" },
};
