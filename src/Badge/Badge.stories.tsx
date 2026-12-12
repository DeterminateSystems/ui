import type { Meta, StoryObj } from "@storybook/react-vite";
import { HiExclamationTriangle, HiSparkles } from "react-icons/hi2";

import { Heading, Text } from "../stories";
import Card from "../Card";
import Group from "../Group";
import Stack from "../Stack";
import { BRAND_TONES } from "../theme/tones";
import Badge from "./";

const tones = [
  "neutral",
  "info",
  "success",
  "highlight",
  "warning",
  "danger",
] as const;
const labels = {
  neutral: "v3.8.2",
  info: "Linux only",
  success: "Stable",
  highlight: "New",
  warning: "Deprecated",
  danger: "Removed",
} as const;

const meta = {
  title: "Components/Badge",
  component: Badge,
  args: { children: "New", tone: "highlight" },
  argTypes: {
    tone: { control: "inline-radio", options: tones },
    variant: { control: "inline-radio", options: ["subtle", "outline"] },
    size: { control: "inline-radio", options: ["sm", "md"] },
  },
} satisfies Meta<typeof Badge>;

export default meta;
type Story = StoryObj<typeof meta>;

/** Try any tone, variant and size from the controls. */
export const Default: Story = {};

/** Every tone, in both variants and both sizes. */
export const Gallery: Story = {
  parameters: { controls: { disable: true } },
  render: () => (
    <Stack>
      {(["subtle", "outline"] as const).map((variant) =>
        (["sm", "md"] as const).map((size) => (
          <Group key={`${variant}-${size}`} gap="xs">
            {tones.map((tone) => (
              <Badge key={tone} tone={tone} variant={variant} size={size}>
                {labels[tone]}
              </Badge>
            ))}
          </Group>
        )),
      )}
    </Stack>
  ),
};

/**
 * The brand's colours, to be on brand rather than say a status: a product's
 * name, say, or a "Pro" plan.
 */
export const BrandColors: Story = {
  parameters: { controls: { disable: true } },
  render: () => (
    <Stack>
      {(["subtle", "outline"] as const).map((variant) => (
        <Group key={variant} gap="xs">
          {BRAND_TONES.map((tone) => (
            <Badge key={tone} tone={tone} variant={variant}>
              {tone}
            </Badge>
          ))}
        </Group>
      ))}
    </Stack>
  ),
};

/** With an icon before the label. */
export const WithIcon: Story = {
  parameters: { controls: { disable: true } },
  render: () => (
    <Group gap="xs">
      <Badge tone="highlight" icon={<HiSparkles />}>
        New
      </Badge>
      <Badge tone="warning" icon={<HiExclamationTriangle />}>
        Deprecated
      </Badge>
      <Badge tone="highlight" size="md" icon={<HiSparkles />}>
        New
      </Badge>
      <Badge tone="warning" size="md" icon={<HiExclamationTriangle />}>
        Deprecated
      </Badge>
    </Group>
  ),
};

/** Where badges go: beside a heading, in running text, on a card. */
export const InContext: Story = {
  parameters: { controls: { disable: true } },
  render: () => (
    <Stack gap="lg">
      <Group as="header" gap="xs">
        <Heading size="lg">FlakeHub Cache</Heading>
        <Badge size="md">Beta</Badge>
      </Group>
      <Text>
        Run <code>fh apply</code> to switch a machine to a new closure{" "}
        <Badge tone="info">Linux only</Badge>
      </Text>
      <Card>
        <Card.Header>
          <Card.Title>
            Determinate Nix{" "}
            <Badge tone="highlight" icon={<HiSparkles />}>
              New
            </Badge>
          </Card.Title>
          <Card.Description>
            Nix, with lazy trees and parallel evaluation.
          </Card.Description>
        </Card.Header>
      </Card>
    </Stack>
  ),
};
