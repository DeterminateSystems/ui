import type { Meta, StoryObj } from "@storybook/react-vite";
import { expect, within } from "storybook/test";

import { phoneModes } from "../../.storybook/modes";
import { withWidth } from "../stories";
import CodeBlock from "./";

const meta = {
  title: "Organisms/CodeBlock",
  component: CodeBlock,
  args: {
    code: "curl -fsSL https://install.determinate.systems/nix | sh -s -- install",
    lang: "shellscript",
  },
  argTypes: {
    lang: {
      control: "select",
      options: [undefined, "shellscript", "nix", "json", "yaml", "toml"],
    },
    frame: { control: "inline-radio", options: ["terminal", "editor"] },
  },
  decorators: [withWidth("40rem")],
} satisfies Meta<typeof CodeBlock>;

export default meta;
type Story = StoryObj<typeof meta>;

/** A shell command: a terminal's frame, with a copy button. */
export const Terminal: Story = {};

/** A file: an editor's frame, with its name. */
export const Editor: Story = {
  args: {
    title: "flake.nix",
    lang: "nix",
    code: `{
  inputs.nixpkgs.url = "https://flakehub.com/f/NixOS/nixpkgs/0.1";

  outputs = { self, nixpkgs }: {
    # A package for every system.
    packages.x86_64-linux.default =
      nixpkgs.legacyPackages.x86_64-linux.hello;
  };
}`,
  },
};

/** Several commands, with a title that says what they do. */
export const TerminalWithTitle: Story = {
  args: {
    title: "Push a flake to FlakeHub",
    code: `fh login
fh init
git push origin main # FlakeHub publishes on push`,
  },
};

/** Numbered lines, for code a reader refers to by line. The numbers aren't copied. */
export const LineNumbers: Story = {
  args: {
    ...Editor.args,
    showLineNumbers: true,
  },
};

/** Highlighted lines, singly or as ranges: here, the input and the outputs. */
export const HighlightedLines: Story = {
  args: {
    ...Editor.args,
    highlightLines: [2, "4-8"],
  },
  play: async ({ canvas }) => {
    // Each highlighted line is a `<mark>`, which a screen reader announces.
    const marks = canvas
      .getByRole("region", { name: "flake.nix" })
      .querySelectorAll("mark");
    await expect(marks).toHaveLength(6);
  },
};

/** Both, as an editor shows them. */
export const LineNumbersAndHighlightedLines: Story = {
  args: {
    ...Editor.args,
    showLineNumbers: true,
    highlightLines: [5, 6],
  },
};

/**
 * Lines folded away, as one row a reader opens: here, the workflow's
 * triggers. Copying still copies every line.
 */
export const CollapsibleSections: Story = {
  args: {
    title: ".github/workflows/flakehub.yml",
    lang: "yaml",
    showLineNumbers: true,
    collapse: ["2-9"],
    code: `on:
  push:
    tags: ["v*.*.*"]
  workflow_dispatch:
    inputs:
      tag:
        description: "The tag to publish"
        type: string
        required: true

jobs:
  publish:
    runs-on: ubuntu-latest
    permissions:
      id-token: write
    steps:
      - uses: DeterminateSystems/flakehub-push@main`,
  },
  play: async ({ canvas }) => {
    const code = within(
      canvas.getByRole("region", { name: ".github/workflows/flakehub.yml" }),
    );
    const fold = code.getByRole("button", { name: "8 collapsed lines" });
    await expect(fold).toHaveAttribute("aria-expanded", "false");
    await expect(code.queryByText("workflow_dispatch")).toBeNull();
  },
};

/** Opened: the row gives way to its lines, and the reader stays on them. */
export const CollapsibleSectionOpened: Story = {
  args: CollapsibleSections.args,
  play: async ({ canvas, userEvent }) => {
    const code = within(
      canvas.getByRole("region", { name: ".github/workflows/flakehub.yml" }),
    );
    await userEvent.click(
      code.getByRole("button", { name: "8 collapsed lines" }),
    );
    await expect(code.queryByRole("button")).toBeNull();
    await expect(code.getByText("workflow_dispatch")).toBeVisible();
    await expect(
      code.getByText("workflow_dispatch").closest("[tabindex='-1']"),
    ).toHaveFocus();
  },
};

/** A link beside Copy that saves the code as a file, named for its title. */
export const Download: Story = {
  args: {
    ...Editor.args,
    download: true,
  },
  play: async ({ canvas }) => {
    const link = canvas.getByRole("link", { name: "Download flake.nix" });
    await expect(link).toHaveAttribute("download", "flake.nix");
    await expect(link.getAttribute("href")).toMatch(/^data:text\/plain/);
  },
};

/**
 * `copy={false}`, with no title: no strip, just the block. For output to
 * read, not text to run.
 */
export const Plain: Story = {
  args: {
    lang: undefined,
    copy: false,
    code: `Logged in: true
FlakeHub user name: my-flakehub-username
FlakeHub organizations: []
Installation is not bound to a FlakeHub customer.`,
  },
  play: async ({ canvas }) => {
    await expect(canvas.queryByRole("button")).toBeNull();
    await expect(canvas.getByRole("region", { name: "Code" })).toBeVisible();
  },
};

/** Without a language, the code is plain text. */
export const PlainText: Story = {
  args: {
    lang: undefined,
    title: "Output",
    code: "these 3 paths will be fetched (12.4 MiB download, 54.1 MiB unpacked)",
  },
};

/** On a phone, a long line scrolls rather than wraps. */
export const Narrow: Story = {
  globals: { viewport: { value: "mobile1" } },
  parameters: { chromatic: { modes: phoneModes } },
};
