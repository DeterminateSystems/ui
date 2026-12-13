import type { Meta, StoryObj } from "@storybook/react-vite";

import { phoneModes } from "../../.storybook/modes";
import { Placeholder, withWidth } from "../stories";
import Grid from "./";

const meta = {
  title: "Layout/Grid",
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
      <Placeholder key="crane">ipetkov/crane</Placeholder>,
      <Placeholder key="hardware">
        NixOS/nixos-hardware, with modules for laptops, desktops, and boards
      </Placeholder>,
      <Placeholder key="flake-parts">hercules-ci/flake-parts</Placeholder>,
      <Placeholder key="sops">Mic92/sops-nix</Placeholder>,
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
