import type { Meta, StoryObj } from "@storybook/react-vite";
import { expect } from "storybook/test";

import Stack from "../Stack";
import { withWidth } from "../stories";
import Alert from "./";

const meta = {
  title: "Molecules/Alert",
  component: Alert,
  args: {
    tone: "danger",
    children: "Lorem ipsum dolor sit amet. Consectetur adipiscing elit.",
  },
} satisfies Meta<typeof Alert>;

export default meta;
type Story = StoryObj<typeof meta>;

/** A failure, read out as it appears. */
export const Default: Story = {
  play: async ({ canvas }) => {
    await expect(canvas.getByRole("alert")).toHaveTextContent(
      "Lorem ipsum dolor sit amet.",
    );
  },
};

/** Each tone. Info and success are read out politely, as a status. */
export const Tones: Story = {
  tags: ["!autodocs"],
  render: () => (
    <Stack gap="sm">
      <Alert tone="info">Lorem ipsum dolor sit.</Alert>
      <Alert tone="success">Consectetur adipiscing.</Alert>
      <Alert tone="warning">Sed do eiusmod tempor.</Alert>
      <Alert tone="danger">Ut enim ad minim veniam.</Alert>
    </Stack>
  ),
  play: async ({ canvas }) => {
    await expect(canvas.getAllByRole("status")).toHaveLength(2);
    await expect(canvas.getAllByRole("alert")).toHaveLength(2);
  },
};

/** Text that wraps: the icon stays by the first line. */
export const MultiLine: Story = {
  args: {
    children:
      "Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris.",
  },
  decorators: [withWidth("24rem")],
};
