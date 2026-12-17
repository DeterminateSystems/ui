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
import Button from "../Button";
import ColorSchemeToggle from "../ColorSchemeToggle";
import Container from "../Container";
import DropdownMenu from "../DropdownMenu";
import PageLayout from "../PageLayout";
import SideNav from "../SideNav";
import Stack from "../Stack";
import { Heading, Padding, Text, withInertLinks } from "../stories";
import Navbar from "./";

const meta = {
  title: "Organisms/Navbar",
  component: Navbar,
  parameters: { bleed: true, controls: { disable: true } },
  decorators: [withInertLinks],
  args: { children: null },
  tags: ["!autodocs"],
} satisfies Meta<typeof Navbar>;

export default meta;
type Story = StoryObj<typeof meta>;

/** The logo, the links, a call to action that moves into the menu on a phone, then the color scheme, then a sign-in button. */
export const Default: Story = {
  globals: { viewport: { value: "desktop" } },
  parameters: { chromatic: { modes: desktopModes } },
  render: () => (
    <>
      <Navbar>
        <Navbar.Brand href="/" />
        <Navbar.Links>
          <Navbar.Link href="/docs" active>
            Lorem
          </Navbar.Link>
          <Navbar.Link href="/blog">Ipsum</Navbar.Link>
          <Navbar.Link href="/pricing">Dolor</Navbar.Link>
          <Navbar.Link href="/changelog">Amet</Navbar.Link>
        </Navbar.Links>
        <Navbar.Actions collapse>
          <Button href="/get-started" size="sm" variant="primary">
            Sit amet
          </Button>
        </Navbar.Actions>
        <Navbar.Actions>
          <ColorSchemeToggle />
          <Button href="/login" size="sm">
            Consectetur
          </Button>
        </Navbar.Actions>
      </Navbar>
      <Container size="xl">
        <Padding block="xl">
          <Stack gap="md">
            <Heading size="lg">Lorem ipsum</Heading>
            <Text>
              Quis nostrud exercitation for installing Lorem ipsum, building
              with flakes, and running Nix across your organization.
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
        <Navbar.Brand href="/" />
        <Navbar.Links>
          <Navbar.Link href="/getting-started">Adipiscing</Navbar.Link>
          <Navbar.Menu label="Elit" active>
            <Navbar.MenuLink
              href="/determinate-nix"
              description="Consectetur adipiscing elit"
              active
            >
              Lorem ipsum
            </Navbar.MenuLink>
            <Navbar.MenuLink
              href="/flakehub"
              description="Sed do eiusmod tempor"
            >
              Labore
            </Navbar.MenuLink>
            <Navbar.MenuLink
              href="/secure-packages"
              description="Ut enim ad minim veniam"
            >
              Magna aliqua
            </Navbar.MenuLink>
          </Navbar.Menu>
          <Navbar.Menu label="Tempor">
            <Navbar.MenuLink href="/blog">Ipsum</Navbar.MenuLink>
            <Navbar.MenuLink href="/changelog">Amet</Navbar.MenuLink>
            <Navbar.MenuLink href="/guides">Incididunt</Navbar.MenuLink>
          </Navbar.Menu>
        </Navbar.Links>
        <Navbar.Actions>
          <ColorSchemeToggle />
        </Navbar.Actions>
      </Navbar>
      <Container size="xl">
        <Padding block="xl">
          <Stack gap="md">
            <Heading size="lg">Lorem ipsum</Heading>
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
    const trigger = canvas.getByRole("button", { name: "Elit" });
    trigger.focus();
    await userEvent.keyboard("{Enter}");
    await waitFor(() =>
      expect(body.getByRole("link", { name: /^Labore/ })).toBeVisible(),
    );
    await expect(
      body.getByRole("link", { name: /^Lorem ipsum/ }),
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
        <Navbar.Brand href="/" />
        <Navbar.Links>
          <Navbar.Menu label="Elit" columns={3}>
            <Navbar.MenuSection title="Elit">
              <Navbar.MenuLink
                href="/determinate-nix"
                icon={HiCpuChip}
                description="Consectetur adipiscing elit"
              >
                Lorem ipsum
              </Navbar.MenuLink>
              <Navbar.MenuLink
                href="/flakehub"
                icon={HiCube}
                description="Sed do eiusmod tempor"
              >
                Labore
              </Navbar.MenuLink>
              <Navbar.MenuLink
                href="/secure-packages"
                icon={HiShieldCheck}
                description="Ut enim ad minim veniam"
              >
                Magna aliqua
              </Navbar.MenuLink>
            </Navbar.MenuSection>
            <Navbar.MenuSection title="Incididunt">
              <Navbar.MenuLink
                href="/docs"
                icon={HiBookOpen}
                description="Quis nostrud exercitation"
              >
                Lorem
              </Navbar.MenuLink>
              <Navbar.MenuLink
                href="/changelog"
                icon={HiNewspaper}
                description="Ullamco laboris nisi"
              >
                Amet
              </Navbar.MenuLink>
            </Navbar.MenuSection>
            <Navbar.MenuSection title="Ullamco">
              <Navbar.MenuLink
                href="/blog"
                icon={HiPencilSquare}
                description="Duis aute irure dolor"
              >
                Ipsum
              </Navbar.MenuLink>
              <Navbar.MenuLink
                href="/careers"
                icon={HiBriefcase}
                description="In voluptate velit"
              >
                Laboris
              </Navbar.MenuLink>
            </Navbar.MenuSection>
          </Navbar.Menu>
          <Navbar.Link href="/pricing">Dolor</Navbar.Link>
        </Navbar.Links>
        <Navbar.Actions collapse>
          <Button href="/get-started" size="sm" variant="primary">
            Sit amet
          </Button>
        </Navbar.Actions>
        <Navbar.Actions>
          <ColorSchemeToggle />
        </Navbar.Actions>
      </Navbar>
      <Container size="xl">
        <Padding block="xl">
          <Stack gap="md">
            <Heading size="lg">Lorem ipsum</Heading>
            <Text>Sed do eiusmod tempor incididunt ut labore et dolore.</Text>
          </Stack>
        </Padding>
      </Container>
    </>
  ),
  play: async ({ canvasElement, canvas, userEvent }) => {
    const body = within(canvasElement.ownerDocument.body);
    canvas.getByRole("button", { name: "Elit" }).focus();
    await userEvent.keyboard("{Enter}");
    await waitFor(() =>
      expect(body.getByRole("list", { name: "Incididunt" })).toBeVisible(),
    );
    await expect(body.getByRole("link", { name: /^Laboris/ })).toBeVisible();
    await userEvent.keyboard("{Escape}");
  },
};

/** Signed in: an avatar's account menu where the sign-in button was. */
export const SignedIn: Story = {
  globals: { viewport: { value: "desktop" } },
  parameters: { chromatic: { modes: desktopModes } },
  render: () => (
    <>
      <Navbar>
        <Navbar.Brand href="/" />
        <Navbar.Links>
          <Navbar.Link href="/flakes" active>
            Lorem
          </Navbar.Link>
          <Navbar.Link href="/organizations">Ipsum</Navbar.Link>
          <Navbar.Link href="/docs">Lorem</Navbar.Link>
        </Navbar.Links>
        <Navbar.Actions>
          <ColorSchemeToggle />
          <DropdownMenu>
            <DropdownMenu.Trigger label="Account">
              <Avatar src="/detsys-avatar.svg" alt="" />
            </DropdownMenu.Trigger>
            <DropdownMenu.Content>
              <DropdownMenu.Group label="Lorem ipsum">
                <DropdownMenu.LinkItem
                  href="/dashboard"
                  icon={<HiSquares2X2 />}
                >
                  Lorem
                </DropdownMenu.LinkItem>
                <DropdownMenu.LinkItem href="/settings" icon={<HiCog6Tooth />}>
                  Dolor
                </DropdownMenu.LinkItem>
              </DropdownMenu.Group>
              <DropdownMenu.Separator />
              <DropdownMenu.LinkItem
                href="/logout"
                icon={<HiArrowRightOnRectangle />}
              >
                Sit amet
              </DropdownMenu.LinkItem>
            </DropdownMenu.Content>
          </DropdownMenu>
        </Navbar.Actions>
      </Navbar>
      <Container size="xl">
        <Padding block="xl">
          <Stack gap="md">
            <Heading size="lg">Lorem</Heading>
            <Text>
              Lorem ipsum dolor sit amet, consectetur adipiscing elit.
            </Text>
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
    await expect(canvas.queryByRole("link", { name: "Dolor" })).toBeNull();
    await userEvent.click(canvas.getByRole("button", { name: "Menu" }));
    await waitFor(() =>
      expect(canvas.getByRole("link", { name: "Dolor" })).toBeVisible(),
    );
    await expect(canvas.getByRole("link", { name: "Lorem" })).toHaveAttribute(
      "aria-current",
      "page",
    );
    await expect(canvas.getByRole("link", { name: "Sit amet" })).toBeVisible();
  },
};

/**
 * A docs site on a phone: its sidebar goes in the menu, with `Navbar.Panel`,
 * and following a link in it closes the menu.
 */
export const PhoneWithSideNav: Story = {
  globals: { viewport: { value: "mobile1" } },
  parameters: { chromatic: { modes: phoneModes } },
  render: () => (
    <Navbar>
      <Navbar.Brand href="/" />
      <Navbar.Actions>
        <ColorSchemeToggle />
      </Navbar.Actions>
      <Navbar.Panel>
        <SideNav>
          <SideNav.Link href="/">Lorem ipsum</SideNav.Link>
          <SideNav.Section title="Dolor sit" href="/dolor">
            <SideNav.Link href="/dolor/amet">Amet consectetur</SideNav.Link>
            <SideNav.Link href="/dolor/tempor" active>
              Tempor incididunt
            </SideNav.Link>
          </SideNav.Section>
          <SideNav.Section title="Magna aliqua" href="/magna">
            <SideNav.Link href="/magna/enim">Ut enim ad minim</SideNav.Link>
          </SideNav.Section>
          <SideNav.Link href="/commodo">Ex ea commodo</SideNav.Link>
        </SideNav>
      </Navbar.Panel>
    </Navbar>
  ),
  play: async ({ canvas, userEvent }) => {
    const menu = canvas.getByRole("button", { name: "Menu" });
    await userEvent.click(menu);
    const link = await canvas.findByRole("link", { name: "Amet consectetur" });
    await waitFor(() => expect(link).toBeVisible());
    await userEvent.click(link);
    await waitFor(() => expect(menu).toHaveAttribute("aria-expanded", "false"));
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
          <Navbar.Brand href="/" />
          <Navbar.Links>
            <Navbar.Link href="/flakes">Lorem</Navbar.Link>
            <Navbar.Link href="/organizations" active>
              Ipsum
            </Navbar.Link>
            <Navbar.Link href="/docs">Lorem</Navbar.Link>
          </Navbar.Links>
          <Navbar.Actions>
            <ColorSchemeToggle />
            <Button href="/login" size="sm">
              Consectetur
            </Button>
          </Navbar.Actions>
        </Navbar>
      }
      content={
        <Padding block="xl">
          <Stack gap="lg">
            <Heading size="lg">Lorem ipsum dolor sit</Heading>
            <Text>
              Ipsum publish flakes, share private ones, and manage who can see
              them.
            </Text>
          </Stack>
        </Padding>
      }
    />
  ),
  play: async ({ canvas }) => {
    const brand = canvas.getAllByRole("link")[0];
    const heading = canvas.getByRole("heading", {
      name: "Lorem ipsum dolor sit",
    });
    await expect(heading.getBoundingClientRect().left).toBeGreaterThan(
      brand.getBoundingClientRect().left,
    );
  },
};
