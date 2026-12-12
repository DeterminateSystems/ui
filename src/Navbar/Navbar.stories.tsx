import type { Meta, StoryObj } from "@storybook/react-vite";
import {
  HiArrowRightOnRectangle,
  HiArrowUpTray,
  HiCog6Tooth,
  HiEnvelope,
  HiRocketLaunch,
  HiSquares2X2,
} from "react-icons/hi2";
import { expect, userEvent, waitFor, within } from "storybook/test";

import Avatar from "../Avatar";
import Badge from "../Badge";
import Button from "../Button";
import ColorSchemeToggle from "../ColorSchemeToggle";
import Menu from "../Menu";
import { Brandmark, Heading, PageBody, Text, withInertLinks } from "../stories";
import Navbar from "./";

const meta = {
  title: "Components/Navbar",
  component: Navbar,
  // The bar spans the page, and links in it go nowhere.
  // Edge to edge, as on a page.
  parameters: { bleed: true, controls: { disable: true } },
  decorators: [withInertLinks],
  args: { children: null },
} satisfies Meta<typeof Navbar>;

export default meta;
type Story = StoryObj<typeof meta>;

/** A page under the bar, to scroll beneath it. */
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
  <Menu>
    <Menu.Trigger label="Account">
      <Avatar name="Ada Lovelace" alt="" />
    </Menu.Trigger>
    <Menu.Content>
      <Menu.LinkItem href="/dashboard" icon={<HiSquares2X2 />}>
        Dashboard
      </Menu.LinkItem>
      <Menu.LinkItem
        href="/user/settings?editview=organizations"
        icon={<HiEnvelope />}
        trailing={<Badge tone="highlight">1 new</Badge>}
      >
        Invitations
      </Menu.LinkItem>
      <Menu.LinkItem href="/user/settings" icon={<HiCog6Tooth />}>
        Settings
      </Menu.LinkItem>
      <Menu.Separator />
      <Menu.LinkItem href="/logout" icon={<HiArrowRightOnRectangle />}>
        Log out
      </Menu.LinkItem>
    </Menu.Content>
  </Menu>
);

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

/**
 * FlakeHub's bar: its links, then a call to action and Publish (which move
 * into the menu on a phone), then the color scheme and the account menu.
 */
export const FlakeHubSignedIn: Story = {
  render: () => <FlakeHub signedIn />,
};

/** Signed out: Log in, where the account menu was. */
export const FlakeHubSignedOut: Story = {
  render: () => <FlakeHub signedIn={false} />,
};

/**
 * After security.determinate.systems: a menu of links that drops from the
 * bar, and a call to action.
 */
export const WithMenu: Story = {
  render: () => (
    <>
      <Navbar label="Security">
        <Navbar.Brand href="/" label="Determinate Systems, home">
          <Brandmark />
        </Navbar.Brand>
        <Navbar.Links>
          <Navbar.Link href="/cves/dashboard" active>
            Dashboard
          </Navbar.Link>
          <Navbar.Link href="/calendar">Support calendar</Navbar.Link>
          <Navbar.Menu label="Distributions">
            <Navbar.MenuLink href="/distributions">
              All distributions
            </Navbar.MenuLink>
            <Navbar.MenuLink
              href="/distributions/rolling"
              description="Updated continuously"
            >
              secure-packages-rolling
            </Navbar.MenuLink>
            <Navbar.MenuLink
              href="/distributions/26.05"
              description="Supported until May 2027"
            >
              secure-packages-26.05
            </Navbar.MenuLink>
          </Navbar.Menu>
        </Navbar.Links>
        <Navbar.Actions collapse>
          <Button href="/demo" size="sm" variant="primary">
            Request a demo
          </Button>
        </Navbar.Actions>
        <Navbar.Actions>
          <ColorSchemeToggle />
        </Navbar.Actions>
      </Navbar>
      <Page />
    </>
  ),
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);
    const body = within(canvasElement.ownerDocument.body);

    // The current page is marked, for a screen reader too.
    await expect(
      canvas.getByRole("link", { name: "Dashboard" }),
    ).toHaveAttribute("aria-current", "page");

    // The menu opens from the keyboard, its links links.
    const trigger = canvas.getByRole("button", { name: "Distributions" });
    trigger.focus();
    await userEvent.keyboard("{Enter}");
    await waitFor(() =>
      expect(
        body.getByRole("link", { name: /secure-packages-26\.05/ }),
      ).toBeVisible(),
    );
    await userEvent.keyboard("{Escape}");
  },
};

/**
 * On a phone: the brand, the color scheme and the account stay; the menu
 * button opens the links and the buttons beneath the bar.
 */
export const Phone: Story = {
  globals: { viewport: { value: "mobile1" } },
  render: () => <FlakeHub signedIn />,
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);

    await expect(canvas.queryByRole("link", { name: "Orgs" })).toBeNull();
    await userEvent.click(canvas.getByRole("button", { name: "Menu" }));
    await waitFor(() =>
      expect(canvas.getByRole("link", { name: "Orgs" })).toBeVisible(),
    );
    await expect(canvas.getByRole("link", { name: "Publish" })).toBeVisible();
  },
};
