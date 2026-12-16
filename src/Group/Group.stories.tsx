import type { Meta, StoryObj } from "@storybook/react-vite";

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
    children: [
      <Placeholder key="flakes">Ipsum</Placeholder>,
      <Placeholder key="organizations">Dolor</Placeholder>,
      <Placeholder key="docs">Lorem</Placeholder>,
    ],
  },
} satisfies Meta<typeof Group>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {};

export const Between: Story = {
  args: {
    justify: "between",
    children: [
      <Placeholder key="title">Title</Placeholder>,
      <Placeholder key="actions">Actions</Placeholder>,
    ],
  },
};

export const Wrapping: Story = {
  args: {
    children: [
      <Placeholder key="lorem">lorem</Placeholder>,
      <Placeholder key="ipsum">ipsum</Placeholder>,
      <Placeholder key="dolor-sit">dolor-sit</Placeholder>,
      <Placeholder key="sed">sed</Placeholder>,
      <Placeholder key="amet-consectetur">amet-consectetur</Placeholder>,
      <Placeholder key="do">do</Placeholder>,
      <Placeholder key="lorem-ipsum">lorem-ipsum</Placeholder>,
      <Placeholder key="tempor">tempor</Placeholder>,
      <Placeholder key="secrets">adipiscing elit</Placeholder>,
    ],
  },
};
