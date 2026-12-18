import type { Meta, StoryObj } from "@storybook/react-vite";
import { HiBell, HiBuildingOffice2, HiKey, HiUser } from "react-icons/hi2";
import { expect, within } from "storybook/test";

import { phoneModes } from "../../.storybook/modes";
import { withWidth } from "../stories";
import PaneNav from "./";

const meta = {
  title: "Molecules/PaneNav",
  component: PaneNav,
  args: { "aria-label": "Settings", children: null },
  argTypes: { children: { control: false } },
  decorators: [withWidth("48rem")],
  render: (args) => (
    <PaneNav {...args}>
      <PaneNav.Item href="#account" icon={<HiUser />} current>
        Account
      </PaneNav.Item>
      <PaneNav.Item href="#organizations" icon={<HiBuildingOffice2 />} trailing="3">
        Organizations
      </PaneNav.Item>
      <PaneNav.Item href="#tokens" icon={<HiKey />} trailing="12">
        Tokens
      </PaneNav.Item>
      <PaneNav.Item href="#notifications" icon={<HiBell />}>
        Notifications
      </PaneNav.Item>
    </PaneNav>
  ),
} satisfies Meta<typeof PaneNav>;

export default meta;
type Story = StoryObj<typeof meta>;

/** A link per pane, the current one marked, with an icon and a count to some. */
export const Default: Story = {
  play: async ({ canvasElement }) => {
    const nav = within(canvasElement).getByRole("navigation", { name: "Settings" });
    await expect(within(nav).getAllByRole("link")).toHaveLength(4);
    await expect(within(nav).getByRole("link", { name: "Account" })).toHaveAttribute(
      "aria-current",
      "page",
    );
  },
};

/** Labels alone. */
export const Plain: Story = {
  render: (args) => (
    <PaneNav {...args}>
      <PaneNav.Item href="#lorem">Lorem</PaneNav.Item>
      <PaneNav.Item href="#ipsum" current>
        Ipsum
      </PaneNav.Item>
      <PaneNav.Item href="#dolor">Dolor sit</PaneNav.Item>
      <PaneNav.Item href="#amet">Amet</PaneNav.Item>
    </PaneNav>
  ),
};

/**
 * More panes than fit, on a phone: the row scrolls sideways, and the
 * current pane starts in view.
 */
export const Narrow: Story = {
  render: (args) => (
    <PaneNav {...args}>
      <PaneNav.Item href="#general">General</PaneNav.Item>
      <PaneNav.Item href="#members" trailing="24">
        Members
      </PaneNav.Item>
      <PaneNav.Item href="#billing">Billing</PaneNav.Item>
      <PaneNav.Item href="#tokens">Tokens</PaneNav.Item>
      <PaneNav.Item href="#networks">Networks</PaneNav.Item>
      <PaneNav.Item href="#identifiers" current>
        Identifiers
      </PaneNav.Item>
      <PaneNav.Item href="#danger">Danger zone</PaneNav.Item>
    </PaneNav>
  ),
  globals: { viewport: { value: "mobile1" } },
  parameters: { chromatic: { modes: phoneModes } },
  play: async ({ canvasElement }) => {
    const list = within(canvasElement).getByRole("list");
    const current = within(list).getByRole("link", { name: "Identifiers" });
    await expect(current).toHaveAttribute("aria-current", "page");
    if (list.scrollWidth > list.clientWidth) {
      await expect(list.scrollLeft).toBeGreaterThan(0);
    }
  },
};
