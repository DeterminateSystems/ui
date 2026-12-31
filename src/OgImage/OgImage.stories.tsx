import type { Meta, StoryObj } from "@storybook/react-vite";
import { expect, waitFor } from "storybook/test";

import Stack from "../Stack";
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
  play: async ({ args, canvas }) => {
    const image = await canvas.findByRole<HTMLImageElement>("img", { name: args.title });
    await waitFor(async () => expect(image.naturalWidth).toBeGreaterThan(0));
    await expect(image).toBeVisible();
  },
} satisfies Meta<typeof OgImage>;

export default meta;
type Story = StoryObj<typeof meta>;

/** The card as satori draws it. */
export const Default: Story = {};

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

const long = "Lorem ipsum dolor sit amet, consectetur adipiscing elit. ".repeat(6);

/** Text past the limit changes nothing: the title stops at three lines, the description at two. */
export const Clamped: Story = {
  tags: ["!dev"],
  parameters: { chromatic: { disableSnapshot: true } },
  render: () => (
    <Stack>
      {["short", "longer"].map((alt, index) => (
        <SatoriImage key={alt} alt={alt} {...ogImageSize} fonts={ogImageFonts}>
          <OgImage title={long.repeat(index + 1)} description={long.repeat(index + 1)} />
        </SatoriImage>
      ))}
    </Stack>
  ),
  play: async ({ canvas }) => {
    const short = await canvas.findByRole("img", { name: "short" });
    const longer = await canvas.findByRole("img", { name: "longer" });
    await expect(longer.getAttribute("src") === short.getAttribute("src")).toBe(true);
  },
};
