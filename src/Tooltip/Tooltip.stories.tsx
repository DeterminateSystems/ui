import type { Meta, StoryObj } from "@storybook/react-vite";
import {
  HiArrowDownTray,
  HiCheckCircle,
  HiClipboard,
  HiShare,
  HiStar,
  HiXCircle,
} from "react-icons/hi2";
import { expect, userEvent, waitFor, within } from "storybook/test";

import { desktopModes } from "../../.storybook/modes";
import Button from "../Button";
import Group from "../Group";
import Stack from "../Stack";
import { Padding, Text } from "../stories";
import Tooltip from "./";

const meta = {
  title: "Atoms/Tooltip",
  component: Tooltip,
  args: { content: "Lorem ipsum", side: "top", children: null },
  argTypes: {
    side: { control: "inline-radio", options: ["top", "bottom", "left", "right"] },
    children: { control: false },
  },
  render: (args) => (
    <Tooltip {...args}>
      <Button variant="ghost" icon={<HiClipboard />} aria-label="Lorem ipsum" />
    </Tooltip>
  ),
} satisfies Meta<typeof Tooltip>;

export default meta;
type Story = StoryObj<typeof meta>;

/**
 * Over an icon button: what it does, for anyone who can't guess from the
 * icon. It shows on hover, and on focus from the keyboard.
 */
export const Default: Story = {
  // Closed, it's only an icon: `Open` is what Chromatic captures.
  parameters: { chromatic: { disableSnapshot: true } },
  play: async ({ canvasElement }) => {
    const body = within(canvasElement.ownerDocument.body);
    await userEvent.tab();
    await expect(within(canvasElement).getByRole("button", { name: "Lorem ipsum" })).toHaveFocus();
    const tip = await body.findByText("Lorem ipsum", { selector: "[data-open] *, [data-open]" });
    // Once it's faded in.
    await waitFor(async () => {
      await expect(tip).toBeVisible();
    });

    await userEvent.keyboard("{Escape}");
    await waitFor(async () => {
      await expect(
        body.queryByText("Lorem ipsum", { selector: "[data-open] *, [data-open]" }),
      ).toBeNull();
    });
  },
};

/** Over text, the exact value behind a short one: a dotted rule says there's more. */
export const OverText: Story = {
  render: () => (
    <Text>
      Lorem ipsum, updated <Tooltip content="2026-12-14 09:41:07 UTC">3 days ago</Tooltip>.
    </Text>
  ),
  play: async ({ canvasElement }) => {
    const body = within(canvasElement.ownerDocument.body);
    await userEvent.tab();
    await expect(within(canvasElement).getByText("3 days ago")).toHaveFocus();
    const tip = await body.findByText("2026-12-14 09:41:07 UTC");
    await waitFor(async () => {
      await expect(tip).toBeVisible();
    });
  },
};

/** `disabled`, over text: plain text, with no rule under it and no stop for the keyboard. */
export const DisabledOverText: Story = {
  // Only a line of text.
  parameters: { chromatic: { disableSnapshot: true } },
  render: () => (
    <Text>
      Lorem ipsum, updated{" "}
      <Tooltip content="2026-12-14 09:41:07 UTC" disabled>
        3 days ago
      </Tooltip>
      .
    </Text>
  ),
  play: async ({ canvasElement }) => {
    await expect(within(canvasElement).getByText(/3 days ago/)).toHaveTextContent(
      "Lorem ipsum, updated 3 days ago.",
    );
    await expect(canvasElement.querySelector("[tabindex]")).toBeNull();
  },
};

/** Over an icon that means something on its own, like a permission's. */
export const OnIcons: Story = {
  // Closed, it's only an icon: `Open` is what Chromatic captures.
  parameters: { chromatic: { disableSnapshot: true } },
  render: () => (
    <Group gap="md">
      <Tooltip content="Enabled">
        <Button variant="ghost" size="sm" icon={<HiCheckCircle />} aria-label="Enabled" />
      </Tooltip>
      <Tooltip content="Disabled">
        <Button variant="ghost" size="sm" icon={<HiXCircle />} aria-label="Disabled" />
      </Tooltip>
    </Group>
  ),
};

/**
 * In a group, inside `Tooltip.Provider`: once one has shown, the next shows
 * at once as the pointer moves along.
 */
export const Toolbar: Story = {
  // Closed, it's only an icon: `Open` is what Chromatic captures.
  parameters: { chromatic: { disableSnapshot: true } },
  render: () => (
    <Tooltip.Provider>
      <Group gap="xxs">
        <Tooltip content="Star">
          <Button variant="ghost" size="sm" icon={<HiStar />} aria-label="Star" />
        </Tooltip>
        <Tooltip content="Share">
          <Button variant="ghost" size="sm" icon={<HiShare />} aria-label="Share" />
        </Tooltip>
        <Tooltip content="Download">
          <Button variant="ghost" size="sm" icon={<HiArrowDownTray />} aria-label="Download" />
        </Tooltip>
      </Group>
    </Tooltip.Provider>
  ),
};

/** `delay` on the `Tooltip.Provider`, for every tooltip in it that doesn't set its own. */
export const ProviderDelay: Story = {
  // Closed, it's only an icon: `Open` is what Chromatic captures.
  parameters: { chromatic: { disableSnapshot: true } },
  render: () => (
    <Tooltip.Provider delay={1000}>
      <Tooltip content="Star">
        <Button variant="ghost" icon={<HiStar />} aria-label="Star" />
      </Tooltip>
    </Tooltip.Provider>
  ),
  play: async ({ canvasElement }) => {
    const body = within(canvasElement.ownerDocument.body);
    await userEvent.hover(within(canvasElement).getByRole("button", { name: "Star" }));
    // Past the default of 300, and short of the provider's.
    await new Promise((resolve) => {
      setTimeout(resolve, 600);
    });
    await expect(body.queryByText("Star")).toBeNull();
    await expect(await body.findByText("Star", {}, { timeout: 3000 })).toBeInTheDocument();
  },
};

/** Longer content wraps, no wider than a few words a line. */
export const LongContent: Story = {
  // Closed, it's only an icon: `Open` is what Chromatic captures.
  parameters: { chromatic: { disableSnapshot: true } },
  args: {
    content:
      "Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt.",
  },
};

/** `bottom`, and the rest from the controls. */
export const Bottom: Story = {
  // Closed, it's only an icon: `Open` is what Chromatic captures.
  parameters: { chromatic: { disableSnapshot: true } },
  args: { side: "bottom" },
};

/** Already showing: each side, longer content, and over text. */
export const Open: Story = {
  // Not on a phone: it doesn't show on touch.
  parameters: { controls: { disable: true }, chromatic: { modes: desktopModes } },
  tags: ["!autodocs"],
  render: () => (
    <Padding block="xl">
      <Stack gap="4xl" align="center">
        <Group gap="4xl">
          <Tooltip content="Lorem ipsum" side="left" open>
            <Button variant="ghost" icon={<HiStar />} aria-label="Left" />
          </Tooltip>
          <Tooltip content="Lorem ipsum" side="top" open>
            <Button variant="ghost" icon={<HiClipboard />} aria-label="Top" />
          </Tooltip>
          <Tooltip content="Lorem ipsum" side="bottom" open>
            <Button variant="ghost" icon={<HiShare />} aria-label="Bottom" />
          </Tooltip>
          <Tooltip content="Lorem ipsum" side="right" open>
            <Button variant="ghost" icon={<HiArrowDownTray />} aria-label="Right" />
          </Tooltip>
        </Group>
        <Tooltip
          content="Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt."
          side="bottom"
          open
        >
          <Button variant="ghost" icon={<HiCheckCircle />} aria-label="Long content" />
        </Tooltip>
      </Stack>
    </Padding>
  ),
  play: async ({ canvasElement }) => {
    const body = within(canvasElement.ownerDocument.body);
    await waitFor(async () => expect(body.getAllByText("Lorem ipsum")).toHaveLength(4));
    for (const tip of body.getAllByText("Lorem ipsum")) {
      await waitFor(async () => expect(tip).toBeVisible());
    }
  },
};
