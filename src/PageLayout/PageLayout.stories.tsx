import type { Meta, StoryObj } from "@storybook/react-vite";
import { expect } from "storybook/test";

import Container from "../Container";
import { Heading, Placeholder, Text, withInertLinks } from "../stories";
import PageLayout from "./";

const meta = {
  title: "Layout/PageLayout",
  component: PageLayout,
  args: { content: null },
  // A whole page, edge to edge, and links in it go nowhere.
  parameters: { bleed: true, controls: { disable: true } },
  decorators: [withInertLinks],
} satisfies Meta<typeof PageLayout>;

export default meta;
type Story = StoryObj<typeof meta>;

/** A header, the page, and a footer at the bottom of the screen. */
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

/**
 * A narrow width: the content narrower than the navbar over it, as on
 * FlakeHub, so the two make a T on a wide screen.
 */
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

/**
 * Panes beside the page, as a flake's page has its versions: they wrap
 * under the content on a narrow screen.
 */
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
