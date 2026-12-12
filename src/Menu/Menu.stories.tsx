import type { Meta, StoryObj } from "@storybook/react-vite";
import {
  HiArrowRightOnRectangle,
  HiCog6Tooth,
  HiEnvelope,
  HiSquares2X2,
} from "react-icons/hi2";
import { expect, userEvent, waitFor, within } from "storybook/test";

import Avatar from "../Avatar";
import Badge from "../Badge";
import Button from "../Button";
import { withHeight } from "../stories";
import Menu from "./";

const meta = {
  title: "Components/Menu",
  component: Menu,
  // The menu opens below its trigger, on the right: room for it.
  decorators: [withHeight("16rem")],
  args: { children: null },
  parameters: { controls: { disable: true } },
} satisfies Meta<typeof Menu>;

export default meta;
type Story = StoryObj<typeof meta>;

/** An account menu, from an avatar, as FlakeHub's. */
export const Account: Story = {
  render: () => (
    <Menu>
      <Menu.Trigger label="Account">
        <Avatar name="Ada Lovelace" alt="" />
      </Menu.Trigger>
      <Menu.Content>
        <Menu.LinkItem href="#dashboard" icon={<HiSquares2X2 />}>
          Dashboard
        </Menu.LinkItem>
        <Menu.LinkItem
          href="#invitations"
          icon={<HiEnvelope />}
          trailing={<Badge tone="highlight">2 new</Badge>}
        >
          Invitations
        </Menu.LinkItem>
        <Menu.LinkItem href="#settings" icon={<HiCog6Tooth />}>
          Settings
        </Menu.LinkItem>
        <Menu.Separator />
        <Menu.LinkItem href="#logout" icon={<HiArrowRightOnRectangle />}>
          Log out
        </Menu.LinkItem>
      </Menu.Content>
    </Menu>
  ),
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);
    const body = within(canvasElement.ownerDocument.body);

    await userEvent.click(canvas.getByRole("button", { name: "Account" }));
    const menu = await body.findByRole("menu");
    await expect(
      within(menu)
        .getAllByRole("menuitem")
        .map((item) => item.textContent),
    ).toEqual(["Dashboard", "Invitations2 new", "Settings", "Log out"]);

    // The arrows move between items; Escape closes, focus back on the trigger.
    await userEvent.keyboard("{ArrowDown}");
    await userEvent.keyboard("{Escape}");
    await waitFor(() => expect(body.queryByRole("menu")).toBeNull());
    await expect(canvas.getByRole("button", { name: "Account" })).toHaveFocus();
  },
};

/** From a button, with actions and a group. */
export const Actions: Story = {
  render: () => (
    <Menu>
      <Menu.Trigger render={<Button size="sm">Release</Button>} />
      <Menu.Content align="start">
        <Menu.Group label="Release 0.1.42">
          <Menu.Item>Copy flake reference</Menu.Item>
          <Menu.Item>Copy store path</Menu.Item>
        </Menu.Group>
        <Menu.Separator />
        <Menu.Item disabled>Yank release</Menu.Item>
      </Menu.Content>
    </Menu>
  ),
};
