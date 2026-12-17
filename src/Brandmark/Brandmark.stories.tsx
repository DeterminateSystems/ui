import type { Meta, StoryObj } from "@storybook/react-vite";
import { expect } from "storybook/test";

import Group from "../Group";
import { Text } from "../stories";
import Brandmark from "./";

const meta = {
  title: "Atoms/Brandmark",
  component: Brandmark,
  args: { label: "Determinate Systems" },
  argTypes: {
    size: { control: "inline-radio", options: ["sm", "md", "lg", "xl"] },
  },
} satisfies Meta<typeof Brandmark>;

export default meta;
type Story = StoryObj<typeof meta>;

/** On its own, named for a screen reader. */
export const Default: Story = {
  play: async ({ canvas }) => {
    await expect(
      canvas.getByRole("img", { name: "Determinate Systems" }),
    ).toBeVisible();
  },
};

/** 20, 24, 32 and 48 pixels tall. */
export const Sizes: Story = {
  parameters: { controls: { disable: true } },
  render: () => (
    <Group gap="lg" align="center">
      <Brandmark size="sm" label="Determinate Systems, small" />
      <Brandmark size="md" label="Determinate Systems, medium" />
      <Brandmark size="lg" label="Determinate Systems, large" />
      <Brandmark size="xl" label="Determinate Systems, extra large" />
    </Group>
  ),
};

/** The brand's one-color mark, in the page's text color. */
export const Mono: Story = {
  parameters: { controls: { disable: true } },
  render: () => (
    <Group gap="lg" align="center">
      <Brandmark size="xl" mono label="Determinate Systems, in one color" />
      <Brandmark size="xl" label="Determinate Systems, in color" />
    </Group>
  ),
};

/** Brightens on hover, for a mark in a link. Hover it to see. */
export const Hover: Story = {
  args: { hover: true, size: "xl" },
  play: async ({ canvas, userEvent }) => {
    const mark = canvas.getByRole("img", { name: "Determinate Systems" });
    await userEvent.hover(mark);
    await expect(getComputedStyle(mark).transitionProperty).toBe("filter");
  },
};

/** Beside the name, the mark is decoration: a screen reader skips it. */
export const Decorative: Story = {
  args: { label: undefined },
  render: (args) => (
    <Group gap="sm" align="center">
      <Brandmark {...args} />
      <Text>Secure Packages</Text>
    </Group>
  ),
  play: async ({ canvas }) => {
    await expect(canvas.queryByRole("img")).toBeNull();
  },
};

/** A blank label is no name, so the mark is decoration too. */
export const BlankLabel: Story = {
  args: { label: " " },
  parameters: { chromatic: { disableSnapshot: true } },
  play: async ({ canvasElement }) => {
    const mark = canvasElement.querySelector("svg");
    await expect(mark).toHaveAttribute("aria-hidden", "true");
    await expect(mark).not.toHaveAttribute("role");
  },
};

/** Each mark's gradients are its own, so a hidden one can't blank the rest. */
export const Several: Story = {
  parameters: { controls: { disable: true } },
  render: () => (
    <Group gap="lg" align="center">
      <Brandmark label="Determinate Systems, first" />
      <Brandmark label="Determinate Systems, second" />
    </Group>
  ),
  play: async ({ canvasElement }) => {
    const ids = [...canvasElement.querySelectorAll("linearGradient")].map(
      (gradient) => gradient.id,
    );
    await expect(ids).toHaveLength(6);
    await expect(new Set(ids).size).toBe(6);
  },
};
