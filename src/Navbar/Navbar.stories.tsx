import type { Meta, StoryObj } from "@storybook/react-vite";
import {
  HiArrowRightOnRectangle,
  HiCog6Tooth,
  HiSquares2X2,
} from "react-icons/hi2";
import { expect, waitFor, within } from "storybook/test";

import Avatar from "../Avatar";
import Brandmark from "../Brandmark";
import Button from "../Button";
import ColorSchemeToggle from "../ColorSchemeToggle";
import DropdownMenu from "../DropdownMenu";
import { Heading, PageBody, Text, withInertLinks } from "../stories";
import { phoneModes } from "../../.storybook/modes";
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

/**
 * A site's bar: the brand, the links, a call to action (which moves into
 * the menu on a phone), then the color scheme and Log in.
 */
export const Default: Story = {
  render: () => (
    <>
      <Navbar>
        <Navbar.Brand href="/">
          <Brandmark hover />
          Determinate
        </Navbar.Brand>
        <Navbar.Links>
          <Navbar.Link href="/docs" active>
            Docs
          </Navbar.Link>
          <Navbar.Link href="/blog">Blog</Navbar.Link>
          <Navbar.Link href="/pricing">Pricing</Navbar.Link>
          <Navbar.Link href="/changelog">Changelog</Navbar.Link>
        </Navbar.Links>
        <Navbar.Actions collapse>
          <Button href="/get-started" size="sm" variant="primary">
            Get started
          </Button>
        </Navbar.Actions>
        <Navbar.Actions>
          <ColorSchemeToggle />
          <Button href="/login" size="sm">
            Log in
          </Button>
        </Navbar.Actions>
      </Navbar>
      <PageBody>
        <Heading size="lg">Documentation</Heading>
        <Text>
          Guides and reference for installing Determinate Nix, building with
          flakes, and running Nix across your organization.
        </Text>
      </PageBody>
    </>
  ),
};

/** Signed in: the account menu, where Log in was. */
export const SignedIn: Story = {
  render: () => (
    <>
      <Navbar>
        <Navbar.Brand href="/">
          <Brandmark hover />
          Determinate
        </Navbar.Brand>
        <Navbar.Links>
          <Navbar.Link href="/docs" active>
            Docs
          </Navbar.Link>
          <Navbar.Link href="/blog">Blog</Navbar.Link>
          <Navbar.Link href="/pricing">Pricing</Navbar.Link>
          <Navbar.Link href="/changelog">Changelog</Navbar.Link>
        </Navbar.Links>
        <Navbar.Actions collapse>
          <Button href="/get-started" size="sm" variant="primary">
            Get started
          </Button>
        </Navbar.Actions>
        <Navbar.Actions>
          <ColorSchemeToggle />
          <DropdownMenu>
            <DropdownMenu.Trigger label="Account">
              <Avatar name="Ada Lovelace" alt="" />
            </DropdownMenu.Trigger>
            <DropdownMenu.Content>
              <DropdownMenu.LinkItem href="/dashboard" icon={<HiSquares2X2 />}>
                Dashboard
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
        </Navbar.Actions>
      </Navbar>
      <PageBody>
        <Heading size="lg">Documentation</Heading>
        <Text>
          Guides and reference for installing Determinate Nix, building with
          flakes, and running Nix across your organization.
        </Text>
      </PageBody>
    </>
  ),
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
          <Brandmark hover />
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
      <PageBody>
        <Heading size="lg">Documentation</Heading>
        <Text>
          Guides and reference for installing Determinate Nix, building with
          flakes, and running Nix across your organization.
        </Text>
      </PageBody>
    </>
  ),
  // Wide enough for the bar's links, rather than the phone's menu.
  globals: { viewport: { value: "desktop" } },
  play: async ({ canvasElement, canvas, userEvent }) => {
    const body = within(canvasElement.ownerDocument.body);

    // In a frame too narrow for the bar, as in a review page's, the links
    // are in the phone's menu: open it, and check them there.
    // (A hidden button isn't found: on a wide screen, there's none.)
    const menuButton = canvas.queryByRole("button", { name: "Menu" });
    if (menuButton) {
      await userEvent.click(menuButton);
      await waitFor(() =>
        expect(
          canvas.getByRole("link", { name: /secure-packages-26\.05/ }),
        ).toBeVisible(),
      );
      await expect(
        canvas.getByRole("link", { name: "Dashboard" }),
      ).toHaveAttribute("aria-current", "page");
      return;
    }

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
 * button opens the links and the call to action over the page.
 */
export const Phone: Story = {
  globals: { viewport: { value: "mobile1" } },
  parameters: { chromatic: { modes: phoneModes } },
  render: () => (
    <>
      <Navbar>
        <Navbar.Brand href="/">
          <Brandmark hover />
          Determinate
        </Navbar.Brand>
        <Navbar.Links>
          <Navbar.Link href="/docs" active>
            Docs
          </Navbar.Link>
          <Navbar.Link href="/blog">Blog</Navbar.Link>
          <Navbar.Link href="/pricing">Pricing</Navbar.Link>
          <Navbar.Link href="/changelog">Changelog</Navbar.Link>
        </Navbar.Links>
        <Navbar.Actions collapse>
          <Button href="/get-started" size="sm" variant="primary">
            Get started
          </Button>
        </Navbar.Actions>
        <Navbar.Actions>
          <ColorSchemeToggle />
          <DropdownMenu>
            <DropdownMenu.Trigger label="Account">
              <Avatar name="Ada Lovelace" alt="" />
            </DropdownMenu.Trigger>
            <DropdownMenu.Content>
              <DropdownMenu.LinkItem href="/dashboard" icon={<HiSquares2X2 />}>
                Dashboard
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
        </Navbar.Actions>
      </Navbar>
      <PageBody>
        <Heading size="lg">Documentation</Heading>
        <Text>
          Guides and reference for installing Determinate Nix, building with
          flakes, and running Nix across your organization.
        </Text>
      </PageBody>
    </>
  ),
  play: async ({ canvas, userEvent }) => {
    await expect(canvas.queryByRole("link", { name: "Pricing" })).toBeNull();
    await userEvent.click(canvas.getByRole("button", { name: "Menu" }));
    await waitFor(() =>
      expect(canvas.getByRole("link", { name: "Pricing" })).toBeVisible(),
    );
    await expect(
      canvas.getByRole("link", { name: "Get started" }),
    ).toBeVisible();
  },
};
