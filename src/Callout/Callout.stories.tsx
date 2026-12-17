import type { Meta, StoryObj } from "@storybook/react-vite";
import { HiOutlineLockClosed } from "react-icons/hi2";
import { expect } from "storybook/test";

import CodeInline from "../CodeInline";
import Stack from "../Stack";
import { Text, withWidth } from "../stories";
import Callout from "./";

const tones = ["neutral", "info", "success", "highlight", "warning", "danger"] as const;

const examples = {
  neutral: ["Lorem ipsum", "Dolor sit amet, consectetur adipiscing elit."],
  info: ["Sed do eiusmod", "Tempor incididunt ut labore et dolore."],
  success: ["Ut enim", "Ad minim veniam, quis nostrud exercitation."],
  highlight: ["Duis aute", "Irure dolor in reprehenderit in voluptate."],
  warning: [
    "Excepteur sint",
    <>
      Occaecat cupidatat non proident, sunt in <code>culpa</code>.
    </>,
  ],
  danger: ["Nemo enim", "Ipsam voluptatem quia voluptas sit aspernatur."],
} as const;

const meta = {
  title: "Molecules/Callout",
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
        <Callout.Title>Lorem ipsum</Callout.Title>
        <Text>Dolor sit amet, consectetur adipiscing elit.</Text>
      </Callout>
      <Callout tone="info">
        <Callout.Title>Sed do eiusmod</Callout.Title>
        <Text>Tempor incididunt ut labore et dolore.</Text>
      </Callout>
      <Callout tone="success">
        <Callout.Title>Ut enim</Callout.Title>
        <Text>Ad minim veniam, quis nostrud exercitation.</Text>
      </Callout>
      <Callout tone="highlight">
        <Callout.Title>Duis aute</Callout.Title>
        <Text>Irure dolor in reprehenderit in voluptate.</Text>
      </Callout>
      <Callout tone="warning">
        <Callout.Title>Excepteur sint</Callout.Title>
        <Text>
          Occaecat cupidatat non proident, sunt in <code>culpa</code>.
        </Text>
      </Callout>
      <Callout tone="danger">
        <Callout.Title>Nemo enim</Callout.Title>
        <Text>Ipsam voluptatem quia voluptas sit aspernatur.</Text>
      </Callout>
    </Stack>
  ),
};

/** Without a title. */
export const WithoutTitle: Story = {
  render: () => (
    <Callout tone="warning">
      <Text>
        Occaecat cupidatat non proident, sunt in <code>culpa</code>.
      </Text>
    </Callout>
  ),
};

/** `highlight` features something, without a title. */
export const Featured: Story = {
  render: () => (
    <Callout tone="highlight">
      <Text>
        Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut
        labore.
      </Text>
    </Callout>
  ),
};

/** Longer: a title and two paragraphs. */
export const Paragraphs: Story = {
  render: () => (
    <Callout tone="info">
      <Callout.Title>Lorem ipsum dolor</Callout.Title>
      <Text>
        Sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore
        magna aliqua, ut enim ad <code>minim-*</code> veniam.
      </Text>
      <Text>
        Quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea commodo consequat.
      </Text>
    </Callout>
  ),
};

/** Code in the callout's text. */
export const WithCode: Story = {
  render: () => (
    <Callout tone="success">
      <Callout.Title>Ut enim</Callout.Title>
      <Text>
        Ad minim veniam with <CodeInline code="--lorem ipsum" />, quis nostrud exercitation ullamco.
      </Text>
    </Callout>
  ),
};

/** An icon of your own, or none with `icon={false}`. */
export const Icons: Story = {
  render: () => (
    <Stack>
      <Callout tone="neutral" icon={HiOutlineLockClosed}>
        <Callout.Title>Lorem ipsum</Callout.Title>
        <Text>Dolor sit amet, consectetur adipiscing elit.</Text>
      </Callout>
      <Callout tone="info" icon={false}>
        <Text>Sed do eiusmod tempor incididunt ut labore.</Text>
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
        <Callout.Title>Lorem ipsum</Callout.Title>
        <Text>Dolor sit amet, consectetur adipiscing elit.</Text>
      </Callout>
      <Callout tone="info" dismissId="callout-story-info">
        <Callout.Title>Sed do eiusmod</Callout.Title>
        <Text>Tempor incididunt ut labore et dolore.</Text>
      </Callout>
      <Callout tone="success" dismissId="callout-story-success">
        <Callout.Title>Ut enim</Callout.Title>
        <Text>Ad minim veniam, quis nostrud exercitation.</Text>
      </Callout>
      <Callout tone="highlight" dismissId="callout-story-highlight">
        <Callout.Title>Duis aute</Callout.Title>
        <Text>Irure dolor in reprehenderit in voluptate.</Text>
      </Callout>
      <Callout tone="warning" dismissId="callout-story-warning">
        <Callout.Title>Excepteur sint</Callout.Title>
        <Text>
          Occaecat cupidatat non proident, sunt in <code>culpa</code>.
        </Text>
      </Callout>
      <Callout tone="danger" dismissId="callout-story-danger">
        <Callout.Title>Nemo enim</Callout.Title>
        <Text>Ipsam voluptatem quia voluptas sit aspernatur.</Text>
      </Callout>
    </Stack>
  ),
};

/** Closing it hides it, and keeps it hidden. A test, not shown in Storybook. */
export const Dismissing: Story = {
  tags: ["!dev", "!autodocs"],
  parameters: { chromatic: { disableSnapshot: true } },
  beforeEach: () => {
    localStorage.removeItem("dismissed:callout-test");
    return () => localStorage.removeItem("dismissed:callout-test");
  },
  render: () => (
    <Callout tone="highlight" dismissId="callout-test">
      <Text>Irure dolor in reprehenderit in voluptate.</Text>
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
        Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut
        labore et dolore magna aliqua.
      </Text>
      <Callout tone="warning">
        <Text>
          Occaecat cupidatat non proident, sunt in <code>culpa</code>.
        </Text>
      </Callout>
      <Text>Ut enim ad minim veniam, quis nostrud exercitation ullamco.</Text>
    </Stack>
  ),
};
