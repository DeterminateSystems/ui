import type { Meta, StoryObj } from "@storybook/react-vite";
import { expect } from "storybook/test";

import { SatoriImage } from "../stories/satori";
import OgImage, { ogImageFonts, ogImageSize } from "./";

const meta = {
  title: "Templates/OgImage",
  component: OgImage,
  args: {
    title: "Lorem ipsum dolor",
    description: "Consectetur adipiscing elit, sed do eiusmod tempor.",
    domain: "determinate.systems",
  },
  render: (args) => (
    <SatoriImage alt={args.title} {...ogImageSize} fonts={ogImageFonts}>
      <OgImage {...args} />
    </SatoriImage>
  ),
} satisfies Meta<typeof OgImage>;

export default meta;
type Story = StoryObj<typeof meta>;

/** The card as satori draws it. */
export const Default: Story = {
  play: async ({ canvas }) => {
    const image = await canvas.findByRole("img", { name: "Lorem ipsum dolor" });
    await expect(image).toBeVisible();
  },
};

/** A long title steps down a size, to take two lines rather than three. */
export const LongTitle: Story = {
  args: {
    title: "Lorem ipsum dolor sit amet, consectetur adipiscing elit sed do",
  },
};

/** A long description stops at two lines. */
export const LongDescription: Story = {
  args: {
    description:
      "Consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris.",
  },
};

/** Only a title. */
export const TitleOnly: Story = {
  args: { description: undefined, domain: undefined },
};
