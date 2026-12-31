import type { Meta, StoryObj } from "@storybook/react-vite";
import { expect } from "storybook/test";

import { withWidth } from "../stories";
import YouTubeEmbed from "./";

const meta = {
  title: "Atoms/YouTubeEmbed",
  component: YouTubeEmbed,
  args: { id: "0yb05mq9lLM", title: "Lorem ipsum" },
  decorators: [withWidth("42rem")],
  // YouTube's player changes from one visit to the next.
  parameters: { chromatic: { disableSnapshot: true } },
} satisfies Meta<typeof YouTubeEmbed>;

export default meta;
type Story = StoryObj<typeof meta>;

/** As wide as what it's in, at 16 to 9. */
export const Default: Story = {
  play: async ({ canvas }) => {
    const { width, height } = canvas.getByTitle("Lorem ipsum").getBoundingClientRect();
    await expect(width / height).toBeCloseTo(16 / 9, 1);
  },
};
