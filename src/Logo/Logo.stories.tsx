import type { Meta, StoryObj } from "@storybook/react-vite";
import { expect } from "storybook/test";

import Group from "../Group";
import Stack from "../Stack";
import Logo from "./";

const meta = {
  title: "Atoms/Logo",
  component: Logo,
  argTypes: {
    layout: { control: "inline-radio", options: ["horizontal", "vertical"] },
    size: { control: "inline-radio", options: ["sm", "md", "lg", "xl"] },
  },
} satisfies Meta<typeof Logo>;

export default meta;
type Story = StoryObj<typeof meta>;

/** The horizontal logo in color, named for a screen reader. */
export const Default: Story = {
  play: async ({ canvas }) => {
    await expect(canvas.getByRole("img", { name: "Determinate Systems" })).toBeVisible();
  },
};

/** The name under the mark. */
export const Vertical: Story = {
  args: { layout: "vertical" },
};

/** The brand's black and white logos, in the page's text color. */
export const Mono: Story = {
  parameters: { controls: { disable: true } },
  render: () => (
    <Group gap="2xl" align="center">
      <Logo mono label="Determinate Systems, horizontal" />
      <Logo mono layout="vertical" label="Determinate Systems, vertical" />
    </Group>
  ),
};

/** Horizontal at 24, 32, 44 and 56 pixels tall; vertical at 64, 96, 128 and 160. */
export const Sizes: Story = {
  parameters: { controls: { disable: true } },
  render: () => (
    <Stack gap="xl">
      <Group gap="xl" align="center">
        <Logo size="sm" label="Determinate Systems, small" />
        <Logo size="md" label="Determinate Systems, medium" />
        <Logo size="lg" label="Determinate Systems, large" />
        <Logo size="xl" label="Determinate Systems, extra large" />
      </Group>
      <Group gap="xl" align="end">
        <Logo layout="vertical" size="sm" label="Determinate Systems, small vertical" />
        <Logo layout="vertical" size="md" label="Determinate Systems, medium vertical" />
        <Logo layout="vertical" size="lg" label="Determinate Systems, large vertical" />
        <Logo layout="vertical" size="xl" label="Determinate Systems, extra large vertical" />
      </Group>
    </Stack>
  ),
};

/** A size from each breakpoint up: larger on a phone, smaller on a wide screen. */
export const Responsive: Story = {
  args: { size: { base: "xl", lg: "md" } },
};

/** Brightens on hover, for a logo in a link. Hover it to see. */
export const Hover: Story = {
  args: { hover: true, size: "lg" },
  play: async ({ canvas, userEvent }) => {
    const logo = canvas.getByRole("img", { name: "Determinate Systems" });
    await userEvent.hover(logo);
    await expect(getComputedStyle(logo).transitionProperty).toBe("filter");
  },
};

/** A blank label, for a link that names it: a screen reader skips it. */
export const Decorative: Story = {
  args: { label: "" },
  parameters: { chromatic: { disableSnapshot: true } },
  play: async ({ canvas }) => {
    await expect(canvas.queryByRole("img")).toBeNull();
  },
};

/** Each logo's gradients are its own, so a hidden one can't blank the rest. */
export const Several: Story = {
  parameters: { controls: { disable: true } },
  render: () => (
    <Stack gap="lg">
      <Logo label="Determinate Systems, first" />
      <Logo label="Determinate Systems, second" />
    </Stack>
  ),
  play: async ({ canvasElement }) => {
    const ids = [...canvasElement.querySelectorAll("linearGradient")].map(
      (gradient) => gradient.id,
    );
    await expect(ids).toHaveLength(6);
    await expect(new Set(ids).size).toBe(6);
  },
};
