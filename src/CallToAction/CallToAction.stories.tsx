import type { Meta, StoryObj } from "@storybook/react-vite";
import { HiArrowDownTray } from "react-icons/hi2";

import { phoneModes } from "../../.storybook/modes";
import Button from "../Button";
import Card from "../Card";
import { withWidth } from "../stories";
import CallToAction from "./";

const meta = {
  title: "Organisms/CallToAction",
  component: CallToAction,
  args: {
    children: (
      <>
        <Card.Header>
          <Card.Title as="h2">Lorem ipsum dolor sit amet</Card.Title>
          <Card.Description>Sed do eiusmod tempor incididunt ut labore.</Card.Description>
        </Card.Header>
        <Card.Footer>
          <Button variant="primary" tone="magenta" icon={<HiArrowDownTray />} href="#">
            Tempor incididunt
          </Button>
        </Card.Footer>
      </>
    ),
  },
  argTypes: { children: { control: false } },
  decorators: [withWidth("76rem")],
} satisfies Meta<typeof CallToAction>;

export default meta;
type Story = StoryObj<typeof meta>;

/** A line, a sentence, and one button, on the page's own background. */
export const Default: Story = {};

/** On a phone, the hexagons are under the copy. */
export const Phone: Story = {
  globals: { viewport: { value: "mobile1" } },
  parameters: { chromatic: { modes: phoneModes } },
};
