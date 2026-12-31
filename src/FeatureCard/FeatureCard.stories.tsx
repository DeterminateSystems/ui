import type { Meta, StoryObj } from "@storybook/react-vite";
import { expect } from "storybook/test";

import { phoneModes } from "../../.storybook/modes";
import Badge from "../Badge";
import Button from "../Button";
import Card from "../Card";
import CodeBlock from "../CodeBlock";
import Grid from "../Grid";
import Group from "../Group";
import Stack from "../Stack";
import { withWidth } from "../stories";
import FeatureCard from "./";

const meta = {
  title: "Organisms/FeatureCard",
  component: FeatureCard,
  args: { children: null, visual: null },
  argTypes: {
    backdrop: { control: "inline-radio", options: ["tonal", "brand", "pale"] },
    tone: { control: "inline-radio", options: ["blue", "violet", "orange"] },
    side: { control: "inline-radio", options: ["start", "end", "top"] },
    children: { control: false },
    visual: { control: false },
  },
  decorators: [withWidth("72rem")],
  render: (args) => (
    <FeatureCard
      {...args}
      visual={
        <Card filled>
          <Card.Body>
            <Stack as="ul">
              <li>Adipiscing</li>
              <li>Eiusmod</li>
              <li>
                <Group justify="between" wrap={false}>
                  Incididunt
                  <Badge tone="warning">Tempor</Badge>
                </Group>
              </li>
            </Stack>
          </Card.Body>
        </Card>
      }
    >
      <Card.Header>
        <Card.Title as="h2">Lorem ipsum dolor sit amet, consectetur elit</Card.Title>
        <Card.Description>
          Sed do eiusmod tempor incididunt ut labore et dolore magna aliqua, ut enim ad minim
          veniam.
        </Card.Description>
      </Card.Header>
      <Card.Footer>
        <Button variant="primary" href="#">
          Tempor incididunt
        </Button>
      </Card.Footer>
    </FeatureCard>
  ),
} satisfies Meta<typeof FeatureCard>;

export default meta;
type Story = StoryObj<typeof meta>;

/** Copy, and a panel on the brandmark's hexagons, in shades of one tone. */
export const Default: Story = {};

/** The hexagons in the brand's own colors. It's loud, so use it once a page. */
export const Brand: Story = {
  args: { backdrop: "brand" },
};

/** One hexagon, on a tint of its tone. */
export const Pale: Story = {
  args: { backdrop: "pale" },
};

/** The visual first, for a page with more than one: here, code, which is a surface of its own. */
export const VisualFirst: Story = {
  args: { side: "start", tone: "violet" },
  render: (args) => (
    <FeatureCard
      {...args}
      visual={
        <CodeBlock
          title="lorem.nix"
          lang="nix"
          code={`{
  lorem = "ipsum";
  dolor.sit = [
    "amet"
    "elit"
  ];
}`}
        />
      }
    >
      <Card.Header>
        <Card.Title as="h2">Duis aute irure dolor in reprehenderit</Card.Title>
        <Card.Description>
          Excepteur sint occaecat cupidatat non proident, sunt in culpa qui officia deserunt mollit
          anim id est laborum.
        </Card.Description>
      </Card.Header>
      <Card.Footer>
        <Button href="#">Excepteur sint</Button>
      </Card.Footer>
    </FeatureCard>
  ),
};

/** The visual on top, at every width, for a few side by side. */
export const VisualOnTop: Story = {
  parameters: { controls: { disable: true } },
  render: () => (
    <Grid gap="lg" minChildWidth="20rem">
      <FeatureCard
        side="top"
        backdrop="brand"
        visual={
          <Card filled>
            <Card.Body>
              <Stack as="ul">
                <li>Adipiscing</li>
                <li>Eiusmod</li>
                <li>
                  <Group justify="between" wrap={false}>
                    Incididunt
                    <Badge tone="warning">Tempor</Badge>
                  </Group>
                </li>
              </Stack>
            </Card.Body>
          </Card>
        }
      >
        <Card.Header>
          <Card.Title as="h2">Lorem ipsum dolor sit amet</Card.Title>
          <Card.Description>
            Sed do eiusmod tempor incididunt ut labore et dolore magna aliqua.
          </Card.Description>
        </Card.Header>
        <Card.Footer>
          <Button variant="primary" href="#">
            Tempor incididunt
          </Button>
        </Card.Footer>
      </FeatureCard>
      <FeatureCard
        side="top"
        visual={
          <CodeBlock
            title="lorem.nix"
            lang="nix"
            code={`{
  lorem = "ipsum";
  dolor = "sit";
}`}
          />
        }
      >
        <Card.Header>
          <Card.Title as="h2">Duis aute irure dolor</Card.Title>
          <Card.Description>
            Excepteur sint occaecat cupidatat non proident, sunt in culpa qui officia.
          </Card.Description>
        </Card.Header>
        <Card.Footer>
          <Button href="#">Excepteur sint</Button>
        </Card.Footer>
      </FeatureCard>
    </Grid>
  ),
  play: async ({ canvas }) => {
    const visual = canvas.getByRole("region", { name: "lorem.nix" }).getBoundingClientRect();
    const title = canvas.getByRole("heading", { name: "Duis aute irure dolor" });
    await expect(visual.bottom).toBeLessThan(title.getBoundingClientRect().top);
  },
};

/** On a phone, the copy is above the visual, whichever side it's on. */
export const Phone: Story = {
  ...VisualFirst,
  args: { side: "start", tone: "orange" },
  globals: { viewport: { value: "mobile1" } },
  parameters: { chromatic: { modes: phoneModes } },
  play: async ({ canvas }) => {
    const title = canvas.getByRole("heading").getBoundingClientRect();
    const visual = canvas.getByRole("region", { name: "lorem.nix" }).getBoundingClientRect();
    await expect(title.bottom).toBeLessThan(visual.top);
  },
};
