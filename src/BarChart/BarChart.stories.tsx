import type { Meta, StoryObj } from "@storybook/react-vite";
import { expect, within } from "storybook/test";

import { phoneModes } from "../../.storybook/modes";
import { formatShare } from "../PieChart";
import { withWidth } from "../stories";
import { colors } from "../theme/tokens.stylex";
import BarChart from "./";

const meta = {
  title: "Molecules/BarChart",
  component: BarChart,
  args: {
    "aria-label": "Lorem by ipsum",
    unit: "Lorem",
    data: [
      { key: "a", label: "Lorem", value: 412 },
      { key: "b", label: "Ipsum", value: 238 },
      { key: "c", label: "Dolor", value: 121 },
      { key: "d", label: "Sit", value: 47 },
      { key: "e", label: "Amet", value: 18 },
    ],
  },
  argTypes: { data: { control: false }, format: { control: false } },
  decorators: [withWidth("32rem")],
} satisfies Meta<typeof BarChart>;

export default meta;
type Story = StoryObj<typeof meta>;

/** A column per category, one color for one measure, its value over it and its name under it. */
export const Default: Story = {
  play: async ({ canvasElement }) => {
    const items = [...canvasElement.querySelectorAll("li")].map((li) => li.textContent);
    await expect(items).toEqual(["Lorem: 412", "Ipsum: 238", "Dolor: 121", "Sit: 47", "Amet: 18"]);
    await expect(
      within(canvasElement).getByRole("img", { name: "Lorem by ipsum" }),
    ).toBeInTheDocument();
  },
};

/** Shares of one whole, each with a second line under its name. */
export const Shares: Story = {
  args: {
    format: formatShare,
    unit: "Share",
    data: [
      { key: "0", label: "Lorem", sublabel: "0 ipsum", value: 0.42 },
      { key: "1", label: "Dolor", sublabel: "1 ipsum", value: 0.27 },
      { key: "2", label: "2–3", sublabel: "sit amet", value: 0.16 },
      { key: "4", label: "4–7", sublabel: "sit amet", value: 0.09 },
      { key: "8", label: "8–30", sublabel: "sit amet", value: 0.05 },
      { key: "31", label: "Over 30", sublabel: "sit amet", value: 0.01 },
    ],
  },
};

/** Bars that are states, each in its state's color. */
export const StatusColors: Story = {
  args: {
    data: [
      { key: "low", label: "Lorem", value: 120, color: colors.info },
      { key: "medium", label: "Ipsum", value: 84, color: colors.warning },
      { key: "high", label: "Dolor", value: 31, color: colors.danger },
    ],
  },
};

/** Shorter. */
export const Short: Story = {
  args: { height: 160 },
};

/** On a phone, the columns narrow with the width. */
export const Narrow: Story = {
  ...Shares,
  globals: { viewport: { value: "mobile1" } },
  parameters: { chromatic: { modes: phoneModes } },
};
