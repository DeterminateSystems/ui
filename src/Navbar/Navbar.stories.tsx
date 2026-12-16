import type { Meta, StoryObj } from "@storybook/react-vite";
import {
  HiArrowRightOnRectangle,
  HiBookOpen,
  HiBriefcase,
  HiCog6Tooth,
  HiCpuChip,
  HiCube,
  HiNewspaper,
  HiPencilSquare,
  HiShieldCheck,
  HiSquares2X2,
} from "react-icons/hi2";
import { expect, waitFor, within } from "storybook/test";

import { desktopModes, phoneModes } from "../../.storybook/modes";
import Avatar from "../Avatar";
import Brandmark from "../Brandmark";
import Button from "../Button";
import ColorSchemeToggle from "../ColorSchemeToggle";
import Container from "../Container";
import DropdownMenu from "../DropdownMenu";
import Logo from "../Logo";
import PageLayout from "../PageLayout";
import Stack from "../Stack";
import { Heading, Padding, Text, withInertLinks } from "../stories";
import Navbar from "./";

const meta = {
  title: "Components/Navbar",
  component: Navbar,
  parameters: { bleed: true, controls: { disable: true } },
  decorators: [withInertLinks],
  args: { children: null },
  tags: ["!autodocs"],
} satisfies Meta<typeof Navbar>;

export default meta;
type Story = StoryObj<typeof meta>;

/** The logo, the links, a call to action that moves into the menu on a phone, then the color scheme and Log in. */
export const Default: Story = {
  globals: { viewport: { value: "desktop" } },
  parameters: { chromatic: { modes: desktopModes } },
  render: () => (
    <>
      <Navbar>
        <Navbar.Brand href="/">
          <Logo size="lg" hover />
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
      <Container size="xl">
        <Padding block="xl">
          <Stack gap="md">
            <Heading size="lg">Documentation</Heading>
            <Text>
              Guides and reference for installing Determinate Nix, building with
              flakes, and running Nix across your organization.
            </Text>
          </Stack>
        </Padding>
      </Container>
    </>
  ),
};

/** Menus of links: Products is `active`, the section you're in. */
export const WithMenu: Story = {
  globals: { viewport: { value: "desktop" } },
  parameters: { chromatic: { modes: desktopModes } },
  render: () => (
    <>
      <Navbar>
        <Navbar.Brand href="/">
          <Brandmark size="lg" hover />
          Docs
        </Navbar.Brand>
        <Navbar.Links>
          <Navbar.Link href="/getting-started">Getting started</Navbar.Link>
          <Navbar.Menu label="Products" active>
            <Navbar.MenuLink
              href="/determinate-nix"
              description="Nix for teams, with flakes on"
              active
            >
              Determinate Nix
            </Navbar.MenuLink>
            <Navbar.MenuLink
              href="/flakehub"
              description="Publish, discover and cache flakes"
            >
              FlakeHub
            </Navbar.MenuLink>
            <Navbar.MenuLink
              href="/secure-packages"
              description="Nixpkgs with security fixes, supported"
            >
              Secure Packages
            </Navbar.MenuLink>
          </Navbar.Menu>
          <Navbar.Menu label="Resources">
            <Navbar.MenuLink href="/blog">Blog</Navbar.MenuLink>
            <Navbar.MenuLink href="/changelog">Changelog</Navbar.MenuLink>
            <Navbar.MenuLink href="/guides">Guides</Navbar.MenuLink>
          </Navbar.Menu>
        </Navbar.Links>
        <Navbar.Actions>
          <ColorSchemeToggle />
        </Navbar.Actions>
      </Navbar>
      <Container size="xl">
        <Padding block="xl">
          <Stack gap="md">
            <Heading size="lg">Determinate Nix</Heading>
            <Text>
              Nix for teams, with flakes and the parallel evaluator on from the
              start.
            </Text>
          </Stack>
        </Padding>
      </Container>
    </>
  ),
  play: async ({ canvasElement, canvas, userEvent }) => {
    const body = within(canvasElement.ownerDocument.body);
    const trigger = canvas.getByRole("button", { name: "Products" });
    trigger.focus();
    await userEvent.keyboard("{Enter}");
    await waitFor(() =>
      expect(body.getByRole("link", { name: /FlakeHub/ })).toBeVisible(),
    );
    await expect(
      body.getByRole("link", { name: /Determinate Nix/ }),
    ).toHaveAttribute("aria-current", "page");
    await userEvent.keyboard("{Escape}");
  },
};

/** A megamenu: a menu with `columns` of titled sections, its links with icons. */
export const Megamenu: Story = {
  globals: { viewport: { value: "desktop" } },
  parameters: { chromatic: { modes: desktopModes } },
  render: () => (
    <>
      <Navbar>
        <Navbar.Brand href="/">
          <Logo size="lg" hover />
        </Navbar.Brand>
        <Navbar.Links>
          <Navbar.Menu label="Products" columns={3}>
            <Navbar.MenuSection title="Products">
              <Navbar.MenuLink
                href="/determinate-nix"
                icon={HiCpuChip}
                description="Nix for teams, with flakes on"
              >
                Determinate Nix
              </Navbar.MenuLink>
              <Navbar.MenuLink
                href="/flakehub"
                icon={HiCube}
                description="Publish, discover and cache flakes"
              >
                FlakeHub
              </Navbar.MenuLink>
              <Navbar.MenuLink
                href="/secure-packages"
                icon={HiShieldCheck}
                description="Nixpkgs with security fixes"
              >
                Secure Packages
              </Navbar.MenuLink>
            </Navbar.MenuSection>
            <Navbar.MenuSection title="Developers">
              <Navbar.MenuLink
                href="/docs"
                icon={HiBookOpen}
                description="Guides and reference"
              >
                Docs
              </Navbar.MenuLink>
              <Navbar.MenuLink
                href="/changelog"
                icon={HiNewspaper}
                description="What's new in each release"
              >
                Changelog
              </Navbar.MenuLink>
            </Navbar.MenuSection>
            <Navbar.MenuSection title="Company">
              <Navbar.MenuLink
                href="/blog"
                icon={HiPencilSquare}
                description="News and deep dives"
              >
                Blog
              </Navbar.MenuLink>
              <Navbar.MenuLink
                href="/careers"
                icon={HiBriefcase}
                description="Work with us"
              >
                Careers
              </Navbar.MenuLink>
            </Navbar.MenuSection>
          </Navbar.Menu>
          <Navbar.Link href="/pricing">Pricing</Navbar.Link>
        </Navbar.Links>
        <Navbar.Actions collapse>
          <Button href="/get-started" size="sm" variant="primary">
            Get started
          </Button>
        </Navbar.Actions>
        <Navbar.Actions>
          <ColorSchemeToggle />
        </Navbar.Actions>
      </Navbar>
      <Container size="xl">
        <Padding block="xl">
          <Stack gap="md">
            <Heading size="lg">Determinate Systems</Heading>
            <Text>Nix for teams, from the installer to the cache.</Text>
          </Stack>
        </Padding>
      </Container>
    </>
  ),
  play: async ({ canvasElement, canvas, userEvent }) => {
    const body = within(canvasElement.ownerDocument.body);
    canvas.getByRole("button", { name: "Products" }).focus();
    await userEvent.keyboard("{Enter}");
    await waitFor(() =>
      expect(body.getByRole("list", { name: "Developers" })).toBeVisible(),
    );
    await expect(body.getByRole("link", { name: /Careers/ })).toBeVisible();
    await userEvent.keyboard("{Escape}");
  },
};

/** Signed in: an avatar's account menu where Log in was. */
export const SignedIn: Story = {
  globals: { viewport: { value: "desktop" } },
  parameters: { chromatic: { modes: desktopModes } },
  render: () => (
    <>
      <Navbar>
        <Navbar.Brand href="/">
          <Logo size="lg" hover />
        </Navbar.Brand>
        <Navbar.Links>
          <Navbar.Link href="/flakes" active>
            Flakes
          </Navbar.Link>
          <Navbar.Link href="/organizations">Organizations</Navbar.Link>
          <Navbar.Link href="/docs">Docs</Navbar.Link>
        </Navbar.Links>
        <Navbar.Actions>
          <ColorSchemeToggle />
          <DropdownMenu>
            <DropdownMenu.Trigger label="Account">
              <Avatar src="/detsys-avatar.svg" alt="" />
            </DropdownMenu.Trigger>
            <DropdownMenu.Content>
              <DropdownMenu.Group label="DeterminateSystems">
                <DropdownMenu.LinkItem
                  href="/dashboard"
                  icon={<HiSquares2X2 />}
                >
                  Dashboard
                </DropdownMenu.LinkItem>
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
        </Navbar.Actions>
      </Navbar>
      <Container size="xl">
        <Padding block="xl">
          <Stack gap="md">
            <Heading size="lg">Flakes</Heading>
            <Text>Every flake your organizations publish, newest first.</Text>
          </Stack>
        </Padding>
      </Container>
    </>
  ),
};

/** On a phone: the logo and the color scheme stay, and the menu button opens the links and the call to action over the page. */
export const Phone: Story = {
  globals: { viewport: { value: "mobile1" } },
  parameters: { chromatic: { modes: phoneModes } },
  render: Default.render,
  play: async ({ canvas, userEvent }) => {
    await expect(canvas.queryByRole("link", { name: "Pricing" })).toBeNull();
    await userEvent.click(canvas.getByRole("button", { name: "Menu" }));
    await waitFor(() =>
      expect(canvas.getByRole("link", { name: "Pricing" })).toBeVisible(),
    );
    await expect(canvas.getByRole("link", { name: "Docs" })).toHaveAttribute(
      "aria-current",
      "page",
    );
    await expect(
      canvas.getByRole("link", { name: "Get started" }),
    ).toBeVisible();
  },
};

/** Over a narrow `PageLayout`: the bar is as wide as a wide page, so the content sits inside it. */
export const NarrowPage: Story = {
  globals: { viewport: { value: "wideDesktop" } },
  parameters: {
    chromatic: { modes: { ...desktopModes, desktop: { disable: true } } },
  },
  render: () => (
    <PageLayout
      width="narrow"
      header={
        <Navbar>
          <Navbar.Brand href="/">
            <Logo size="lg" hover />
          </Navbar.Brand>
          <Navbar.Links>
            <Navbar.Link href="/flakes">Flakes</Navbar.Link>
            <Navbar.Link href="/organizations" active>
              Organizations
            </Navbar.Link>
            <Navbar.Link href="/docs">Docs</Navbar.Link>
          </Navbar.Links>
          <Navbar.Actions>
            <ColorSchemeToggle />
            <Button href="/login" size="sm">
              Log in
            </Button>
          </Navbar.Actions>
        </Navbar>
      }
      content={
        <Padding block="xl">
          <Stack gap="lg">
            <Heading size="lg">Register an organization</Heading>
            <Text>
              Organizations publish flakes, share private ones, and manage who
              can see them.
            </Text>
          </Stack>
        </Padding>
      }
    />
  ),
  play: async ({ canvas }) => {
    const brand = canvas.getAllByRole("link")[0];
    const heading = canvas.getByRole("heading", {
      name: "Register an organization",
    });
    await expect(heading.getBoundingClientRect().left).toBeGreaterThan(
      brand.getBoundingClientRect().left,
    );
  },
};
