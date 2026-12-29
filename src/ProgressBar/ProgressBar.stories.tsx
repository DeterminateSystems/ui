import type { Meta, StoryObj } from "@storybook/react-vite";
import { expect } from "storybook/test";

import Stack from "../Stack";
import { withWidth } from "../stories";
import { BRAND_TONES } from "../theme/tones";
import ProgressBar from "./";

const tones = ["neutral", "info", "success", "highlight", "warning", "danger"] as const;

const meta = {
  title: "Atoms/ProgressBar",
  component: ProgressBar,
  decorators: [withWidth("40rem")],
  args: { label: "Lorem ipsum", value: 64 },
  argTypes: {
    value: { control: { type: "range", min: 0, max: 100 } },
    tone: { control: "inline-radio", options: [...tones, ...BRAND_TONES] },
    size: { control: "inline-radio", options: ["sm", "md"] },
  },
} satisfies Meta<typeof ProgressBar>;

export default meta;
type Story = StoryObj<typeof meta>;

/** Drag the value in the controls. */
export const Default: Story = {
  play: async ({ canvas }) => {
    const bar = canvas.getByRole("progressbar", { name: "Lorem ipsum" });
    await expect(bar).toHaveAttribute("aria-valuenow", "64");
    await expect(bar).toHaveAttribute("aria-valuetext", "64%");
  },
};

/** Out of something other than 100, and past the end, which stays full. */
export const OutOfTwelve: Story = {
  parameters: { controls: { disable: true } },
  render: () => (
    <Stack>
      <ProgressBar label="Lorem" value={3} max={12} />
      <ProgressBar label="Ipsum" value={3} max={12} valueText="3 of 12 dolor" />
      <ProgressBar label="Dolor" value={15} max={12} tone="success" />
    </Stack>
  ),
  play: async ({ canvas }) => {
    const text = (name: string) => canvas.getByRole("progressbar", { name });
    await expect(text("Lorem")).toHaveAttribute("aria-valuetext", "25%");
    await expect(text("Ipsum")).toHaveAttribute("aria-valuetext", "3 of 12 dolor");
    await expect(text("Dolor")).toHaveAttribute("aria-valuetext", "100%");
  },
};

/** When there's no telling how far along it is. */
export const Unknown: Story = {
  // It never holds still.
  parameters: { chromatic: { disableSnapshot: true } },
  args: { value: null },
  play: async ({ canvas }) => {
    await expect(canvas.getByRole("progressbar")).not.toHaveAttribute("aria-valuenow");
  },
};

/** `md`, and `sm` for a table's row. */
export const Sizes: Story = {
  parameters: { controls: { disable: true } },
  render: (args) => (
    <Stack>
      <ProgressBar {...args} />
      <ProgressBar {...args} size="sm" />
    </Stack>
  ),
};

/** Statuses, then the brand's colors. */
export const Tones: Story = {
  parameters: { controls: { disable: true } },
  render: (args) => (
    <Stack>
      {[...tones, ...BRAND_TONES].map((tone) => (
        <ProgressBar key={tone} {...args} label={tone} tone={tone} />
      ))}
    </Stack>
  ),
};
