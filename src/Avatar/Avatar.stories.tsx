import type { Meta, StoryObj } from "@storybook/react-vite";

import Avatar from "./";

const meta = {
  title: "Components/Avatar",
  component: Avatar,
  args: { src: "/detsys-avatar.svg", alt: "DeterminateSystems" },
} satisfies Meta<typeof Avatar>;

export default meta;
type Story = StoryObj<typeof meta>;

/** A picture in a circle. */
export const Default: Story = {};
