import type { Meta, StoryObj } from "@storybook/react-vite";
import { expect } from "storybook/test";

import { phoneModes } from "../../.storybook/modes";
import { withWidth } from "../stories";
import CodeBlock from "./";

const meta = {
  title: "Components/CodeBlock",
  component: CodeBlock,
  args: {
    code: "curl -fsSL https://install.determinate.systems/nix | sh -s -- install",
    lang: "shellscript",
  },
  argTypes: {
    lang: {
      control: "select",
      options: [undefined, "shellscript", "console"],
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
    title: "install.sh",
    lang: "shellscript",
    frame: "editor",
    code: `#!/usr/bin/env bash
set -euo pipefail

# Install Determinate Nix, then check it.
curl -fsSL https://install.determinate.systems/nix \\
  | sh -s -- install --no-confirm

. /nix/var/nix/profiles/default/etc/profile.d/nix-daemon.sh
nix --version`,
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

/** Highlighted lines, singly or as ranges: here, the options and the install. */
export const HighlightedLines: Story = {
  args: {
    ...Editor.args,
    highlightLines: [2, "5-6"],
  },
  play: async ({ canvas }) => {
    // Each highlighted line is a `<mark>`, which a screen reader announces.
    const marks = canvas
      .getByRole("region", { name: "install.sh" })
      .querySelectorAll("mark");
    await expect(marks).toHaveLength(3);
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
