import type { Meta, StoryObj } from "@storybook/react-vite";
import { expect } from "storybook/test";

import Brandmark from "../Brandmark";
import Card from "../Card";
import CodeBlock from "../CodeBlock";
import ColorSchemeToggle from "../ColorSchemeToggle";
import Container from "../Container";
import Navbar from "../Navbar";
import { Heading, Text, withInertLinks } from "../stories";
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
        <Navbar>
          <Navbar.Brand href="/">
            <Brandmark hover />
            FlakeHub
          </Navbar.Brand>
          <Navbar.Links>
            <Navbar.Link href="/flakes" active>
              Flakes
            </Navbar.Link>
            <Navbar.Link href="/orgs">Orgs</Navbar.Link>
          </Navbar.Links>
          <Navbar.Actions>
            <ColorSchemeToggle />
          </Navbar.Actions>
        </Navbar>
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
 * A narrow width: the content narrower than the navbar over it, as on FlakeHub, so
 * the two make a T on a wide screen.
 */
export const Narrow: Story = {
  globals: { viewport: { value: "desktop" } },
  render: () => (
    <PageLayout
      width="narrow"
      header={
        <Navbar>
          <Navbar.Brand href="/">
            <Brandmark hover />
            FlakeHub
          </Navbar.Brand>
          <Navbar.Links>
            <Navbar.Link href="/flakes" active>
              Flakes
            </Navbar.Link>
            <Navbar.Link href="/orgs">Orgs</Navbar.Link>
          </Navbar.Links>
          <Navbar.Actions>
            <ColorSchemeToggle />
          </Navbar.Actions>
        </Navbar>
      }
      content={
        <Card>
          <Card.Header>
            <Card.Title>Register an organization</Card.Title>
            <Card.Description>
              Organizations publish flakes, share private ones, and manage who
              can see them.
            </Card.Description>
          </Card.Header>
          <Card.Body>
            You can register one for yourself, or for a business or institution.
          </Card.Body>
        </Card>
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
 * A pane beside the page, as a flake's page has its versions: it wraps
 * under the content on a narrow screen.
 */
export const WithPanes: Story = {
  globals: { viewport: { value: "desktop" } },
  render: () => (
    <PageLayout
      header={
        <Navbar>
          <Navbar.Brand href="/">
            <Brandmark hover />
            FlakeHub
          </Navbar.Brand>
          <Navbar.Links>
            <Navbar.Link href="/flakes" active>
              Flakes
            </Navbar.Link>
            <Navbar.Link href="/orgs">Orgs</Navbar.Link>
          </Navbar.Links>
          <Navbar.Actions>
            <ColorSchemeToggle />
          </Navbar.Actions>
        </Navbar>
      }
      content={
        <>
          <Heading size="lg">DeterminateSystems/nix-installer</Heading>
          <Text>
            Install Nix and flakes with the Determinate Nix Installer, on macOS,
            Linux, and Windows Subsystem for Linux.
          </Text>
          <CodeBlock
            lang="shellscript"
            code="curl -fsSL https://install.determinate.systems/nix | sh -s -- install"
          />
        </>
      }
      panes={[
        <Card key="version">
          <Card.Header>
            <Card.Title>Latest version</Card.Title>
            <Card.Description>0.1.42, published today</Card.Description>
          </Card.Header>
          <Card.Body>
            Every version is immutable, and pinned by its semantic version.
          </Card.Body>
        </Card>,
        <Card key="owner">
          <Card.Header>
            <Card.Title>Owner</Card.Title>
            <Card.Description>DeterminateSystems</Card.Description>
          </Card.Header>
        </Card>,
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
