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
  title: "Molecules/DropdownMenu",
  component: DropdownMenu,
  decorators: [withHeight("16rem"), withInertLinks],
  args: { children: null },
  parameters: { controls: { disable: true } },
} satisfies Meta<typeof DropdownMenu>;

export default meta;
type Story = StoryObj<typeof meta>;

/** An account menu of links. The arrows move between items, and Escape closes it. */
export const Account: Story = {
  // Closed, it's only its trigger: the open one is what Chromatic captures.
  parameters: { chromatic: { disableSnapshot: true } },
  render: (args) => (
    <DropdownMenu {...args}>
      <DropdownMenu.Trigger
        render={
          <Button size="sm" icon={<HiUserCircle />}>
            Account
          </Button>
        }
      />
      <DropdownMenu.Content>
        <DropdownMenu.LinkItem href="/dashboard" icon={<HiSquares2X2 />}>
          Lorem
        </DropdownMenu.LinkItem>
        <DropdownMenu.LinkItem
          href="/invitations"
          icon={<HiEnvelope />}
          trailing={<Badge tone="highlight">Lorem</Badge>}
        >
          Ipsum
        </DropdownMenu.LinkItem>
        <DropdownMenu.LinkItem href="/settings" icon={<HiCog6Tooth />}>
          Dolor
        </DropdownMenu.LinkItem>
        <DropdownMenu.Separator />
        <DropdownMenu.LinkItem href="/logout" icon={<HiArrowRightOnRectangle />}>
          Sit amet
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
    ).toEqual(["Lorem", "IpsumLorem", "Dolor", "Sit amet"]);
    await expect(within(menu).getByRole("menuitem", { name: "Dolor" })).toHaveAttribute(
      "href",
      "/settings",
    );

    await userEvent.keyboard("{ArrowDown}");
    await userEvent.keyboard("{Escape}");
    await waitFor(async () => expect(body.queryByRole("menu")).toBeNull());
    await expect(canvas.getByRole("button", { name: "Account" })).toHaveFocus();
  },
};

/** From an avatar, named "Account" for screen readers. */
export const FromAvatar: Story = {
  render: () => (
    <DropdownMenu>
      <DropdownMenu.Trigger label="Account">
        <Avatar src="/detsys-avatar.svg" size="sm" />
      </DropdownMenu.Trigger>
      <DropdownMenu.Content>
        <DropdownMenu.Group label="Lorem ipsum">
          <DropdownMenu.LinkItem href="/settings" icon={<HiCog6Tooth />}>
            Dolor
          </DropdownMenu.LinkItem>
        </DropdownMenu.Group>
        <DropdownMenu.Separator />
        <DropdownMenu.LinkItem href="/logout" icon={<HiArrowRightOnRectangle />}>
          Sit amet
        </DropdownMenu.LinkItem>
      </DropdownMenu.Content>
    </DropdownMenu>
  ),
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);
    const body = within(canvasElement.ownerDocument.body);
    await userEvent.click(canvas.getByRole("button", { name: "Account" }));
    await expect(await body.findByRole("menu")).toBeVisible();
    await expect(body.getByText("Lorem ipsum")).toBeVisible();
  },
};

/** Actions, with a group and a disabled item. */
export const Actions: Story = {
  // Closed, it's only its trigger: the open one is what Chromatic captures.
  parameters: { chromatic: { disableSnapshot: true } },
  render: (args) => (
    <DropdownMenu {...args}>
      <DropdownMenu.Trigger render={<Button size="sm">Lorem</Button>} />
      <DropdownMenu.Content align="start">
        <DropdownMenu.Group label="Lorem ipsum">
          <DropdownMenu.Item>Dolor sit amet</DropdownMenu.Item>
          <DropdownMenu.Item>Consectetur elit</DropdownMenu.Item>
        </DropdownMenu.Group>
        <DropdownMenu.Separator />
        <DropdownMenu.Item disabled>Sed do eiusmod</DropdownMenu.Item>
      </DropdownMenu.Content>
    </DropdownMenu>
  ),
};

/** The account menu, already open. */
export const AccountOpen: Story = {
  ...Account,
  name: "Account, open",
  args: { defaultOpen: true },
  tags: ["!autodocs"],
  parameters: { chromatic: { disableSnapshot: false } },
  play: async ({ canvasElement }) => {
    const body = within(canvasElement.ownerDocument.body);
    await waitFor(async () => expect(body.getByRole("menu")).toBeVisible());
  },
};

/** The actions, already open. */
export const ActionsOpen: Story = {
  ...Actions,
  name: "Actions, open",
  args: { defaultOpen: true },
  tags: ["!autodocs"],
  parameters: { chromatic: { disableSnapshot: false } },
  play: async ({ canvasElement }) => {
    const body = within(canvasElement.ownerDocument.body);
    await waitFor(async () => expect(body.getByRole("menu")).toBeVisible());
  },
};

/** The arrow keys show the focus ring. */
export const ArrowKeys: Story = {
  ...Actions,
  args: { defaultOpen: true },
  tags: ["!dev", "!autodocs"],
  play: async ({ canvasElement }) => {
    const body = within(canvasElement.ownerDocument.body);
    const first = body.getByRole("menuitem", { name: "Dolor sit amet" });
    const item = body.getByRole("menuitem", { name: "Consectetur elit" });
    // The menu takes focus a moment after it opens, and misses keys pressed before.
    await waitFor(async () => expect(body.getByRole("menu")).toHaveFocus());
    await userEvent.keyboard("{ArrowDown}");
    await waitFor(async () => expect(first).toHaveFocus());
    await userEvent.keyboard("{ArrowDown}");
    await waitFor(async () => expect(item).toHaveFocus());
    await expect(item).toHaveStyle({ outlineStyle: "solid" });
  },
};
