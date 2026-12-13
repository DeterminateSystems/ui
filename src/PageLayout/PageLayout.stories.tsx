import type { Meta, StoryObj } from "@storybook/react-vite";
import { expect, waitFor } from "storybook/test";

import Container from "../Container";
import Stack from "../Stack";
import { Heading, Placeholder, Text, withInertLinks } from "../stories";
import PageLayout from "./";

const meta = {
  title: "Layout/PageLayout",
  component: PageLayout,
  args: { content: null },
  parameters: { bleed: true, controls: { disable: true } },
  decorators: [withInertLinks],
} satisfies Meta<typeof PageLayout>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {
  render: () => (
    <PageLayout
      header={
        <Container as="header" size="xl">
          <Placeholder>Navbar</Placeholder>
        </Container>
      }
      content={
        <>
          <Heading size="lg">Flakes</Heading>
          <Text>
            Discover flakes from the Nix community, publish your own, and share
            private flakes across your organization.
          </Text>
        </>
      }
      footer={
        <Container size="xl">
          <Text size="sm" muted>
            © Determinate Systems
          </Text>
        </Container>
      }
    />
  ),
  play: async ({ canvas }) => {
    await expect(canvas.getByRole("main")).toBeVisible();
    await expect(canvas.getByRole("contentinfo")).toBeVisible();
  },
};

/** The content narrower than the navbar, as on FlakeHub. */
export const Narrow: Story = {
  globals: { viewport: { value: "desktop" } },
  render: () => (
    <PageLayout
      width="narrow"
      header={
        <Container as="header" size="xl">
          <Placeholder>Navbar</Placeholder>
        </Container>
      }
      content={
        <>
          <Heading size="lg">Register an organization</Heading>
          <Text>
            Organizations publish flakes, share private ones, and manage who can
            see them.
          </Text>
        </>
      }
      footer={
        <Container size="xl">
          <Text size="sm" muted>
            © Determinate Systems
          </Text>
        </Container>
      }
    />
  ),
};

/** As wide as a 90rem navbar, as on the docs site. */
export const Wide: Story = {
  globals: { viewport: { value: "desktop" } },
  render: () => (
    <PageLayout
      width="wide"
      header={
        <Container as="header" size="2xl">
          <Placeholder>Navbar</Placeholder>
        </Container>
      }
      content={
        <>
          <Heading size="lg">Network allowlist configuration</Heading>
          <Text>
            In a locked-down network, allow the domains Determinate reaches.
          </Text>
        </>
      }
    />
  ),
};

/** Panes wrap under the content on a narrow screen. */
export const WithPanes: Story = {
  globals: { viewport: { value: "desktop" } },
  render: () => (
    <PageLayout
      header={
        <Container as="header" size="xl">
          <Placeholder>Navbar</Placeholder>
        </Container>
      }
      content={
        <>
          <Heading size="lg">DeterminateSystems/nix-installer</Heading>
          <Text>
            Install Nix and flakes with the Determinate Nix Installer, on macOS,
            Linux, and Windows Subsystem for Linux.
          </Text>
        </>
      }
      panes={[
        <Placeholder key="version">Latest version</Placeholder>,
        <Placeholder key="owner">Owner</Placeholder>,
      ]}
      footer={
        <Container size="xl">
          <Text size="sm" muted>
            © Determinate Systems
          </Text>
        </Container>
      }
    />
  ),
};

/** A docs page: navigation on the left, a table of contents on the right, both staying in view. */
export const ThreeColumns: Story = {
  globals: { viewport: { value: "desktop" } },
  render: () => (
    <PageLayout
      width="wide"
      stickyTop="0px"
      panesFrom="lg"
      header={
        <Container as="header" size="2xl">
          <Placeholder>Navbar</Placeholder>
        </Container>
      }
      sidebar={<Placeholder>Navigation</Placeholder>}
      content={
        <>
          <Heading size="lg">Network allowlist configuration</Heading>
          <Stack>
            <Heading size="md">Required domains</Heading>
            <Text>
              Allow these in every network: FlakeHub, its cache, and the
              installer. Determinate Nix reaches them to fetch flakes, pull
              store paths, and check for updates.
            </Text>
            <Placeholder>Domain list</Placeholder>
          </Stack>
          <Stack>
            <Heading size="md">Optional domains</Heading>
            <Text>
              Allow these when you sign in through GitHub, Entra, or Okta, so
              the login flow can reach your identity provider.
            </Text>
            <Placeholder>Domain list</Placeholder>
          </Stack>
          <Stack>
            <Heading size="md">GitHub domains</Heading>
            <Text>
              Allow these when your flakes live on GitHub, or when you sign in
              to FlakeHub with a GitHub account.
            </Text>
            <Placeholder>Domain list</Placeholder>
          </Stack>
          <Stack>
            <Heading size="md">IP addresses</Heading>
            <Text>
              Where a firewall works by address rather than name, allow the
              ranges FlakeHub publishes, and check them again when they change.
            </Text>
            <Placeholder>Address list</Placeholder>
          </Stack>
          <Stack>
            <Heading size="md">Entra domains</Heading>
            <Text>
              Allow these when your organization signs in to FlakeHub through
              Microsoft Entra ID.
            </Text>
            <Placeholder>Domain list</Placeholder>
          </Stack>
          <Stack>
            <Heading size="md">Okta domains</Heading>
            <Text>
              Allow your Okta organization's domain when you sign in to FlakeHub
              through Okta.
            </Text>
            <Placeholder>Domain list</Placeholder>
          </Stack>
          <Stack>
            <Heading size="md">Proxies</Heading>
            <Text>
              A proxy that inspects TLS needs its certificate trusted by
              Determinate Nix, or every fetch fails its checks.
            </Text>
            <Placeholder>Proxy settings</Placeholder>
          </Stack>
          <Stack>
            <Heading size="md">Checking access</Heading>
            <Text>
              Run a build that pulls from FlakeHub Cache. If it substitutes
              store paths rather than building them, the allowlist works.
            </Text>
            <Placeholder>Command</Placeholder>
          </Stack>
        </>
      }
      panes={[<Placeholder key="toc">On this page</Placeholder>]}
      footer={
        <Container size="2xl">
          <Text size="sm" muted>
            © Determinate Systems
          </Text>
        </Container>
      }
    />
  ),
  play: async ({ canvas, canvasElement }) => {
    const window = canvasElement.ownerDocument.defaultView!;
    const toc = canvas.getByText("On this page");
    // Chromatic's phone and tablet modes: the panes hide below `lg`.
    if (!window.matchMedia("(min-width: 64rem)").matches) {
      await expect(toc).not.toBeVisible();
      return;
    }
    const navbar = canvas.getByText("Navbar");
    // Past the header, but short of the footer, which pushes the columns up.
    window.scrollTo(0, 200);
    await waitFor(() =>
      expect(navbar.getBoundingClientRect().bottom).toBeLessThan(0),
    );
    for (const element of [canvas.getByText("Navigation"), toc]) {
      await expect(element).toBeVisible();
      await expect(element.getBoundingClientRect().top).toBeGreaterThanOrEqual(
        0,
      );
    }
  },
};
