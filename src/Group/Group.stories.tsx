import type { Meta, StoryObj } from "@storybook/react-vite";

import { Placeholder, withWidth } from "../stories";
import Group from "./";

const meta = {
  title: "Atoms/Layout/Group",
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
      <Placeholder key="flakes">Flakes</Placeholder>,
      <Placeholder key="organizations">Organizations</Placeholder>,
      <Placeholder key="docs">Docs</Placeholder>,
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
      <Placeholder key="nix">nix</Placeholder>,
      <Placeholder key="flakes">flakes</Placeholder>,
      <Placeholder key="home-manager">home-manager</Placeholder>,
      <Placeholder key="rust">rust</Placeholder>,
      <Placeholder key="nixos-modules">nixos-modules</Placeholder>,
      <Placeholder key="ci">ci</Placeholder>,
      <Placeholder key="developer-environments">
        developer-environments
      </Placeholder>,
      <Placeholder key="macos">macos</Placeholder>,
      <Placeholder key="secrets">secrets management</Placeholder>,
    ],
  },
};
