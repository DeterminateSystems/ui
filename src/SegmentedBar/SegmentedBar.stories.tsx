import type { Meta, StoryObj } from "@storybook/react-vite";
import { expect } from "storybook/test";

import Stack from "../Stack";
import { withInertLinks, withWidth } from "../stories";
import { BRAND_TONES } from "../theme/tones";
import SegmentedBar, { type Segment } from "./";

const segments: Segment[] = [
  { key: "dolor", label: "Dolor", value: 202, tone: "success", soft: true },
  { key: "lorem", label: "Lorem", value: 1044, tone: "success" },
  { key: "ipsum", label: "Ipsum", value: 62, tone: "info" },
  { key: "amet", label: "Amet", value: 0, tone: "warning" },
  { key: "sit", label: "Sit", value: 1, tone: "danger" },
  { key: "elit", label: "Elit", value: 206 },
];

const tones = ["neutral", "info", "success", "highlight", "warning", "danger"] as const;

const meta = {
  title: "Molecules/SegmentedBar",
  component: SegmentedBar,
  decorators: [withWidth("40rem"), withInertLinks],
  args: { label: "Lorem", segments },
  argTypes: { size: { control: "inline-radio", options: ["sm", "md"] } },
} satisfies Meta<typeof SegmentedBar>;

export default meta;
type Story = StoryObj<typeof meta>;

/** One in 1,515 still shows, and a part at 0 is left out. */
export const Default: Story = {
  play: async ({ canvas }) => {
    await expect(canvas.getByRole("img")).toHaveAccessibleName(
      "Lorem: 202 Dolor, 1,044 Lorem, 62 Ipsum, 1 Sit, 206 Elit",
    );
  },
};

/** With its legend, whose entries can be links. */
export const WithLegend: Story = {
  args: {
    segments: segments.map((segment) => ({ ...segment, href: `#${segment.key}` })),
  },
  render: (args) => (
    <Stack gap="sm">
      <SegmentedBar {...args} />
      <SegmentedBar.Legend segments={args.segments} />
    </Stack>
  ),
  play: async ({ canvas }) => {
    await expect(canvas.getAllByRole("listitem")).toHaveLength(5);
    await expect(canvas.getByRole("link", { name: "1,044 Lorem" })).toHaveAttribute(
      "href",
      "#lorem",
    );
    await expect(canvas.queryByText("Amet")).toBeNull();
  },
};

/** With a `total`, what is left stays empty: a progress bar. */
export const Progress: Story = {
  args: {
    total: 100,
    segments: [{ key: "lorem", label: "Lorem", value: 64, tone: "info" }],
  },
  play: async ({ canvas }) => {
    await expect(canvas.getByRole("img")).toHaveAccessibleName("Lorem: 64 Lorem of 100");
  },
};

/** Both sizes, and one with nothing in it yet. */
export const Sizes: Story = {
  parameters: { controls: { disable: true } },
  render: (args) => (
    <Stack>
      <SegmentedBar {...args} />
      <SegmentedBar {...args} size="sm" />
      <SegmentedBar {...args} segments={[]} />
    </Stack>
  ),
};

/** Every tone and its paler shade: statuses, then the brand's colors. */
export const Tones: Story = {
  parameters: { controls: { disable: true } },
  render: () => (
    <Stack gap="xl">
      {[tones, BRAND_TONES].map((group) => {
        const parts = group.flatMap((tone): Segment[] => [
          { key: tone, label: tone, value: 2, tone },
          { key: `${tone}-soft`, label: `${tone}, soft`, value: 1, tone, soft: true },
        ]);
        return (
          <Stack key={group[0]} gap="sm">
            <SegmentedBar label="Tones" segments={parts} />
            <SegmentedBar.Legend segments={parts} />
          </Stack>
        );
      })}
    </Stack>
  ),
};
