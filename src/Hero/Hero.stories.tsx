import type { Meta, StoryObj } from "@storybook/react-vite";
import { HiArrowDownTray, HiOutlineBookOpen } from "react-icons/hi2";
import { expect } from "storybook/test";

import { phoneModes } from "../../.storybook/modes";
import Button from "../Button";
import CodeBlock from "../CodeBlock";
import Group from "../Group";
import Stack from "../Stack";
import { Placeholder, withWidth } from "../stories";
import YouTubeEmbed from "../YouTubeEmbed";
import Hero from "./";

const code = (
  <CodeBlock
    title="lorem.nix"
    lang="nix"
    code={`{
  inputs.lorem.url = "https://example.com/ipsum/dolor";

  outputs = { self, lorem }: {
    # Consectetur adipiscing elit.
    amet = lorem.sit;
  };
}`}
  />
);

const meta = {
  title: "Organisms/Hero",
  component: Hero,
  args: {
    children: null,
  },
  argTypes: {
    align: { control: "inline-radio", options: ["start", "center"] },
    padding: { control: "inline-radio", options: ["none", "sm", "base", "lg"] },
    children: { control: false },
    aside: { control: false },
  },
  decorators: [withWidth("76rem")],
  render: (args) => (
    <Hero {...args}>
      <Hero.Title>Lorem ipsum dolor sit amet elit</Hero.Title>
      <Hero.Description>
        Sed do eiusmod tempor incididunt ut labore et dolore magna aliqua, ut enim ad minim veniam.
      </Hero.Description>
      <Group justify={args.align}>
        <Button variant="primary" icon={<HiArrowDownTray />} href="#">
          Tempor incididunt
        </Button>
        <Button icon={<HiOutlineBookOpen />} href="#">
          Ut labore
        </Button>
      </Group>
    </Hero>
  ),
} satisfies Meta<typeof Hero>;

export default meta;
type Story = StoryObj<typeof meta>;

/** The copy alone: a title, a sentence, and a button or two. */
export const Default: Story = {};

/** Centered, for a page whose sections are too. */
export const Centered: Story = {
  args: { align: "center" },
};

/** Each `padding`, between what might be above and below it. */
export const Paddings: Story = {
  parameters: { controls: { disable: true } },
  render: () => (
    <Stack gap="none">
      {(["none", "sm", "base", "lg"] as const).map((padding) => (
        <Stack key={padding} gap="none">
          <Placeholder>{padding}</Placeholder>
          <Hero padding={padding}>
            <Hero.Title>Lorem ipsum</Hero.Title>
            <Hero.Description>Sed do eiusmod tempor incididunt ut labore.</Hero.Description>
          </Hero>
        </Stack>
      ))}
      <Placeholder>Dolor sit</Placeholder>
    </Stack>
  ),
};

/** With `aside`, a video on the right, or under the copy on a narrower screen. */
export const WithVideo: Story = {
  args: { aside: <YouTubeEmbed id="0yb05mq9lLM" title="Lorem ipsum" /> },
  // YouTube's player changes from one visit to the next.
  parameters: { chromatic: { disableSnapshot: true } },
};

/** With `Hero.Visual`, a look at the thing itself, over the brand's own colors. */
export const WithVisual: Story = {
  args: { aside: <Hero.Visual>{code}</Hero.Visual> },
};

/** A quieter visual, for a page with a louder moment further down. */
export const Tonal: Story = {
  args: {
    aside: (
      <Hero.Visual backdrop="tonal" tone="violet">
        {code}
      </Hero.Visual>
    ),
  },
};

/** On a phone, the visual goes below, and nothing runs off the side. */
export const Phone: Story = {
  args: WithVisual.args,
  globals: { viewport: { value: "mobile1" } },
  parameters: { chromatic: { modes: phoneModes } },
  play: async ({ canvasElement }) => {
    const page = canvasElement.ownerDocument.documentElement;
    await expect(page.scrollWidth).toBeLessThanOrEqual(page.clientWidth);
  },
};
