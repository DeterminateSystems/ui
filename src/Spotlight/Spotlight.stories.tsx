import type { Meta, StoryObj } from "@storybook/react-vite";
import { expect } from "storybook/test";

import { phoneModes } from "../../.storybook/modes";
import Badge from "../Badge";
import Button from "../Button";
import CodeBlock from "../CodeBlock";
import Group from "../Group";
import Stack from "../Stack";
import { withWidth } from "../stories";
import Spotlight from "./";

const meta = {
  title: "Organisms/Spotlight",
  component: Spotlight,
  args: { children: null, visual: null },
  argTypes: {
    backdrop: { control: "inline-radio", options: ["tonal", "brand", "pale"] },
    tone: { control: "inline-radio", options: ["blue", "violet", "orange"] },
    side: { control: "inline-radio", options: ["start", "end"] },
    children: { control: false },
    visual: { control: false },
  },
  decorators: [withWidth("72rem")],
  render: (args) => (
    <Spotlight
      {...args}
      visual={
        <Spotlight.Panel>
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
        </Spotlight.Panel>
      }
    >
      <Spotlight.Title>Lorem ipsum dolor sit amet, consectetur elit</Spotlight.Title>
      <Spotlight.Text>
        Sed do eiusmod tempor incididunt ut labore et dolore magna aliqua, ut enim ad minim veniam.
      </Spotlight.Text>
      <Spotlight.Actions>
        <Button variant="primary" href="#">
          Tempor incididunt
        </Button>
      </Spotlight.Actions>
    </Spotlight>
  ),
} satisfies Meta<typeof Spotlight>;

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
    <Spotlight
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
      <Spotlight.Title>Duis aute irure dolor in reprehenderit</Spotlight.Title>
      <Spotlight.Text>
        Excepteur sint occaecat cupidatat non proident, sunt in culpa qui officia deserunt mollit
        anim id est laborum.
      </Spotlight.Text>
      <Spotlight.Actions>
        <Button href="#">Excepteur sint</Button>
      </Spotlight.Actions>
    </Spotlight>
  ),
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
