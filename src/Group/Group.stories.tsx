import type { Meta, StoryObj } from "@storybook/react-vite";

import Badge from "../Badge";
import Button from "../Button";
import { Placeholder, withWidth } from "../stories";
import Group from "./";

const meta = {
  title: "Layout/Group",
  component: Group,
  decorators: [withWidth("32rem")],
  argTypes: {
    gap: {
      control: "inline-radio",
      options: ["none", "xxs", "xs", "sm", "md", "lg", "xl"],
    },
    align: {
      control: "inline-radio",
      options: ["start", "center", "end", "baseline"],
    },
    justify: {
      control: "inline-radio",
      options: ["start", "center", "end", "between"],
    },
  },
  args: {
    children: [1, 2, 3].map((n) => <Placeholder key={n}>Item {n}</Placeholder>),
  },
} satisfies Meta<typeof Group>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {};

/** Spread out to either end, as a header's title and its actions. */
export const Between: Story = {
  args: {
    justify: "between",
    children: [
      <Group key="title" gap="xs">
        <strong>FlakeHub Cache</strong>
        <Badge>Beta</Badge>
      </Group>,
      <Button key="action" size="sm" variant="outline">
        Settings
      </Button>,
    ],
  },
};

/** More than fits: the row wraps. */
export const Wrapping: Story = {
  args: {
    children: Array.from({ length: 12 }, (_, i) => (
      <Placeholder key={i}>Item {i + 1}</Placeholder>
    )),
  },
};
