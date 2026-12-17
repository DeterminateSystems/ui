import type { Meta, StoryObj } from "@storybook/react-vite";
import { FaLinkedin } from "react-icons/fa6";
import { SiBluesky, SiDiscord, SiGithub, SiMastodon, SiX, SiYoutube } from "react-icons/si";
import { expect, within } from "storybook/test";

import { withInertLinks, withWidth } from "../stories";
import SocialLinks from "./";

const meta = {
  title: "Molecules/SocialLinks",
  component: SocialLinks,
  args: { "aria-label": "Lorem Ipsum elsewhere", size: "sm" },
  argTypes: { size: { control: "inline-radio", options: ["sm", "md"] } },
  decorators: [withInertLinks, withWidth("20rem")],
  render: (args) => (
    <SocialLinks {...args}>
      <SocialLinks.Link href="https://github.com" label="GitHub" icon={SiGithub} />
      <SocialLinks.Link href="https://x.com" label="X" icon={SiX} />
      <SocialLinks.Link href="https://linkedin.com" label="LinkedIn" icon={FaLinkedin} />
      <SocialLinks.Link href="https://bsky.app" label="Bluesky" icon={SiBluesky} />
      <SocialLinks.Link href="https://joinmastodon.org" label="Mastodon" icon={SiMastodon} />
      <SocialLinks.Link href="https://discord.com" label="Discord" icon={SiDiscord} />
      <SocialLinks.Link href="https://youtube.com" label="YouTube" icon={SiYoutube} />
    </SocialLinks>
  ),
} satisfies Meta<typeof SocialLinks>;

export default meta;
type Story = StoryObj<typeof meta>;

/** Each a quiet icon button, firming up on hover, that opens in a new tab. */
export const Default: Story = {
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);
    await expect(
      within(canvas.getByRole("list", { name: "Lorem Ipsum elsewhere" })).getAllByRole("listitem"),
    ).toHaveLength(7);
    const github = canvas.getByRole("link", { name: "GitHub (opens in a new tab)" });
    await expect(github).toHaveAttribute("target", "_blank");
    await expect(github).toHaveAttribute("rel", "noopener noreferrer");
  },
};

/** Larger, beside larger text. */
export const Medium: Story = { args: { size: "md" } };

/** Spread across the width, on a phone only with `spread="phone"`. */
export const Spread: Story = {
  args: { spread: true },
};
