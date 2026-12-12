import type { Meta, StoryObj } from "@storybook/react-vite";
import { HiLockClosed } from "react-icons/hi2";

import CodeBlock from "../CodeBlock";
import CodeInline from "../CodeInline";
import Callout from "./";

const tones = [
  "neutral",
  "info",
  "success",
  "highlight",
  "warning",
  "danger",
] as const;

const examples = {
  neutral: ["Note", "Flakes are on by default in Determinate Nix."],
  info: ["Linux only", "This feature needs systemd."],
  success: ["Tip", "Run it with --json to read the output in a script."],
  highlight: ["New in 3.9", "Lazy trees make evaluation up to 3× faster."],
  warning: [
    "Back up your store first",
    "Uninstalling removes everything under /nix.",
  ],
  danger: [
    "This can't be undone",
    "Deleting a cache deletes every path in it.",
  ],
} as const;

const meta = {
  title: "Components/Callout",
  component: Callout,
  args: { tone: "info", children: null },
  argTypes: {
    tone: { control: "inline-radio", options: tones },
    icon: { control: false },
    children: { control: false },
  },
  decorators: [
    (Story) => (
      <div style={{ width: "100%", maxWidth: "40rem" }}>
        <Story />
      </div>
    ),
  ],
  render: ({ tone = "info", ...args }) => (
    <Callout tone={tone} {...args}>
      <Callout.Title>{examples[tone][0]}</Callout.Title>
      <p>{examples[tone][1]}</p>
    </Callout>
  ),
} satisfies Meta<typeof Callout>;

export default meta;
type Story = StoryObj<typeof meta>;

/** Try each tone from the controls. */
export const Default: Story = {};

/** Every tone, each with its own icon. */
export const Tones: Story = {
  parameters: { controls: { disable: true } },
  render: () => (
    <div style={{ display: "grid", gap: "1rem" }}>
      {tones.map((tone) => (
        <Callout key={tone} tone={tone}>
          <Callout.Title>{examples[tone][0]}</Callout.Title>
          <p>{examples[tone][1]}</p>
        </Callout>
      ))}
    </div>
  ),
};

/**
 * Without a title, just a line. A screen reader hears the tone's name
 * first: "Warning: …".
 */
export const WithoutTitle: Story = {
  render: () => (
    <Callout tone="warning">
      <p>Uninstalling removes everything under /nix.</p>
    </Callout>
  ),
};

/** Code, inline or as a block, in the callout's text. */
export const WithCode: Story = {
  render: () => (
    <Callout tone="success">
      <Callout.Title>Tip</Callout.Title>
      <p>
        Pin the installer to a version with{" "}
        <CodeInline code="--version 3.9.1" />, so every machine gets the same
        Nix:
      </p>
      <CodeBlock
        code="curl -fsSL https://install.determinate.systems/nix | sh -s -- install --version 3.9.1"
        lang="shellscript"
      />
    </Callout>
  ),
};

/** An icon of your own, or none with `icon={false}`. */
export const Icons: Story = {
  render: () => (
    <div style={{ display: "grid", gap: "1rem" }}>
      <Callout tone="neutral" icon={HiLockClosed}>
        <Callout.Title>Private flake</Callout.Title>
        <p>Only members of your organization can see it.</p>
      </Callout>
      <Callout tone="info" icon={false}>
        <p>No icon: the text has the width to itself.</p>
      </Callout>
    </div>
  ),
};

/** In running text, between paragraphs. */
export const InText: Story = {
  render: () => (
    <div style={{ display: "grid", gap: "1rem", lineHeight: 1.625 }}>
      <p style={{ margin: 0 }}>
        Determinate Nix keeps your store in /nix, and the installer records
        everything it changed, so it can put the system back the way it was.
      </p>
      <Callout tone="warning">
        <p>Uninstalling removes everything under /nix.</p>
      </Callout>
      <p style={{ margin: 0 }}>
        To uninstall, run the uninstaller the installer left behind.
      </p>
    </div>
  ),
};
