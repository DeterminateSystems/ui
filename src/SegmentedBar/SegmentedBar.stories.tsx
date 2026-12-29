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

/** Big parts and slivers, in statuses, soft shades and brand colors. */
const varied: Segment[] = [
  { key: "consectetur", label: "Consectetur", value: 412, tone: "success", soft: true },
  { key: "lorem", label: "Lorem", value: 1044, tone: "success" },
  { key: "ipsum", label: "Ipsum", value: 186, tone: "info" },
  { key: "tempor", label: "Tempor", value: 74, tone: "info", soft: true },
  { key: "dolor", label: "Dolor", value: 238, tone: "highlight" },
  { key: "sit", label: "Sit", value: 121, tone: "magenta" },
  { key: "adipiscing", label: "Adipiscing", value: 305, tone: "warning" },
  { key: "eiusmod", label: "Eiusmod", value: 58, tone: "orange" },
  { key: "amet", label: "Amet", value: 0, tone: "oceanBlue" },
  { key: "sed", label: "Sed", value: 1, tone: "danger" },
  { key: "elit", label: "Elit", value: 267 },
];

const tones = ["neutral", "info", "success", "highlight", "warning", "danger"] as const;

const meta = {
  title: "Molecules/SegmentedBar",
  component: SegmentedBar,
  args: { label: "Lorem", segments },
  argTypes: { size: { control: "inline-radio", options: ["sm", "md"] } },
} satisfies Meta<typeof SegmentedBar>;

export default meta;
type Story = StoryObj<typeof meta>;

/** One in 2,706 still shows, and a part at 0 is left out. */
export const Default: Story = {
  decorators: [withWidth("64rem")],
  args: { segments: varied },
  play: async ({ canvas }) => {
    await expect(canvas.getByRole("img")).toHaveAccessibleName(
      "Lorem: 412 Consectetur, 1,044 Lorem, 186 Ipsum, 74 Tempor, 238 Dolor, 121 Sit, 305 Adipiscing, 58 Eiusmod, 1 Sed, 267 Elit",
    );
  },
};

/** With its legend, whose entries can be links. */
export const WithLegend: Story = {
  // The width goes last, so outermost: the page centers it, and would shrink the links' wrapper.
  decorators: [withInertLinks, withWidth("40rem")],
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
  decorators: [withWidth("40rem")],
  args: {
    total: 100,
    segments: [{ key: "lorem", label: "Lorem", value: 64, tone: "info" }],
  },
  play: async ({ canvas }) => {
    await expect(canvas.getByRole("img")).toHaveAccessibleName("Lorem: 64 Lorem of 100");
  },
};

/** `md`, and `sm` for a table's row. */
export const Sizes: Story = {
  decorators: [withWidth("40rem")],
  parameters: { controls: { disable: true } },
  render: (args) => (
    <Stack>
      <SegmentedBar {...args} />
      <SegmentedBar {...args} size="sm" />
    </Stack>
  ),
};

/** With nothing in it yet: only the track. */
export const Empty: Story = {
  decorators: [withWidth("40rem")],
  args: { segments: [] },
  play: async ({ canvas }) => {
    await expect(canvas.getByRole("img")).toHaveAccessibleName("Lorem: 0");
  },
};

/** Every tone and its paler shade: statuses, then the brand's colors. */
export const Tones: Story = {
  decorators: [withWidth("40rem")],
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
