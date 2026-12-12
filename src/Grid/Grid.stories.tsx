import type { Meta, StoryObj } from "@storybook/react-vite";

import { phoneModes } from "../../.storybook/modes";
import { Placeholder, withWidth } from "../stories";
import Grid from "./";

const meta = {
  title: "Layout/Grid",
  component: Grid,
  decorators: [withWidth("48rem")],
  argTypes: {
    gap: {
      control: "inline-radio",
      options: ["none", "xxs", "xs", "sm", "md", "lg", "xl"],
    },
  },
  args: {
    minChildWidth: "12rem",
    children: Array.from({ length: 6 }, (_, i) => (
      <Placeholder key={i}>Cell {i + 1}</Placeholder>
    )),
  },
} satisfies Meta<typeof Grid>;

export default meta;
type Story = StoryObj<typeof meta>;

/** As many columns as fit: resize the preview to see it drop them. */
export const Default: Story = {};

/** A fixed number of columns, whatever the width. */
export const Columns: Story = { args: { columns: 3 } };

/** On a phone: one column. */
export const Narrow: Story = {
  globals: { viewport: { value: "mobile1" } },
  parameters: { chromatic: { modes: phoneModes } },
};
