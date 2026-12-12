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

/** Resize the preview to see columns drop. */
export const Default: Story = {};

export const Columns: Story = { args: { columns: 3 } };

export const Narrow: Story = {
  globals: { viewport: { value: "mobile1" } },
  parameters: { chromatic: { modes: phoneModes } },
};
