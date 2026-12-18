import type { Meta, StoryObj } from "@storybook/react-vite";
import { HiBolt, HiCheckBadge, HiClock, HiShieldExclamation } from "react-icons/hi2";
import { expect, within } from "storybook/test";

import { phoneModes } from "../../.storybook/modes";
import { Width, withInertLinks } from "../stories";
import Stat from "./";

const meta = {
  title: "Molecules/Stat",
  component: Stat,
  args: {
    label: "Lorem ipsum dolor",
    value: 946,
    tone: "success",
    icon: <HiCheckBadge />,
    delta: { value: 12, unit: "%", label: "vs sit amet" },
  },
  argTypes: {
    tone: { control: "inline-radio", options: ["neutral", "info", "success", "warning", "danger"] },
    icon: { control: false },
    value: { control: "number" },
    variant: { control: "inline-radio", options: ["card", "plain"] },
  },
  decorators: [
    withInertLinks,
    // A card's width, or a story's own `maxWidth`, like the dashboard row's.
    (Story, { parameters }) => (
      <Width max={typeof parameters.maxWidth === "string" ? parameters.maxWidth : "20rem"}>
        <Story />
      </Width>
    ),
  ],
} satisfies Meta<typeof Stat>;

export default meta;
type Story = StoryObj<typeof meta>;

/** A number with its name, in its tone's color, an icon in the corner and how it changed. */
export const Default: Story = {
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);
    await expect(canvas.getByText("946")).toBeVisible();
    await expect(canvas.getByText(/Up/)).toBeInTheDocument();
  },
};

/**
 * A dashboard's row: each a link to what it counts, the whole card the
 * link, its border firming up on hover. Fewer open is good news, so its
 * fall is green.
 */
export const Dashboard: Story = {
  parameters: { maxWidth: "64rem" },
  render: () => (
    <Stat.Group>
      <Stat
        label="Lorem ipsum dolor"
        value={946}
        tone="success"
        icon={<HiCheckBadge />}
        delta={{ value: 12, unit: "%", label: "vs last sit" }}
        href="/lorem"
      />
      <Stat
        label="Consectetur adipiscing"
        value={37}
        tone="warning"
        icon={<HiShieldExclamation />}
        delta={{ value: -8, label: "since amet", good: "down" }}
        href="/consectetur"
      />
      <Stat
        label="Sed do eiusmod"
        value={3.2}
        suffix="days"
        tone="info"
        icon={<HiClock />}
        delta={{ value: 0, label: "unchanged" }}
        href="/eiusmod"
      />
      <Stat
        label="Tempor incididunt"
        value={12_480}
        compact
        icon={<HiBolt />}
        description="Ut labore et dolore magna"
        href="/tempor"
      />
    </Stat.Group>
  ),
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);
    const links = canvas.getAllByRole("link");
    await expect(links).toHaveLength(4);
    await expect(links[0]).toHaveAccessibleName(/Lorem ipsum dolor.*946/);
    await expect(canvas.getByText("12.5K")).toBeVisible();
    await expect(within(links[1]).getByText(/Down/)).toBeInTheDocument();
  },
};

/**
 * `plain`: no frame, set straight into a page, a row of them under a
 * heading, say. As links, their labels firm up on hover.
 */
export const PlainRow: Story = {
  parameters: { maxWidth: "64rem" },
  render: () => (
    <Stat.Group>
      <Stat
        variant="plain"
        label="Lorem ipsum dolor"
        value={946}
        tone="success"
        delta={{ value: 12, unit: "%", label: "vs last sit" }}
        href="/lorem"
      />
      <Stat
        variant="plain"
        label="Consectetur adipiscing"
        value={37}
        tone="warning"
        delta={{ value: -8, label: "since amet", good: "down" }}
        href="/consectetur"
      />
      <Stat variant="plain" label="Sed do eiusmod" value={3.2} suffix="days" tone="info" />
      <Stat variant="plain" label="Tempor incididunt" value={12_480} compact />
    </Stat.Group>
  ),
  play: async ({ canvasElement }) => {
    await expect(within(canvasElement).getAllByRole("link")).toHaveLength(2);
  },
};

/** Just the number and its name, quiet, with no icon or change. */
export const Plain: Story = {
  args: { tone: "neutral", icon: undefined, delta: undefined, value: 128 },
};

/** A link with no icon: an arrow in the corner says where it goes. */
export const Link: Story = {
  args: { icon: undefined, href: "/lorem" },
};

/** Something going the wrong way, in red. */
export const Rising: Story = {
  args: {
    label: "Consectetur adipiscing",
    value: 54,
    tone: "danger",
    icon: <HiShieldExclamation />,
    delta: { value: 9, label: "this sit", good: "down" },
  },
};

/** On a phone, the row stacks, one to a line. */
export const Narrow: Story = {
  ...Dashboard,
  globals: { viewport: { value: "mobile1" } },
  parameters: { maxWidth: "64rem", chromatic: { modes: phoneModes } },
};
