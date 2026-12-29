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
import { expect, fn, waitFor, within } from "storybook/test";

import { desktopModes, phoneModes, wideDesktopModes } from "../../.storybook/modes";
import Avatar from "../Avatar";
import Button from "../Button";
import ColorSchemeToggle from "../ColorSchemeToggle";
import Container from "../Container";
import DropdownMenu from "../DropdownMenu";
import Modal from "../Modal";
import PageLayout from "../PageLayout";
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

/**
 * The logo, the links, a call to action that moves into the menu on a phone, then the color scheme,
 * then a sign-in button.
 */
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
              Quis nostrud exercitation for installing Lorem ipsum, building with flakes, and
              running Nix across your organization.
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
  // It ends closed: the open one, below, is what Chromatic captures.
  parameters: { chromatic: { disableSnapshot: true } },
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
            <Navbar.MenuLink href="/flakehub" description="Sed do eiusmod tempor">
              Labore
            </Navbar.MenuLink>
            <Navbar.MenuLink href="/secure-packages" description="Ut enim ad minim veniam">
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
            <Text>Nix for teams, with flakes and the parallel evaluator on from the start.</Text>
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
    await waitFor(async () => expect(body.getByRole("link", { name: /^Labore/ })).toBeVisible());
    await expect(body.getByRole("link", { name: /^Lorem ipsum/ })).toHaveAttribute(
      "aria-current",
      "page",
    );
    await userEvent.keyboard("{Escape}");
  },
};

/** A megamenu: a menu with `columns` of titled sections, its links with icons. */
export const Megamenu: Story = {
  globals: { viewport: { value: "desktop" } },
  // It ends closed: the open one, below, is what Chromatic captures.
  parameters: { chromatic: { disableSnapshot: true } },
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
              <Navbar.MenuLink href="/flakehub" icon={HiCube} description="Sed do eiusmod tempor">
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
              <Navbar.MenuLink href="/careers" icon={HiBriefcase} description="In voluptate velit">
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
    await waitFor(async () => expect(body.getByRole("list", { name: "Incididunt" })).toBeVisible());
    await expect(body.getByRole("link", { name: /^Laboris/ })).toBeVisible();
    await userEvent.keyboard("{Escape}");
  },
};

/**
 * Signed in: an avatar's account menu where the sign-in button was. The active link is as wide as
 * an inactive one with the same text.
 */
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
              <Avatar src="/detsys-avatar.svg" size="sm" />
            </DropdownMenu.Trigger>
            <DropdownMenu.Content>
              <DropdownMenu.Group label="Lorem ipsum">
                <DropdownMenu.LinkItem href="/dashboard" icon={<HiSquares2X2 />}>
                  Lorem
                </DropdownMenu.LinkItem>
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
        </Navbar.Actions>
      </Navbar>
      <Container size="xl">
        <Padding block="xl">
          <Stack gap="md">
            <Heading size="lg">Lorem</Heading>
            <Text>Lorem ipsum dolor sit amet, consectetur adipiscing elit.</Text>
          </Stack>
        </Padding>
      </Container>
    </>
  ),
  play: async ({ canvas }) => {
    const [active, inactive] = canvas.getAllByRole("link", { name: "Lorem" });
    await expect(active).toHaveAttribute("aria-current", "page");
    await expect(inactive).not.toHaveAttribute("aria-current");
    await expect(active.getBoundingClientRect().width).toBe(inactive.getBoundingClientRect().width);
  },
};

/**
 * On a phone: the logo and the color scheme stay, and the menu button opens the links and the call
 * to action over the page.
 */
export const Phone: Story = {
  globals: { viewport: { value: "mobile1" } },
  // It ends closed: the open one, below, is what Chromatic captures.
  parameters: { chromatic: { disableSnapshot: true } },
  render: Default.render,
  play: async ({ canvas, userEvent }) => {
    await expect(canvas.queryByRole("link", { name: "Dolor" })).toBeNull();
    await userEvent.click(canvas.getByRole("button", { name: "Menu" }));
    await waitFor(async () => expect(canvas.getByRole("link", { name: "Dolor" })).toBeVisible());
    await expect(canvas.getByRole("link", { name: "Lorem" })).toHaveAttribute(
      "aria-current",
      "page",
    );
    await expect(canvas.getByRole("link", { name: "Sit amet" })).toBeVisible();

    await userEvent.click(canvas.getByRole("link", { name: "Sit amet" }));
    await waitFor(async () => expect(canvas.queryByRole("link", { name: "Dolor" })).toBeNull());

    const menu = canvas.getByRole("button", { name: "Menu" });
    await userEvent.click(menu);
    await waitFor(async () => expect(canvas.getByRole("link", { name: "Dolor" })).toBeVisible());
    canvas.getByRole("link", { name: "Dolor" }).focus();
    await userEvent.keyboard("{Escape}");
    await waitFor(async () => expect(canvas.queryByRole("link", { name: "Dolor" })).toBeNull());
    await expect(menu).toHaveFocus();

    await userEvent.click(menu);
    await waitFor(async () => expect(canvas.getByRole("link", { name: "Dolor" })).toBeVisible());
    window.dispatchEvent(new PopStateEvent("popstate"));
    await waitFor(async () => expect(canvas.queryByRole("link", { name: "Dolor" })).toBeNull());
  },
};

const requestDemo = fn();

/**
 * On a phone, a call to action that's a button, such as one that opens a dialog: pressing it in
 * the menu closes the menu first. Escape closes it too, back on the menu button.
 */
export const PhoneButtonAction: Story = {
  globals: { viewport: { value: "mobile1" } },
  // It ends closed: the open one, below, is what Chromatic captures.
  parameters: { chromatic: { disableSnapshot: true } },
  render: () => (
    <Navbar>
      <Navbar.Brand href="/" />
      <Navbar.Links>
        <Navbar.Link href="/dashboard" active>
          Lorem
        </Navbar.Link>
        <Navbar.Menu label="Ipsum">
          <Navbar.MenuLink href="/ipsum">All ipsum</Navbar.MenuLink>
          <Navbar.MenuLink href="/ipsum/dolor">Dolor</Navbar.MenuLink>
          <Navbar.MenuLink href="/ipsum/sit">Sit amet</Navbar.MenuLink>
        </Navbar.Menu>
      </Navbar.Links>
      <Navbar.Actions collapse>
        <Button size="sm" variant="primary" onClick={requestDemo}>
          Consectetur
        </Button>
      </Navbar.Actions>
      <Navbar.Actions>
        <ColorSchemeToggle />
      </Navbar.Actions>
    </Navbar>
  ),
  play: async ({ canvas, userEvent }) => {
    requestDemo.mockClear();
    const menu = canvas.getByRole("button", { name: "Menu" });

    await userEvent.click(menu);
    await userEvent.click(await canvas.findByRole("button", { name: "Consectetur" }));
    await expect(requestDemo).toHaveBeenCalledOnce();
    await waitFor(async () => expect(canvas.queryByRole("link", { name: "Dolor" })).toBeNull());

    await userEvent.click(menu);
    await waitFor(async () =>
      expect(canvas.getByRole("link", { name: "All ipsum" })).toBeVisible(),
    );
    await userEvent.keyboard("{Escape}");
    await waitFor(async () => expect(canvas.queryByRole("link", { name: "All ipsum" })).toBeNull());
  },
};

/** On a phone, a dialog opened from the menu stays open once the menu closes. */
export const PhoneDialogAction: Story = {
  globals: { viewport: { value: "mobile1" } },
  tags: ["!dev"],
  parameters: { chromatic: { disableSnapshot: true } },
  render: () => (
    <Navbar>
      <Navbar.Brand href="/" />
      <Navbar.Links>
        <Navbar.Link href="/lorem">Lorem</Navbar.Link>
      </Navbar.Links>
      <Navbar.Actions collapse>
        <Modal>
          <Modal.Trigger render={<Button size="sm">Consectetur</Button>} />
          <Modal.Content size="sm">
            <Modal.Header>
              <Modal.Title>Dolor sit amet</Modal.Title>
            </Modal.Header>
          </Modal.Content>
        </Modal>
      </Navbar.Actions>
    </Navbar>
  ),
  play: async ({ canvas, canvasElement, userEvent }) => {
    const body = within(canvasElement.ownerDocument.body);
    const menu = canvas.getByRole("button", { name: "Menu" });
    await userEvent.click(menu);
    await userEvent.click(await canvas.findByRole("button", { name: "Consectetur" }));
    await waitFor(async () =>
      expect(body.getByRole("dialog", { name: "Dolor sit amet" })).toBeVisible(),
    );
    await expect(menu).toHaveAttribute("aria-expanded", "false");
    await userEvent.click(body.getByRole("button", { name: "Close" }));
    await waitFor(async () => expect(body.queryByRole("dialog")).toBeNull());
  },
};

/** Over a narrow `PageLayout`: the bar is as wide as a wide page, so the content sits inside it. */
export const NarrowPage: Story = {
  globals: { viewport: { value: "wideDesktop" } },
  parameters: { chromatic: { modes: wideDesktopModes } },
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
            <Text>Ipsum publish flakes, share private ones, and manage who can see them.</Text>
          </Stack>
        </Padding>
      }
    />
  ),
  play: async ({ canvas }) => {
    const [brand] = canvas.getAllByRole("link");
    const heading = canvas.getByRole("heading", {
      name: "Lorem ipsum dolor sit",
    });
    await expect(heading.getBoundingClientRect().left).toBeGreaterThan(
      brand.getBoundingClientRect().left,
    );
  },
};

/** The menu of links, open. */
export const WithMenuOpen: Story = {
  ...WithMenu,
  name: "With menu, open",
  parameters: { chromatic: { modes: desktopModes, disableSnapshot: false } },
  play: async ({ canvasElement, canvas, userEvent }) => {
    const body = within(canvasElement.ownerDocument.body);
    await userEvent.click(canvas.getByRole("button", { name: "Elit" }));
    await waitFor(async () => expect(body.getByRole("link", { name: /^Labore/ })).toBeVisible());
  },
};

/** The megamenu, open. */
export const MegamenuOpen: Story = {
  ...Megamenu,
  name: "Megamenu, open",
  parameters: { chromatic: { modes: desktopModes, disableSnapshot: false } },
  play: async ({ canvasElement, canvas, userEvent }) => {
    const body = within(canvasElement.ownerDocument.body);
    await userEvent.click(canvas.getByRole("button", { name: "Elit" }));
    await waitFor(async () => expect(body.getByRole("list", { name: "Incididunt" })).toBeVisible());
  },
};

/** On a phone, the menu open over the page. */
export const PhoneOpen: Story = {
  ...Phone,
  name: "Phone, open",
  parameters: { chromatic: { modes: phoneModes, disableSnapshot: false } },
  play: async ({ canvas, userEvent }) => {
    await userEvent.click(canvas.getByRole("button", { name: "Menu" }));
    await waitFor(async () => expect(canvas.getByRole("link", { name: "Dolor" })).toBeVisible());
  },
};

/** On a phone, open, with a menu of links inside it. */
export const PhoneButtonActionOpen: Story = {
  ...PhoneButtonAction,
  name: "Phone button action, open",
  parameters: { chromatic: { modes: phoneModes, disableSnapshot: false } },
  play: async ({ canvas, userEvent }) => {
    await userEvent.click(canvas.getByRole("button", { name: "Menu" }));
    await waitFor(async () =>
      expect(canvas.getByRole("link", { name: "All ipsum" })).toBeVisible(),
    );
  },
};
