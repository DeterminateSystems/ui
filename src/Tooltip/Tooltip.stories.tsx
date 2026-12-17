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

import Button from "../Button";
import Group from "../Group";
import { Text } from "../stories";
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

/** Over an icon that means something on its own, like a permission's. */
export const OnIcons: Story = {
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

/** Longer content wraps, no wider than a few words a line. */
export const LongContent: Story = {
  args: {
    content:
      "Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt.",
  },
};

/** `bottom`, and the rest from the controls. */
export const Bottom: Story = {
  args: { side: "bottom" },
};
