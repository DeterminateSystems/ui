import type { Meta, StoryObj } from "@storybook/react-vite";
import {
  HiArrowRightOnRectangle,
  HiArrowUpTray,
  HiCog6Tooth,
  HiEnvelope,
  HiRocketLaunch,
  HiSquares2X2,
} from "react-icons/hi2";
import { expect, waitFor } from "storybook/test";

import Avatar from "../Avatar";
import Badge from "../Badge";
import Button from "../Button";
import ColorSchemeToggle from "../ColorSchemeToggle";
import DropdownMenu from "../DropdownMenu";
import { phoneModes } from "../../.storybook/modes";
import Navbar from "../Navbar";
import { Brandmark, Heading, PageBody, Text, withInertLinks } from "../stories";

/*
  A suggested bar for FlakeHub, built from `Navbar` and the library's other
  parts. It's an example, not part of the library: FlakeHub keeps its own
  copy, and this shows how one site's bar comes together.
*/
const meta = {
  title: "Examples/FlakeHub Navbar",
  component: Navbar,
  // Examples only: the bar's API is documented on Navbar's own page.
  tags: ["!autodocs"],
  parameters: { bleed: true, controls: { disable: true } },
  decorators: [withInertLinks],
  args: { children: null },
} satisfies Meta<typeof Navbar>;

export default meta;
type Story = StoryObj<typeof meta>;

/** A FlakeHub page under the bar. */
const Page = () => (
  <PageBody>
    <Heading size="lg">Flakes</Heading>
    <Text>
      Discover flakes from the Nix community, publish your own, and share
      private flakes across your organization.
    </Text>
  </PageBody>
);

const AccountMenu = () => (
  <DropdownMenu>
    <DropdownMenu.Trigger label="Account">
      <Avatar name="Ada Lovelace" alt="" />
    </DropdownMenu.Trigger>
    <DropdownMenu.Content>
      <DropdownMenu.LinkItem href="/dashboard" icon={<HiSquares2X2 />}>
        Dashboard
      </DropdownMenu.LinkItem>
      <DropdownMenu.LinkItem
        href="/user/settings?editview=organizations"
        icon={<HiEnvelope />}
        trailing={<Badge tone="highlight">1 new</Badge>}
      >
        Invitations
      </DropdownMenu.LinkItem>
      <DropdownMenu.LinkItem href="/user/settings" icon={<HiCog6Tooth />}>
        Settings
      </DropdownMenu.LinkItem>
      <DropdownMenu.Separator />
      <DropdownMenu.LinkItem href="/logout" icon={<HiArrowRightOnRectangle />}>
        Log out
      </DropdownMenu.LinkItem>
    </DropdownMenu.Content>
  </DropdownMenu>
);

/**
 * FlakeHub's links, then Sign up and Publish (which move into the menu on
 * a phone), then the color scheme and the account.
 */
const FlakeHub = ({ signedIn }: { signedIn: boolean }) => (
  <>
    <Navbar label="FlakeHub">
      <Navbar.Brand href="/">
        <Brandmark />
        FlakeHub
      </Navbar.Brand>
      <Navbar.Links>
        <Navbar.Link href="https://docs.determinate.systems/flakehub">
          Docs
        </Navbar.Link>
        <Navbar.Link href="/cache">Cache</Navbar.Link>
        <Navbar.Link href="/flakes" active>
          Flakes
        </Navbar.Link>
        <Navbar.Link href="/orgs">Orgs</Navbar.Link>
        <Navbar.Link href="/pricing">Pricing</Navbar.Link>
        <Navbar.Link href="/fedramp">FedRAMP</Navbar.Link>
      </Navbar.Links>
      <Navbar.Actions collapse>
        <Button
          href="/signup"
          size="sm"
          shape="rounded"
          variant="primary"
          icon={<HiRocketLaunch />}
        >
          Sign up
        </Button>
        <Button href="/new" size="sm" shape="rounded" icon={<HiArrowUpTray />}>
          Publish
        </Button>
      </Navbar.Actions>
      <Navbar.Actions>
        <ColorSchemeToggle />
        {signedIn ? (
          <AccountMenu />
        ) : (
          <Button href="/login" size="sm" shape="rounded">
            Log in
          </Button>
        )}
      </Navbar.Actions>
    </Navbar>
    <Page />
  </>
);

/** Signed in, with the account menu. */
export const SignedIn: Story = {
  render: () => <FlakeHub signedIn />,
};

/** Signed out: Log in, where the account menu was. */
export const SignedOut: Story = {
  render: () => <FlakeHub signedIn={false} />,
};

/** On a phone: the menu button opens the links, Sign up and Publish. */
export const Phone: Story = {
  globals: { viewport: { value: "mobile1" } },
  parameters: { chromatic: { modes: phoneModes } },
  render: () => <FlakeHub signedIn />,
  play: async ({ canvas, userEvent }) => {
    await expect(canvas.queryByRole("link", { name: "Orgs" })).toBeNull();
    await userEvent.click(canvas.getByRole("button", { name: "Menu" }));
    await waitFor(() =>
      expect(canvas.getByRole("link", { name: "Orgs" })).toBeVisible(),
    );
    await expect(canvas.getByRole("link", { name: "Publish" })).toBeVisible();
  },
};
