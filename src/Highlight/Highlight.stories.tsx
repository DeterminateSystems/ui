import type { Meta, StoryObj } from "@storybook/react-vite";
import * as stylex from "@stylexjs/stylex";

import {
  colors,
  fontSizes,
  lineHeights,
  radii,
  space,
} from "../theme/tokens.stylex";
import Highlight from "./";

const styles = stylex.create({
  // A plain code block, like the install command's, to show it in.
  pre: {
    margin: 0,
    paddingBlock: space.sm,
    paddingInline: space.md,
    overflowX: "auto",
    borderWidth: 1,
    borderStyle: "solid",
    borderColor: colors.border,
    borderRadius: radii.md,
    backgroundColor: colors.muted,
    fontSize: fontSizes.sm,
    lineHeight: lineHeights.relaxed,
  },
});

const meta = {
  title: "Components/Highlight",
  component: Highlight,
  decorators: [
    (Story) => (
      <div style={{ width: "100%", maxWidth: "40rem" }}>
        <pre
          tabIndex={0}
          role="region"
          aria-label="Example"
          {...stylex.props(styles.pre)}
        >
          <code>
            <Story />
          </code>
        </pre>
      </div>
    ),
  ],
} satisfies Meta<typeof Highlight>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Shell: Story = {
  args: {
    lang: "shellscript",
    code: `# Install Determinate Nix
curl -fsSL https://install.determinate.systems/nix | sh -s -- install

export NIX_CONFIG="lazy-trees = true"
nix build "github:DeterminateSystems/nix-installer" --print-out-paths`,
  },
};

export const Nix: Story = {
  args: {
    lang: "nix",
    code: `{
  inputs.nixpkgs.url = "https://flakehub.com/f/NixOS/nixpkgs/0.1";

  outputs = { self, nixpkgs }: {
    # A dev shell for every system
    devShells.x86_64-linux.default =
      let pkgs = nixpkgs.legacyPackages.x86_64-linux;
      in pkgs.mkShell { packages = [ pkgs.nodejs_22 ]; };
  };
}`,
  },
};

export const Json: Story = {
  args: {
    lang: "json",
    code: `{
  "name": "@determinate-systems/ui",
  "version": "0.1.0",
  "private": false,
  "maxWorkers": 4
}`,
  },
};

export const Yaml: Story = {
  args: {
    lang: "yaml",
    code: `on:
  pull_request:
jobs:
  build:
    runs-on: ubuntu-latest
    steps:
      - uses: DeterminateSystems/determinate-nix-action@v3
      - run: nix flake check # every output`,
  },
};

export const Toml: Story = {
  args: {
    lang: "toml",
    code: `[package]
name = "nix-installer"
version = "3.11.2"
edition = 2021

[features]
default = ["cli"]`,
  },
};
