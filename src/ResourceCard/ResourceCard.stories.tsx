import type { Meta, StoryObj } from "@storybook/react-vite";
import { HiOutlineBookOpen, HiOutlineDocumentText, HiOutlineVideoCamera } from "react-icons/hi2";
import { expect } from "storybook/test";

import { desktopModes, phoneModes } from "../../.storybook/modes";
import Grid from "../Grid";
import { Width, withInertLinks } from "../stories";
import ResourceCard from "./";

const meta = {
  title: "Molecules/ResourceCard",
  component: ResourceCard,
  args: {
    href: "#",
    title: "Lorem ipsum dolor sit amet, consectetur adipiscing elit",
    description:
      "Sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea commodo consequat.",
    author: "Dolor Amet",
    date: <time dateTime="2026-06-18">June 18, 2026</time>,
  },
  argTypes: {
    icon: { control: false },
    author: { control: false },
    date: { control: false },
  },
  decorators: [
    withInertLinks,
    (Story, { parameters }) => (
      <Width max={typeof parameters.maxWidth === "string" ? parameters.maxWidth : "24rem"}>
        <Story />
      </Width>
    ),
  ],
} satisfies Meta<typeof ResourceCard>;

export default meta;
type Story = StoryObj<typeof meta>;

/** The whole card is the link. A long description is cut off after three lines. */
export const Default: Story = {
  play: async ({ canvas }) => {
    const link = canvas.getByRole("link", { name: meta.args.title });
    await expect(link).toHaveAttribute("href", "#");
    await expect(canvas.getAllByRole("link")).toHaveLength(1);
  },
};

/** A row of one kind of thing, which the section's title names. The last lines line up. */
export const Row: Story = {
  // On a phone they stack, so there's no row to line up.
  parameters: {
    controls: { disable: true },
    maxWidth: "76rem",
    chromatic: { modes: desktopModes },
  },
  render: () => (
    <Grid columns={{ base: 1, lg: 3 }} gap="lg">
      <ResourceCard
        href="#"
        title="Lorem ipsum dolor sit amet, consectetur adipiscing elit"
        description="Sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi."
        author="Dolor Amet"
        date={<time dateTime="2026-06-18">June 18, 2026</time>}
      />
      <ResourceCard
        href="#"
        title="Duis aute irure"
        description="In reprehenderit in voluptate velit esse cillum dolore."
        author="Dolor Amet"
        date={<time dateTime="2026-04-22">April 22, 2026</time>}
      />
      <ResourceCard
        href="#"
        title="Excepteur sint occaecat cupidatat non proident"
        description="Sunt in culpa qui officia deserunt mollit anim id est laborum, sed ut perspiciatis unde omnis iste natus error sit voluptatem accusantium doloremque laudantium."
        author="Elit Tempor"
        date={<time dateTime="2026-03-19">March 19, 2026</time>}
      />
    </Grid>
  ),
  play: async ({ canvas }) => {
    const bottom = (text: string) => canvas.getByText(text).getBoundingClientRect().bottom;
    await expect(bottom("June 18, 2026")).toBeCloseTo(bottom("April 22, 2026"), 0);
  },
};

/** With more than one kind in a row, each says what it is. An `external` one has an arrow. */
export const Kinds: Story = {
  parameters: { controls: { disable: true }, maxWidth: "76rem" },
  render: () => (
    <Grid columns={{ base: 1, lg: 3 }} gap="lg">
      <ResourceCard
        href="#"
        kind="Lorem"
        icon={HiOutlineVideoCamera}
        title="Lorem ipsum dolor sit amet"
        description="Sed do eiusmod tempor incididunt ut labore et dolore magna aliqua."
        date={<time dateTime="2026-06-18">June 18, 2026</time>}
      />
      <ResourceCard
        href="#"
        kind="Ipsum"
        icon={HiOutlineDocumentText}
        tone="oceanBlue"
        title="Duis aute irure dolor"
        description="In reprehenderit in voluptate velit esse cillum dolore eu fugiat."
        date={<time dateTime="2026-04-22">April 22, 2026</time>}
      />
      <ResourceCard
        href="https://example.com"
        external
        kind="Dolor"
        icon={HiOutlineBookOpen}
        tone="orange"
        title="Excepteur sint occaecat"
        description="Sunt in culpa qui officia deserunt mollit anim id est laborum."
        date={<time dateTime="2026-03-19">March 19, 2026</time>}
      />
    </Grid>
  ),
};

/** On a phone. */
export const Phone: Story = {
  globals: { viewport: { value: "mobile1" } },
  parameters: { chromatic: { modes: phoneModes } },
};
