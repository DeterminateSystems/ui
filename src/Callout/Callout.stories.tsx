import type { Meta, StoryObj } from "@storybook/react-vite";
import { expect } from "storybook/test";
import { LuLock } from "react-icons/lu";

import CodeInline from "../CodeInline";
import Stack from "../Stack";
import { Text, withWidth } from "../stories";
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
    <>
      Uninstalling removes everything under <code>/nix</code>.
    </>,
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
  decorators: [withWidth("40rem")],
  render: ({ tone = "info", ...args }) => (
    <Callout tone={tone} {...args}>
      <Callout.Title>{examples[tone][0]}</Callout.Title>
      <Text>{examples[tone][1]}</Text>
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
    <Stack>
      <Callout tone="neutral">
        <Callout.Title>Note</Callout.Title>
        <Text>Flakes are on by default in Determinate Nix.</Text>
      </Callout>
      <Callout tone="info">
        <Callout.Title>Linux only</Callout.Title>
        <Text>This feature needs systemd.</Text>
      </Callout>
      <Callout tone="success">
        <Callout.Title>Tip</Callout.Title>
        <Text>Run it with --json to read the output in a script.</Text>
      </Callout>
      <Callout tone="highlight">
        <Callout.Title>New in 3.9</Callout.Title>
        <Text>Lazy trees make evaluation up to 3× faster.</Text>
      </Callout>
      <Callout tone="warning">
        <Callout.Title>Back up your store first</Callout.Title>
        <Text>
          Uninstalling removes everything under <code>/nix</code>.
        </Text>
      </Callout>
      <Callout tone="danger">
        <Callout.Title>This can&apos;t be undone</Callout.Title>
        <Text>Deleting a cache deletes every path in it.</Text>
      </Callout>
    </Stack>
  ),
};

/** Without a title. */
export const WithoutTitle: Story = {
  render: () => (
    <Callout tone="warning">
      <Text>
        Uninstalling removes everything under <code>/nix</code>.
      </Text>
    </Callout>
  ),
};

/** `highlight` features something, like a webinar, without a title. */
export const Featured: Story = {
  render: () => (
    <Callout tone="highlight">
      <Text>
        For more on provenance in Determinate Nix, watch our Provenance and
        SBOMs with Nix webinar.
      </Text>
    </Callout>
  ),
};

/** Longer: a title and two paragraphs. */
export const Paragraphs: Story = {
  render: () => (
    <Callout tone="info">
      <Callout.Title>The reference manual</Callout.Title>
      <Text>
        It follows the Nix version Determinate Nix is based on, so it may still
        mention channels and <code>nix-*</code> commands that don&apos;t apply
        to Determinate Nix.
      </Text>
      <Text>
        For our recommended practices, see the Determinate documentation
        instead.
      </Text>
    </Callout>
  ),
};

/** Code in the callout's text. */
export const WithCode: Story = {
  render: () => (
    <Callout tone="success">
      <Callout.Title>Tip</Callout.Title>
      <Text>
        Pin the installer to a version with{" "}
        <CodeInline code="--version 3.9.1" />, so every machine gets the same
        Nix.
      </Text>
    </Callout>
  ),
};

/** An icon of your own, or none with `icon={false}`. */
export const Icons: Story = {
  render: () => (
    <Stack>
      <Callout tone="neutral" icon={LuLock}>
        <Callout.Title>Private flake</Callout.Title>
        <Text>Only members of your organization can see it.</Text>
      </Callout>
      <Callout tone="info" icon={false}>
        <Text>No icon: the text has the width to itself.</Text>
      </Callout>
    </Stack>
  ),
};

/** With `dismissId`, a close button. Once closed, it stays closed, until the story reloads. */
export const Dismissible: Story = {
  parameters: { controls: { disable: true } },
  beforeEach: () => {
    for (const tone of tones) {
      localStorage.removeItem(`dismissed:callout-story-${tone}`);
    }
  },
  render: () => (
    <Stack>
      <Callout tone="neutral" dismissId="callout-story-neutral">
        <Callout.Title>Note</Callout.Title>
        <Text>Flakes are on by default in Determinate Nix.</Text>
      </Callout>
      <Callout tone="info" dismissId="callout-story-info">
        <Callout.Title>Linux only</Callout.Title>
        <Text>This feature needs systemd.</Text>
      </Callout>
      <Callout tone="success" dismissId="callout-story-success">
        <Callout.Title>Tip</Callout.Title>
        <Text>Run it with --json to read the output in a script.</Text>
      </Callout>
      <Callout tone="highlight" dismissId="callout-story-highlight">
        <Callout.Title>New in 3.9</Callout.Title>
        <Text>Lazy trees make evaluation up to 3× faster.</Text>
      </Callout>
      <Callout tone="warning" dismissId="callout-story-warning">
        <Callout.Title>Back up your store first</Callout.Title>
        <Text>
          Uninstalling removes everything under <code>/nix</code>.
        </Text>
      </Callout>
      <Callout tone="danger" dismissId="callout-story-danger">
        <Callout.Title>This can&apos;t be undone</Callout.Title>
        <Text>Deleting a cache deletes every path in it.</Text>
      </Callout>
    </Stack>
  ),
};

/** Closing it hides it, and keeps it hidden. A test, not shown in Storybook. */
export const Dismissing: Story = {
  tags: ["!dev", "!autodocs"],
  beforeEach: () => {
    localStorage.removeItem("dismissed:callout-test");
    return () => localStorage.removeItem("dismissed:callout-test");
  },
  render: () => (
    <Callout tone="highlight" dismissId="callout-test">
      <Text>Lazy trees make evaluation up to 3× faster.</Text>
    </Callout>
  ),
  play: async ({ canvas, userEvent }) => {
    await userEvent.click(canvas.getByRole("button", { name: "Dismiss" }));
    await expect(canvas.queryByRole("note")).toBeNull();
    await expect(localStorage.getItem("dismissed:callout-test")).not.toBeNull();
  },
};

/** In running text, between paragraphs. */
export const InText: Story = {
  render: () => (
    <Stack>
      <Text>
        Determinate Nix keeps your store in <code>/nix</code>, and the installer
        records everything it changed, so it can put the system back the way it
        was.
      </Text>
      <Callout tone="warning">
        <Text>
          Uninstalling removes everything under <code>/nix</code>.
        </Text>
      </Callout>
      <Text>To uninstall, run the uninstaller the installer left behind.</Text>
    </Stack>
  ),
};
