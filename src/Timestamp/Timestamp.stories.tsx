import type { Meta, StoryObj } from "@storybook/react-vite";
import { expect, fn, userEvent, within } from "storybook/test";

import { phoneModes } from "../../.storybook/modes";
import Stack from "../Stack";
import { Text } from "../stories";
import Timestamp from "./";

// A fixed "now", and the reader's zone, so the words don't change between runs.
const now = new Date("2026-12-17T23:30:00Z");

const meta = {
  title: "Molecules/Timestamp",
  component: Timestamp,
  args: {
    date: "2026-12-17T21:01:00Z",
    label: "Updated",
    now,
    timeZone: "America/New_York",
    onZoneChange: fn(),
  },
  argTypes: {
    variant: { control: "inline-radio", options: ["plain", "pill"] },
    zone: { control: "inline-radio", options: [undefined, "local", "utc"] },
    date: { control: false },
    now: { control: false },
  },
} satisfies Meta<typeof Timestamp>;

export default meta;
type Story = StoryObj<typeof meta>;

/**
 * A time, said the way a person would, in the reader's own time, with a
 * choice of UTC beside it.
 */
export const Default: Story = {
  play: async ({ args, canvasElement }) => {
    const canvas = within(canvasElement);
    const time = canvasElement.querySelector("time");
    await expect(time).toHaveTextContent("today at 4:01 PM");
    await expect(time).toHaveAttribute("datetime", "2026-12-17T21:01:00.000Z");

    const zones = canvas.getByRole("group", { name: "Time zone" });
    await expect(within(zones).getByRole("button", { name: "Local" })).toHaveAttribute(
      "aria-pressed",
      "true",
    );
    await userEvent.click(within(zones).getByRole("button", { name: "UTC" }));
    await expect(time).toHaveTextContent("today at 21:01 UTC");
    await expect(args.onZoneChange).toHaveBeenCalledWith("utc");
  },
};

/** Framed, with a dot: how fresh the page is, at its top. */
export const Pill: Story = {
  args: { variant: "pill" },
};

/** UTC to start with: the same for every reader. */
export const Utc: Story = {
  args: { defaultZone: "utc" },
};

/** The day before, in the reader's time. */
export const Yesterday: Story = {
  args: { date: "2026-12-16T14:20:00Z" },
};

/** Earlier this week: the day's name. Earlier still: the date, and the year once it's another. */
export const Older: Story = {
  render: (args) => (
    <Stack gap="sm">
      <Timestamp {...args} date="2026-12-14T09:05:00Z" />
      <Timestamp {...args} date="2026-11-03T18:45:00Z" />
      <Timestamp {...args} date="2025-06-30T12:00:00Z" />
    </Stack>
  ),
  play: async ({ canvasElement }) => {
    const times = [...canvasElement.querySelectorAll("time")].map((t) => t.textContent);
    await expect(times).toEqual([
      "on Monday at 4:05 AM",
      "on Nov 3 at 1:45 PM",
      "on Jun 30, 2025 at 8:00 AM",
    ]);
  },
};

/** In a sentence, with no choice of zone. */
export const InText: Story = {
  render: (args) => (
    <Text>
      Lorem ipsum dolor sit amet, <Timestamp {...args} label="published" switchable={false} />.
    </Text>
  ),
};

/** On a phone, the choice wraps under the time when it must. */
export const Narrow: Story = {
  args: { variant: "pill", date: "2026-11-03T18:45:00Z", label: "Last updated" },
  globals: { viewport: { value: "mobile1" } },
  parameters: { chromatic: { modes: phoneModes } },
};
