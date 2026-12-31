import type { Meta, StoryObj } from "@storybook/react-vite";
import { HiMegaphone, HiShieldCheck, HiSparkles } from "react-icons/hi2";
import { expect, userEvent, within } from "storybook/test";

import { phoneModes } from "../../.storybook/modes";
import Stack from "../Stack";
import { withInertLinks } from "../stories";
import Banner from "./";

const meta = {
  title: "Organisms/Banner",
  component: Banner,
  parameters: { bleed: true },
  decorators: [withInertLinks],
  // Every story starts with its banner not yet dismissed.
  beforeEach: () => {
    for (const key of Object.keys(localStorage)) {
      if (key.startsWith("dismissed:lorem-")) {
        localStorage.removeItem(key);
      }
    }
  },
  args: {
    id: "lorem-2026-12",
    label: "New",
    href: "/lorem",
    children: "Lorem ipsum dolor sit amet, consectetur adipiscing elit",
  },
  argTypes: {
    tone: {
      control: "select",
      options: [
        "brand",
        "ocean",
        "violet",
        "magenta",
        "sunset",
        "amber",
        "ink",
        "gray",
        "neutral",
        "muted",
      ],
    },
    icon: { control: false },
    size: { control: "inline-radio", options: ["sm", "md", "lg", "xl", "2xl"] },
  },
} satisfies Meta<typeof Banner>;

export default meta;
type Story = StoryObj<typeof meta>;

/**
 * The brand's blue, a label, and a message that links on. Dismissing it
 * remembers its `id`, so it stays gone until the id changes. The test
 * dismisses it, then forgets that, so it ends showing.
 */
export const Default: Story = {
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);
    const banner = canvas.getByRole("region", { name: "Announcement" });
    await expect(within(banner).getByRole("link", { name: /Lorem ipsum dolor/ })).toHaveAttribute(
      "href",
      "/lorem",
    );

    await userEvent.click(canvas.getByRole("button", { name: "Dismiss announcement" }));
    await expect(canvas.queryByRole("region", { name: "Announcement" })).toBeNull();
    await expect(localStorage.getItem("dismissed:lorem-2026-12")).not.toBeNull();

    // Forgotten again, it comes back, so the story ends showing it.
    localStorage.removeItem("dismissed:lorem-2026-12");
    window.dispatchEvent(new Event("determinate-ui:dismiss"));
    await expect(await canvas.findByRole("region", { name: "Announcement" })).toBeVisible();
  },
};

/** Every tone: the brand's color pairs, then the grays. */
export const Tones: Story = {
  parameters: { controls: { disable: true } },
  render: () => (
    <Stack gap="xs">
      <Banner tone="brand" label="Brand" aria-label="Brand" href="/lorem">
        Lorem ipsum dolor sit amet
      </Banner>
      <Banner tone="ocean" label="Ocean" aria-label="Ocean" href="/lorem">
        Consectetur adipiscing elit
      </Banner>
      <Banner tone="violet" label="Violet" aria-label="Violet" icon={<HiSparkles />} href="/lorem">
        Sed do eiusmod tempor
      </Banner>
      <Banner tone="magenta" label="Magenta" aria-label="Magenta" href="/lorem">
        Incididunt ut labore
      </Banner>
      <Banner tone="sunset" label="Sunset" aria-label="Sunset" href="/lorem">
        Et dolore magna aliqua
      </Banner>
      <Banner tone="amber" label="Amber" aria-label="Amber" icon={<HiMegaphone />} href="/lorem">
        Ut enim ad minim veniam
      </Banner>
      <Banner tone="ink" label="Ink" aria-label="Ink" href="/lorem">
        Quis nostrud exercitation
      </Banner>
      <Banner tone="gray" label="Gray" aria-label="Gray" href="/lorem">
        Ullamco laboris nisi
      </Banner>
      <Banner tone="neutral" label="Neutral" aria-label="Neutral" href="/lorem">
        Ut aliquip ex ea commodo
      </Banner>
      <Banner tone="muted" label="Muted" aria-label="Muted" href="/lorem">
        Duis aute irure dolor
      </Banner>
    </Stack>
  ),
};

/** As wide as the page's widest content, to line up with a wide navbar. */
export const Wide: Story = {
  args: { id: "lorem-wide", size: "2xl" },
};

/** The page's text color turned around: dark on a light page, light on a dark one. */
export const Neutral: Story = {
  args: { tone: "neutral", id: "lorem-neutral", icon: <HiMegaphone />, label: undefined },
};

/** A quiet well with a rule under it, for something less pressing. */
export const Muted: Story = {
  args: { tone: "muted", id: "lorem-muted", label: undefined },
};

/** To another site: it opens in a new tab, and says so. */
export const External: Story = {
  args: {
    id: "lorem-external",
    href: "https://example.com/lorem",
    external: true,
    icon: <HiShieldCheck />,
    label: undefined,
  },
  play: async ({ canvasElement }) => {
    const link = within(canvasElement).getByRole("link", {
      name: /Lorem ipsum dolor.*\(opens in a new tab\)/,
    });
    await expect(link).toHaveAttribute("target", "_blank");
  },
};

/** Without an `id`, there's no dismissing it: for something everyone must see. */
export const NotDismissible: Story = {
  args: { id: undefined, href: undefined, label: undefined, tone: "muted" },
  play: async ({ canvasElement }) => {
    await expect(
      within(canvasElement).queryByRole("button", { name: "Dismiss announcement" }),
    ).toBeNull();
  },
};

/** On a phone, a long message wraps, starting at the start, beside the button. */
export const Narrow: Story = {
  args: {
    id: "lorem-narrow",
    children:
      "Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt",
  },
  globals: { viewport: { value: "mobile1" } },
  parameters: { chromatic: { modes: phoneModes } },
};
