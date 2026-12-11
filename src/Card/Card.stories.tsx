import type { Meta, StoryObj } from "@storybook/react-vite";

import Button from "../Button";
import Card from "./";

const meta = {
  title: "Components/Card",
  component: Card,
  decorators: [
    (Story) => (
      <div style={{ width: "100%", maxWidth: "28rem" }}>
        <Story />
      </div>
    ),
  ],
  render: (args) => (
    <Card {...args}>
      <Card.Header>
        <Card.Title>FlakeHub Cache</Card.Title>
        <Card.Description>
          A binary cache for your organization's flakes.
        </Card.Description>
      </Card.Header>
      <Card.Body>
        Push store paths from CI, and pull them on every machine in your
        organization.
      </Card.Body>
      <Card.Footer>
        <Button variant="primary">Get started</Button>
        <Button variant="ghost">Read the docs</Button>
      </Card.Footer>
    </Card>
  ),
} satisfies Meta<typeof Card>;

export default meta;
type Story = StoryObj<typeof meta>;

/** A header, a body and a row of actions. */
export const Default: Story = {};

/** A title alone, with its content. */
export const Simple: Story = {
  render: (args) => (
    <Card {...args}>
      <Card.Header>
        <Card.Title>Determinate Nix 3.9</Card.Title>
      </Card.Header>
      <Card.Body>Lazy trees are on by default.</Card.Body>
    </Card>
  ),
};

/** A footer ruled off from the body, for details rather than actions. */
export const DividedFooter: Story = {
  render: (args) => (
    <Card {...args}>
      <Card.Header>
        <Card.Title>DeterminateSystems/nix-installer</Card.Title>
        <Card.Description>
          Install Nix and flakes with one command.
        </Card.Description>
      </Card.Header>
      <Card.Footer divided>
        <span>v3.11.2</span>
        <Button size="sm" href="#">
          View
        </Button>
      </Card.Footer>
    </Card>
  ),
};

/**
 * With `href`, the card is a link. Its title is the link, stretched over the
 * whole card: all of it is clickable, and a screen reader names the link by
 * the title alone. The border firms up and the fill steps down on hover.
 */
export const Link: Story = {
  render: () => (
    <Card href="#">
      <Card.Header>
        <Card.Title>Determinate Nix</Card.Title>
        <Card.Description>
          Nix, with flakes, lazy trees and parallel evaluation.
        </Card.Description>
      </Card.Header>
    </Card>
  ),
};
