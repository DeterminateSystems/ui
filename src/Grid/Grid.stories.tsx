import type { Meta, StoryObj } from "@storybook/react-vite";

import { phoneModes } from "../../.storybook/modes";
import { Placeholder, withWidth } from "../stories";
import Grid from "./";

const meta = {
  title: "Atoms/Layout/Grid",
  component: Grid,
  decorators: [withWidth("48rem")],
  argTypes: {
    gap: {
      control: "inline-radio",
      options: ["none", "xxs", "xs", "sm", "md", "lg", "xl"],
    },
  },
  args: {
    minChildWidth: "12rem",
    children: [
      <Placeholder key="nixpkgs">NixOS/nixpkgs</Placeholder>,
      <Placeholder key="installer">
        DeterminateSystems/nix-installer, for macOS, Linux, and WSL
      </Placeholder>,
      <Placeholder key="fh">DeterminateSystems/fh</Placeholder>,
      <Placeholder key="hardware">
        NixOS/nixos-hardware, with modules for laptops, desktops, and boards
      </Placeholder>,
      <Placeholder key="nix-src">DeterminateSystems/nix-src</Placeholder>,
      <Placeholder key="home-manager">nix-community/home-manager</Placeholder>,
    ],
  },
} satisfies Meta<typeof Grid>;

export default meta;
type Story = StoryObj<typeof meta>;

/** Resize the preview to see columns drop. */
export const Default: Story = {};

export const Columns: Story = { args: { columns: 3 } };

export const Narrow: Story = {
  globals: { viewport: { value: "mobile1" } },
  parameters: { chromatic: { modes: phoneModes } },
};
