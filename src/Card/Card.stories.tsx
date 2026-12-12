import type { Meta, StoryObj } from "@storybook/react-vite";
import { FaGithub, FaMicrosoft } from "react-icons/fa6";
import { HiCheck, HiCommandLine, HiCube, HiShieldCheck } from "react-icons/hi2";
import { SiOkta } from "react-icons/si";

import Badge from "../Badge";
import Button from "../Button";
import Card from "./";

const meta = {
  title: "Components/Card",
  component: Card,
  decorators: [
    // A card's width, or a story's own `maxWidth`, like the grid's.
    (Story, { parameters }) => (
      <div style={{ width: "100%", maxWidth: parameters.maxWidth ?? "28rem" }}>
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

/** A badge in the upper right corner, above the title. */
export const BadgeEnd: Story = {
  render: (args) => (
    <Card {...args}>
      <Card.Corners end={<Badge tone="highlight">New</Badge>} />
      <Card.Header>
        <Card.Title>Parallel evaluation</Card.Title>
        <Card.Description>
          Evaluate a flake's outputs on every core.
        </Card.Description>
      </Card.Header>
    </Card>
  ),
};

/** A badge in the upper left corner. */
export const BadgeStart: Story = {
  render: (args) => (
    <Card {...args}>
      <Card.Corners start={<Badge tone="warning">Deprecated</Badge>} />
      <Card.Header>
        <Card.Title>nix-channel</Card.Title>
        <Card.Description>Use flakes and FlakeHub instead.</Card.Description>
      </Card.Header>
    </Card>
  ),
};

/** Something in both corners: an icon tile, and a badge. */
export const BothCorners: Story = {
  render: (args) => (
    <Card {...args}>
      <Card.Corners
        start={<Card.Icon icon={HiCube} />}
        end={<Badge tone="success">Stable</Badge>}
      />
      <Card.Header>
        <Card.Title>FlakeHub Cache</Card.Title>
        <Card.Description>
          A binary cache for your organization's flakes.
        </Card.Description>
      </Card.Header>
    </Card>
  ),
};

/**
 * A link to another site, as security.determinate.systems lists them: an
 * icon tile, the title and a line under it, and the site in the mono face.
 * `external` opens it in a new tab, and puts an arrow out of the box in the
 * upper right.
 */
export const External: Story = {
  render: () => (
    <Card href="https://determinate.systems" external>
      <Card.Corners start={<Card.Icon icon={HiShieldCheck} />} />
      <Card.Header>
        <Card.Title>Determinate Secure Packages overview</Card.Title>
        <Card.Description>
          What you get, how it fits your Nix setup, and how to start.
        </Card.Description>
      </Card.Header>
      <Card.Meta>determinate.systems</Card.Meta>
    </Card>
  ),
};

/** Linked cards in a grid, each with a corner, as a page of resources. */
export const Grid: Story = {
  parameters: { controls: { disable: true }, maxWidth: "52rem" },
  render: () => (
    <div
      style={{
        display: "grid",
        gridTemplateColumns: "repeat(auto-fill, minmax(16rem, 1fr))",
        gap: "1rem",
      }}
    >
      <Card href="https://docs.determinate.systems" external>
        <Card.Corners start={<Card.Icon icon={HiCommandLine} />} />
        <Card.Header>
          <Card.Title>Install Determinate Nix</Card.Title>
          <Card.Description>One command, on macOS and Linux.</Card.Description>
        </Card.Header>
        <Card.Meta>docs.determinate.systems</Card.Meta>
      </Card>
      <Card href="#cache">
        <Card.Corners
          start={<Card.Icon icon={HiCube} />}
          end={<Badge tone="highlight">New</Badge>}
        />
        <Card.Header>
          <Card.Title>FlakeHub Cache</Card.Title>
          <Card.Description>
            A binary cache for your organization's flakes.
          </Card.Description>
        </Card.Header>
        <Card.Meta>flakehub.com</Card.Meta>
      </Card>
    </div>
  ),
};

/** Two columns, side by side with a rule between. */
export const Columns: Story = {
  parameters: { maxWidth: "52rem" },
  render: (args) => (
    <Card {...args}>
      <Card.Columns>
        <Card.Column>
          <Card.Header>
            <Card.Title>Determinate Nix</Card.Title>
            <Card.Description>
              Nix, with flakes, lazy trees and parallel evaluation.
            </Card.Description>
          </Card.Header>
        </Card.Column>
        <Card.Column>
          <Card.Header>
            <Card.Title>FlakeHub</Card.Title>
            <Card.Description>
              Publish, discover and cache flakes for your team.
            </Card.Description>
          </Card.Header>
        </Card.Column>
      </Card.Columns>
    </Card>
  ),
};

const providers = [
  { icon: <FaGithub />, name: "GitHub" },
  { icon: <FaMicrosoft />, name: "Microsoft Entra" },
  { icon: <SiOkta />, name: "Okta" },
];

/**
 * FlakeHub's sign-in: its pitch in a narrow column, the form in a wide
 * one. On a phone the pitch goes, and the form has the card to itself.
 */
export const SignIn: Story = {
  parameters: { maxWidth: "64rem", controls: { disable: true } },
  render: () => (
    <Card>
      <Card.Columns widths="narrow-start">
        <Card.Column hideWhenStacked>
          <p
            style={{
              margin: 0,
              fontSize: "2rem",
              fontWeight: 300,
              lineHeight: 1.25,
            }}
          >
            Privately share and cache flakes across your team
          </p>
          <ul
            style={{
              display: "grid",
              gap: "0.75rem",
              margin: 0,
              padding: 0,
              listStyle: "none",
            }}
          >
            {[
              "Private flakes for your organization",
              "A secure binary cache for your builds",
              "Semantic versioning for every flake",
            ].map((point) => (
              <li
                key={point}
                style={{ display: "flex", gap: "0.75rem", alignItems: "start" }}
              >
                <HiCheck
                  aria-hidden="true"
                  style={{ flexShrink: 0, marginTop: "0.25rem" }}
                />
                {point}
              </li>
            ))}
          </ul>
        </Card.Column>
        <Card.Column>
          <Card.Header>
            <Card.Title as="h2">Welcome to FlakeHub</Card.Title>
            <Card.Description>
              New user? Register by choosing how you sign in.
            </Card.Description>
          </Card.Header>
          <div style={{ display: "grid", gap: "0.75rem" }}>
            {providers.map(({ icon, name }) => (
              <Button key={name} size="lg" shape="rounded" icon={icon}>
                {name}
              </Button>
            ))}
          </div>
        </Card.Column>
      </Card.Columns>
    </Card>
  ),
};

/** On a phone, the columns stack, and the sign-in's pitch goes. */
export const SignInStacked: Story = {
  ...SignIn,
  globals: { viewport: { value: "mobile1" } },
};

/** Stacked, the columns keep a rule between them. */
export const ColumnsStacked: Story = {
  ...Columns,
  globals: { viewport: { value: "mobile1" } },
};
