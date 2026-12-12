import type { Meta, StoryObj } from "@storybook/react-vite";
import * as stylex from "@stylexjs/stylex";
import type { ReactNode } from "react";
import { expect } from "storybook/test";

import {
  colors,
  fontSizes,
  lineHeights,
  radii,
  space,
} from "../theme/tokens.stylex";
import { Heading, withWidth } from "../stories";
import Stack from "../Stack";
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
  {
    label: "Shell session",
    lang: "console",
    code: `$ nix --version
nix (Determinate Nix 3.9.1) 2.30.2
$ determinate-nixd status
Logged in to FlakeHub as hackerman`,
  },
  {
    label: "Diff",
    lang: "diff",
    code: `   inputs = {
-    nixpkgs.url = "github:NixOS/nixpkgs/nixos-unstable";
+    nixpkgs.url = "https://flakehub.com/f/NixOS/nixpkgs/0.1";
   };`,
  },
  {
    label: "INI",
    lang: "ini",
    code: `# /etc/nix/nix.custom.conf
[settings]
lazy-trees = true
max-jobs = auto`,
  },
  {
    label: "netrc",
    lang: "netrc",
    code: `# /etc/determinate/netrc.custom
machine cache.example.com password password-for-cache-example-com
machine artifactory.example.com login nix-reader password <access-token>`,
  },
  {
    label: "Rego",
    lang: "rego",
    code: `package flake

import data.allowed_refs as allowed_refs
import future.keywords.in

# Allow only refs from the allowed list
default allow := false

allow if {
    input.ref in allowed_refs
    count(input.paths) > 0
}`,
  },
  {
    label: "Terraform",
    lang: "terraform",
    code: `resource "flakehub_flake" "app" {
  name       = "my-org/app"
  visibility = "private"
  labels     = ["nix", "rust"]
}`,
  },
  {
    label: "Dockerfile",
    lang: "dockerfile",
    code: `FROM nixos/nix:latest
RUN nix build "github:my-org/app" --out-link /app
ENTRYPOINT ["/app/bin/app"]`,
  },
  {
    label: "Rust",
    lang: "rust",
    code: `/// Prints the closure's size.
fn main() -> Result<(), Box<dyn std::error::Error>> {
    let size: u64 = std::fs::metadata("result")?.len();
    println!("{size} bytes");
    Ok(())
}`,
  },
  {
    label: "Python",
    lang: "python",
    code: `import subprocess

def build(flake: str) -> str:
    """Build a flake and return its store path."""
    out = subprocess.run(["nix", "build", flake, "--print-out-paths"],
                         capture_output=True, text=True, check=True)
    return out.stdout.strip()`,
  },
  {
    label: "TypeScript",
    lang: "typescript",
    code: `interface Flake {
  name: string;
  version: \`\${number}.\${number}.\${number}\`;
}

export async function latest(org: string): Promise<Flake[]> {
  const res = await fetch(\`https://api.flakehub.com/f/\${org}\`);
  return res.json();
}`,
  },
  {
    label: "SQL",
    lang: "sql",
    code: `SELECT name, COUNT(*) AS releases
FROM flakes
WHERE visibility = 'public'
GROUP BY name
ORDER BY releases DESC
LIMIT 10;`,
  },
  {
    label: "PowerShell",
    lang: "powershell",
    code: `# Install WSL, then Determinate Nix inside it
wsl --install --distribution Ubuntu
wsl -- bash -c "curl -fsSL https://install.determinate.systems/nix | sh -s -- install"`,
  },
  {
    label: "Markdown",
    lang: "markdown",
    code: `## Install

Run the installer, then **restart your shell**:

- macOS and Linux
- WSL, on Windows`,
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
  decorators: [withWidth("40rem")],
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

/**
 * A sample in each language: the built-in ones, then those Storybook's
 * config (`.storybook/determinate-ui.config.ts`) lists, as a site's would.
 */
export const Samples: Story = {
  parameters: { controls: { disable: true } },
  render: () => (
    <Stack gap="lg">
      {samples.map(({ label, lang, code }) => (
        <Stack as="section" key={lang} gap="xs">
          <Heading as="h3" size="sm">
            {label}
          </Heading>
          <Block label={`${label} example`}>
            <Highlight lang={lang} code={code} />
          </Block>
        </Stack>
      ))}
    </Stack>
  ),
};

/** A language the config doesn't list: plain text, rather than an error. */
export const Unregistered: Story = {
  args: {
    lang: "elixir",
    code: `defmodule Hello do
  def world, do: IO.puts("Hello, world")
end`,
  },
  play: async ({ canvasElement }) => {
    await expect(canvasElement.textContent).toContain("defmodule Hello do");
  },
};
