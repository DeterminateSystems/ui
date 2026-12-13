import type { Meta, StoryObj } from "@storybook/react-vite";
import { expect } from "storybook/test";

import Group from "../Group";
import Stack from "../Stack";
import { Text } from "../stories";
import BusyIcon from "./";

const meta = {
  title: "Components/BusyIcon",
  component: BusyIcon,
  argTypes: {
    size: { control: "inline-radio", options: ["text", "sm", "md", "lg"] },
  },
  // Otherwise a snapshot catches a random frame.
  parameters: { chromatic: { pauseAnimationAtEnd: true } },
} satisfies Meta<typeof BusyIcon>;

export default meta;
type Story = StoryObj<typeof meta>;

/** Working. */
export const Default: Story = {
  play: async ({ canvas }) => {
    await expect(canvas.getByRole("status")).toHaveTextContent("Working");
  },
};

/** Done. */
export const Complete: Story = {
  args: { complete: true },
  play: async ({ canvas }) => {
    await expect(canvas.getByRole("status")).toHaveTextContent("Done");
  },
};

export const Sizes: Story = {
  parameters: { controls: { disable: true } },
  render: () => (
    <Group gap="lg" align="center">
      <BusyIcon size="sm" label="Saving" />
      <BusyIcon size="md" label="Saving" />
      <BusyIcon size="lg" label="Saving" />
    </Group>
  ),
};

/** `text` is the size of the text around it, and sits on its line. */
export const InText: Story = {
  parameters: { controls: { disable: true } },
  render: () => (
    <Stack gap="md">
      <Text size="sm">
        Publishing your flake <BusyIcon size="text" label="Publishing" />
      </Text>
      <Text>
        Publishing your flake <BusyIcon size="text" label="Publishing" />
      </Text>
      <Text size="lg">
        Publishing your flake <BusyIcon size="text" label="Publishing" />
      </Text>
    </Stack>
  ),
};

/** In the color of the text around it. */
export const Muted: Story = {
  parameters: { controls: { disable: true } },
  render: () => (
    <Text muted>
      Checking for updates <BusyIcon size="text" label="Checking" />
    </Text>
  ),
};
