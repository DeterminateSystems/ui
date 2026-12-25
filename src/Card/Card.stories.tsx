import type { Meta, StoryObj } from "@storybook/react-vite";
import { FaGithub, FaMicrosoft } from "react-icons/fa6";
import { HiCommandLine, HiCube, HiShieldCheck } from "react-icons/hi2";
import { SiOkta } from "react-icons/si";
import { expect } from "storybook/test";

import { phoneModes } from "../../.storybook/modes";
import Badge from "../Badge";
import Button from "../Button";
import LayoutGrid from "../Grid";
import Stack from "../Stack";
import { Checklist, Text, Width } from "../stories";
import Card from "./";

const meta = {
  title: "Molecules/Card",
  component: Card,
  decorators: [
    // A card's width, or a story's own `maxWidth`, like the grid's.
    (Story, { parameters }) => (
      <Width max={typeof parameters.maxWidth === "string" ? parameters.maxWidth : "28rem"}>
        <Story />
      </Width>
    ),
  ],
  render: (args) => (
    <Card {...args}>
      <Card.Header>
        <Card.Title>Lorem ipsum</Card.Title>
        <Card.Description>Dolor sit amet, consectetur adipiscing elit.</Card.Description>
      </Card.Header>
      <Card.Body>Sed do eiusmod tempor incididunt ut labore et dolore magna aliqua.</Card.Body>
      <Card.Footer>
        <Button variant="primary">Lorem ipsum</Button>
        <Button variant="ghost">Dolor sit</Button>
      </Card.Footer>
    </Card>
  ),
} satisfies Meta<typeof Card>;

export default meta;
type Story = StoryObj<typeof meta>;

/** A header, a body and a row of actions. */
export const Default: Story = {};

/** Larger, for a card that's a section of a page. */
export const Large: Story = {
  args: { size: "lg" },
  parameters: { maxWidth: "52rem" },
};

/** A title alone, with its content. */
export const Simple: Story = {
  render: (args) => (
    <Card {...args}>
      <Card.Header>
        <Card.Title>Ut enim ad minim</Card.Title>
      </Card.Header>
      <Card.Body>Quis nostrud exercitation ullamco.</Card.Body>
    </Card>
  ),
};

/** A footer ruled off from the body, for details rather than actions. */
export const DividedFooter: Story = {
  render: (args) => (
    <Card {...args}>
      <Card.Header>
        <Card.Title>lorem/ipsum-dolor</Card.Title>
        <Card.Description>Sit amet, consectetur adipiscing elit.</Card.Description>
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
        <Card.Title>Duis aute irure</Card.Title>
        <Card.Description>Duis aute irure dolor in reprehenderit in voluptate.</Card.Description>
      </Card.Header>
    </Card>
  ),
};

/** `filled` and a link: it keeps its background. */
export const FilledLink: Story = {
  tags: ["!dev", "!autodocs"],
  parameters: { chromatic: { disableSnapshot: true } },
  render: () => (
    <Card filled href="#" data-testid="card">
      <Card.Header>
        <Card.Title>Duis aute irure</Card.Title>
      </Card.Header>
    </Card>
  ),
  play: async ({ canvas }) => {
    const { backgroundColor } = getComputedStyle(canvas.getByTestId("card"));
    await expect(backgroundColor).not.toBe("rgba(0, 0, 0, 0)");
  },
};

/** A badge in the upper right corner, beside the title. */
export const BadgeEnd: Story = {
  render: (args) => (
    <Card {...args}>
      <Card.Header end={<Badge tone="highlight">Lorem</Badge>}>
        <Card.Title>Velit esse cillum</Card.Title>
        <Card.Description>Dolore eu fugiat nulla pariatur.</Card.Description>
      </Card.Header>
    </Card>
  ),
};

/** A badge in the upper left corner. */
export const BadgeStart: Story = {
  render: (args) => (
    <Card {...args}>
      <Card.Corners start={<Badge tone="warning">Ipsum</Badge>} />
      <Card.Header>
        <Card.Title>excepteur-sint</Card.Title>
        <Card.Description>Occaecat cupidatat non proident.</Card.Description>
      </Card.Header>
    </Card>
  ),
};

/** Something in both corners: an icon tile, and a badge. */
export const BothCorners: Story = {
  render: (args) => (
    <Card {...args}>
      <Card.Corners start={<Card.Icon icon={HiCube} />} end={<Badge tone="success">Dolor</Badge>} />
      <Card.Header>
        <Card.Title>Lorem ipsum</Card.Title>
        <Card.Description>Dolor sit amet, consectetur adipiscing elit.</Card.Description>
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
    <Card href="https://example.com" external>
      <Card.Corners start={<Card.Icon icon={HiShieldCheck} />} />
      <Card.Header>
        <Card.Title>Sunt in culpa qui officia</Card.Title>
        <Card.Description>Deserunt mollit anim id est laborum.</Card.Description>
      </Card.Header>
      <Card.Meta>example.com</Card.Meta>
    </Card>
  ),
};

/** Linked cards in a grid, each with a corner, as a page of resources. */
export const Grid: Story = {
  parameters: { controls: { disable: true }, maxWidth: "52rem" },
  render: () => (
    <LayoutGrid minChildWidth="16rem">
      <Card href="https://example.org" external>
        <Card.Corners start={<Card.Icon icon={HiCommandLine} />} />
        <Card.Header>
          <Card.Title>Sed ut perspiciatis</Card.Title>
          <Card.Description>Unde omnis iste natus error sit.</Card.Description>
        </Card.Header>
        <Card.Meta>example.org</Card.Meta>
      </Card>
      <Card href="#cache">
        <Card.Corners
          start={<Card.Icon icon={HiCube} />}
          end={<Badge tone="highlight">Lorem</Badge>}
        />
        <Card.Header>
          <Card.Title>Lorem ipsum</Card.Title>
          <Card.Description>Dolor sit amet, consectetur adipiscing elit.</Card.Description>
        </Card.Header>
        <Card.Meta>example.net</Card.Meta>
      </Card>
    </LayoutGrid>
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
            <Card.Title>Duis aute irure</Card.Title>
            <Card.Description>
              Duis aute irure dolor in reprehenderit in voluptate.
            </Card.Description>
          </Card.Header>
        </Card.Column>
        <Card.Column>
          <Card.Header>
            <Card.Title>Totam rem</Card.Title>
            <Card.Description>Aperiam, eaque ipsa quae ab illo inventore.</Card.Description>
          </Card.Header>
        </Card.Column>
      </Card.Columns>
    </Card>
  ),
};

/** A linked card is a link all over, whichever column has the title or a backdrop. */
export const LinkedColumns: Story = {
  tags: ["!dev", "!autodocs"],
  parameters: { maxWidth: "52rem", chromatic: { disableSnapshot: true } },
  render: () => (
    <Stack>
      <Card href="#" data-testid="title-over-backdrop">
        <Card.Columns>
          <Card.Column backdrop={<span />}>
            <Card.Title>Duis aute irure</Card.Title>
          </Card.Column>
          <Card.Column>Totam rem</Card.Column>
        </Card.Columns>
      </Card>
      <Card href="#" data-testid="title-beside-backdrop">
        <Card.Columns>
          <Card.Column>
            <Card.Title>Aperiam eaque</Card.Title>
          </Card.Column>
          <Card.Column backdrop={<span />}>Ipsa quae</Card.Column>
        </Card.Columns>
      </Card>
    </Stack>
  ),
  play: async ({ canvas }) => {
    for (const id of ["title-over-backdrop", "title-beside-backdrop"]) {
      const { left, top, width, height } = canvas.getByTestId(id).getBoundingClientRect();
      for (const x of [0.04, 0.96]) {
        const hit = document.elementFromPoint(
          left + width * x,
          top + height * (x < 0.5 ? 0.1 : 0.9),
        );
        await expect(hit?.closest("a")).not.toBeNull();
      }
    }
  },
};

const providers = [
  { icon: <FaGithub />, name: "Lorem" },
  { icon: <FaMicrosoft />, name: "Ipsum dolor" },
  { icon: <SiOkta />, name: "Sit" },
];

/**
 * A sign-in: its pitch in a narrow column, the form in a wide one. On a
 * phone the pitch goes, and the form has the card to itself.
 */
export const SignIn: Story = {
  parameters: { maxWidth: "64rem", controls: { disable: true } },
  render: () => (
    <Card>
      <Card.Columns widths="narrow-start">
        <Card.Column hideWhenStacked>
          <Text size="display">Lorem ipsum dolor sit amet, consectetur</Text>
          <Checklist
            items={[
              "Adipiscing elit, sed do eiusmod",
              "Tempor incididunt ut labore",
              "Et dolore magna aliqua",
            ]}
          />
        </Card.Column>
        <Card.Column>
          <Card.Header>
            <Card.Title as="h2">Ut enim ad minim veniam</Card.Title>
            <Card.Description>Quis nostrud exercitation ullamco laboris.</Card.Description>
          </Card.Header>
          <Stack gap="sm">
            {providers.map(({ icon, name }) => (
              <Button key={name} size="lg" shape="rounded" icon={icon}>
                {name}
              </Button>
            ))}
          </Stack>
        </Card.Column>
      </Card.Columns>
    </Card>
  ),
};

/** On a phone, the columns stack, and the sign-in's pitch goes. */
export const SignInStacked: Story = {
  ...SignIn,
  globals: { viewport: { value: "mobile1" } },
  parameters: { chromatic: { modes: phoneModes } },
};

/** Stacked, the columns keep a rule between them. */
export const ColumnsStacked: Story = {
  ...Columns,
  globals: { viewport: { value: "mobile1" } },
  parameters: { chromatic: { modes: phoneModes } },
};
