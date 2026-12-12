import type { Meta, StoryObj } from "@storybook/react-vite";
import * as stylex from "@stylexjs/stylex";
import type { ReactNode } from "react";

import {
  colors,
  fontSizes,
  lineHeights,
  radii,
  space,
} from "../theme/tokens.stylex";
import Highlight, { type HighlightLanguage } from "./";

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
    borderRadius: radii.lg,
    backgroundColor: colors.muted,
    fontSize: fontSizes.sm,
    lineHeight: lineHeights.relaxed,
  },
});

const samples: { label: string; lang: HighlightLanguage; code: string }[] = [
  {
    label: "Shell",
    lang: "shellscript",
    code: `# Install Determinate Nix
curl -fsSL https://install.determinate.systems/nix | sh -s -- install

export NIX_CONFIG="lazy-trees = true"
nix build "github:DeterminateSystems/nix-installer" --print-out-paths`,
  },
  {
    label: "Nix",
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
  {
    label: "JSON",
    lang: "json",
    code: `{
  "name": "@determinate-systems/ui",
  "version": "0.1.0",
  "private": false,
  "maxWorkers": 4
}`,
  },
  {
    label: "YAML",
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
  {
    label: "TOML",
    lang: "toml",
    code: `[package]
name = "nix-installer"
version = "3.11.2"
edition = 2021

[features]
default = ["cli"]`,
  },
];

/** A code block, like the install command's, to show it in. */
const Block = ({ label, children }: { label: string; children: ReactNode }) => (
  <pre
    tabIndex={0}
    role="region"
    aria-label={label}
    {...stylex.props(styles.pre)}
  >
    <code>{children}</code>
  </pre>
);

const meta = {
  title: "Components/Highlight",
  component: Highlight,
  args: samples[0],
  decorators: [
    (Story) => (
      <div style={{ width: "100%", maxWidth: "40rem" }}>
        <Story />
      </div>
    ),
  ],
  render: (args) => (
    <Block label="Example">
      <Highlight {...args} />
    </Block>
  ),
} satisfies Meta<typeof Highlight>;

export default meta;
type Story = StoryObj<typeof meta>;

/** One sample, to try any code and language from the controls. */
export const Default: Story = {};

/** A sample in every language it knows, in the brand's syntax colours. */
export const Samples: Story = {
  parameters: { controls: { disable: true } },
  render: () => (
    <div style={{ display: "grid", gap: "1.5rem" }}>
      {samples.map(({ label, lang, code }) => (
        <section key={lang} style={{ display: "grid", gap: "0.5rem" }}>
          <h3 style={{ margin: 0, fontSize: "0.875rem", fontWeight: 600 }}>
            {label}
          </h3>
          <Block label={`${label} example`}>
            <Highlight lang={lang} code={code} />
          </Block>
        </section>
      ))}
    </div>
  ),
};
