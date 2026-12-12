import type { Meta, StoryObj } from "@storybook/react-vite";
import { HiExclamationTriangle, HiSparkles } from "react-icons/hi2";

import Card from "../Card";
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
    <div style={{ display: "grid", gap: "1rem" }}>
      {(["subtle", "outline"] as const).map((variant) =>
        (["sm", "md"] as const).map((size) => (
          <div
            key={`${variant}-${size}`}
            style={{ display: "flex", flexWrap: "wrap", gap: "0.5rem" }}
          >
            {tones.map((tone) => (
              <Badge key={tone} tone={tone} variant={variant} size={size}>
                {labels[tone]}
              </Badge>
            ))}
          </div>
        )),
      )}
    </div>
  ),
};

/** With an icon before the label. */
export const WithIcon: Story = {
  parameters: { controls: { disable: true } },
  render: () => (
    <div style={{ display: "flex", flexWrap: "wrap", gap: "0.5rem" }}>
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
    </div>
  ),
};

/** Where badges go: beside a heading, in running text, on a card. */
export const InContext: Story = {
  parameters: { controls: { disable: true } },
  render: () => (
    <div style={{ display: "grid", gap: "1.5rem", maxWidth: "28rem" }}>
      <h2
        style={{
          display: "flex",
          alignItems: "center",
          gap: "0.5rem",
          margin: 0,
          fontSize: "1.5rem",
        }}
      >
        FlakeHub Cache <Badge size="md">Beta</Badge>
      </h2>
      <p style={{ margin: 0 }}>
        Run <code>fh apply</code> to switch a machine to a new closure{" "}
        <Badge tone="info">Linux only</Badge>
      </p>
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
    </div>
  ),
};
