import type { Meta, StoryObj } from "@storybook/react-vite";
import {
  HiArrowRightOnRectangle,
  HiCog6Tooth,
  HiEnvelope,
  HiSquares2X2,
  HiUserCircle,
} from "react-icons/hi2";
import { expect, userEvent, waitFor, within } from "storybook/test";

import Avatar from "../Avatar";
import Badge from "../Badge";
import Button from "../Button";
import { withHeight, withInertLinks } from "../stories";
import DropdownMenu from "./";

const meta = {
  title: "Components/DropdownMenu",
  component: DropdownMenu,
  decorators: [withHeight("16rem"), withInertLinks],
  args: { children: null },
  parameters: { controls: { disable: true } },
} satisfies Meta<typeof DropdownMenu>;

export default meta;
type Story = StoryObj<typeof meta>;

/** An account menu of links. The arrows move between items, and Escape closes it. */
export const Account: Story = {
  render: () => (
    <DropdownMenu>
      <DropdownMenu.Trigger
        render={
          <Button size="sm" icon={<HiUserCircle />}>
            Account
          </Button>
        }
      />
      <DropdownMenu.Content>
        <DropdownMenu.LinkItem href="/dashboard" icon={<HiSquares2X2 />}>
          Dashboard
        </DropdownMenu.LinkItem>
        <DropdownMenu.LinkItem
          href="/invitations"
          icon={<HiEnvelope />}
          trailing={<Badge tone="highlight">2 new</Badge>}
        >
          Invitations
        </DropdownMenu.LinkItem>
        <DropdownMenu.LinkItem href="/settings" icon={<HiCog6Tooth />}>
          Settings
        </DropdownMenu.LinkItem>
        <DropdownMenu.Separator />
        <DropdownMenu.LinkItem
          href="/logout"
          icon={<HiArrowRightOnRectangle />}
        >
          Log out
        </DropdownMenu.LinkItem>
      </DropdownMenu.Content>
    </DropdownMenu>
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
    await expect(
      within(menu).getByRole("menuitem", { name: "Settings" }),
    ).toHaveAttribute("href", "/settings");

    await userEvent.keyboard("{ArrowDown}");
    await userEvent.keyboard("{Escape}");
    await waitFor(() => expect(body.queryByRole("menu")).toBeNull());
    await expect(canvas.getByRole("button", { name: "Account" })).toHaveFocus();
  },
};

/** From an avatar, named "Account" for screen readers. */
export const FromAvatar: Story = {
  render: () => (
    <DropdownMenu>
      <DropdownMenu.Trigger label="Account">
        <Avatar src="/detsys-avatar.svg" alt="" />
      </DropdownMenu.Trigger>
      <DropdownMenu.Content>
        <DropdownMenu.Group label="DeterminateSystems">
          <DropdownMenu.LinkItem href="/settings" icon={<HiCog6Tooth />}>
            Settings
          </DropdownMenu.LinkItem>
        </DropdownMenu.Group>
        <DropdownMenu.Separator />
        <DropdownMenu.LinkItem
          href="/logout"
          icon={<HiArrowRightOnRectangle />}
        >
          Log out
        </DropdownMenu.LinkItem>
      </DropdownMenu.Content>
    </DropdownMenu>
  ),
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);
    const body = within(canvasElement.ownerDocument.body);
    await userEvent.click(canvas.getByRole("button", { name: "Account" }));
    await expect(await body.findByRole("menu")).toBeVisible();
    await expect(body.getByText("DeterminateSystems")).toBeVisible();
  },
};

/** Actions, with a group and a disabled item. */
export const Actions: Story = {
  render: () => (
    <DropdownMenu>
      <DropdownMenu.Trigger render={<Button size="sm">Release</Button>} />
      <DropdownMenu.Content align="start">
        <DropdownMenu.Group label="Release 0.1.42">
          <DropdownMenu.Item>Copy flake reference</DropdownMenu.Item>
          <DropdownMenu.Item>Copy store path</DropdownMenu.Item>
        </DropdownMenu.Group>
        <DropdownMenu.Separator />
        <DropdownMenu.Item disabled>Yank release</DropdownMenu.Item>
      </DropdownMenu.Content>
    </DropdownMenu>
  ),
};
