import type { Meta, StoryObj } from "@storybook/react-vite";
import { expect } from "storybook/test";

import Stack from "../Stack";
import Alert from "./";

const meta = {
  title: "Components/Alert",
  component: Alert,
  args: {
    tone: "danger",
    children: "We couldn't reach our server. Try again in a minute.",
  },
} satisfies Meta<typeof Alert>;

export default meta;
type Story = StoryObj<typeof meta>;

/** A failure, read out as it appears. */
export const Default: Story = {
  play: async ({ canvas }) => {
    await expect(canvas.getByRole("alert")).toHaveTextContent(
      "We couldn't reach our server.",
    );
  },
};

/** Each tone. Info and success are read out politely, as a status. */
export const Tones: Story = {
  tags: ["!autodocs"],
  render: () => (
    <Stack gap="sm">
      <Alert tone="info">The cache is warming up.</Alert>
      <Alert tone="success">Settings saved.</Alert>
      <Alert tone="warning">This token expires tomorrow.</Alert>
      <Alert tone="danger">That name is already taken.</Alert>
    </Stack>
  ),
  play: async ({ canvas }) => {
    await expect(canvas.getAllByRole("status")).toHaveLength(2);
    await expect(canvas.getAllByRole("alert")).toHaveLength(2);
  },
};
