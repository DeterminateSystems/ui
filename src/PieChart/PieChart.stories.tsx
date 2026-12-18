import type { Meta, StoryObj } from "@storybook/react-vite";
import { expect, within } from "storybook/test";

import { phoneModes } from "../../.storybook/modes";
import { withWidth } from "../stories";
import { colors } from "../theme/tokens.stylex";
import PieChart from "./";

const meta = {
  title: "Molecules/PieChart",
  component: PieChart,
  args: {
    "aria-label": "Lorem by ipsum",
    totalLabel: "lorem",
    unit: "Lorem",
    data: [
      { key: "a", label: "Lorem", value: 412 },
      { key: "b", label: "Ipsum", value: 238 },
      { key: "c", label: "Dolor sit", value: 121 },
      { key: "d", label: "Amet", value: 47 },
    ],
  },
  argTypes: { data: { control: false } },
  decorators: [withWidth("20rem")],
} satisfies Meta<typeof PieChart>;

export default meta;
type Story = StoryObj<typeof meta>;

/**
 * A ring with the total in its hole, each part in the series' colors in
 * order, and every part's count and share listed under it.
 */
export const Default: Story = {
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);
    const list = canvas.getByRole("list", { name: "Lorem by ipsum: count and share" });
    const rows = within(list).getAllByRole("listitem");
    await expect(rows).toHaveLength(4);
    await expect(rows[0]).toHaveTextContent("Lorem41250%");
    await expect(canvas.getByText("818")).toBeInTheDocument();
  },
};

/** A pie, with no hole, and so no total. */
export const Pie: Story = {
  args: { hole: 0 },
};

/** Parts that are states, painted with the states' own colors. */
export const StatusColors: Story = {
  args: {
    data: [
      { key: "fixed", label: "Lorem", value: 946, color: colors.success },
      { key: "open", label: "Ipsum", value: 37, color: colors.warning },
    ],
  },
};

/** Six parts, the most it takes: past that, fold the rest into "Other". */
export const SixParts: Story = {
  args: {
    data: [
      { key: "a", label: "Lorem", value: 320 },
      { key: "b", label: "Ipsum", value: 240 },
      { key: "c", label: "Dolor", value: 160 },
      { key: "d", label: "Sit amet", value: 120 },
      { key: "e", label: "Consectetur", value: 80 },
      { key: "f", label: "Other", value: 40 },
    ],
  },
};

/** A part at zero stays in the list, but takes no room, or gap, in the ring. */
export const WithZero: Story = {
  args: {
    data: [
      { key: "a", label: "Lorem", value: 12 },
      { key: "b", label: "Ipsum", value: 0 },
      { key: "c", label: "Dolor", value: 3 },
    ],
  },
  play: async ({ canvasElement }) => {
    const rows = within(canvasElement).getAllByRole("listitem");
    await expect(rows[1]).toHaveTextContent("Ipsum00%");
  },
};

/** On a phone. */
export const Narrow: Story = {
  globals: { viewport: { value: "mobile1" } },
  parameters: { chromatic: { modes: phoneModes } },
};
