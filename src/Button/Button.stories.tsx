import type { Meta, StoryObj } from "@storybook/react-vite";
import { HiArrowDownTray, HiXMark } from "react-icons/hi2";
import { expect } from "storybook/test";

import Group from "../Group";
import Stack from "../Stack";
import { BRAND_TONES } from "../theme/tones";
import Button from "./";

const tones = [
  "neutral",
  "info",
  "success",
  "highlight",
  "warning",
  "danger",
] as const;
const labels = {
  neutral: "Cancel",
  info: "Adipiscing",
  success: "Approve",
  highlight: "Elit",
  warning: "Dolor sit",
  danger: "Lorem ipsum",
} as const;

const meta = {
  title: "Atoms/Button",
  component: Button,
  args: { children: "Consectetur" },
  argTypes: {
    variant: {
      control: "inline-radio",
      options: ["outline", "primary", "ghost"],
    },
    tone: { control: "inline-radio", options: tones },
    size: { control: "inline-radio", options: ["sm", "md", "lg"] },
    shape: { control: "inline-radio", options: ["pill", "rounded"] },
  },
} satisfies Meta<typeof Button>;

export default meta;
type Story = StoryObj<typeof meta>;

/** The everyday button. */
export const Outline: Story = {};

/** The one filled button on a page. */
export const Primary: Story = {
  args: { variant: "primary" },
};

/** A quiet button among others. */
export const Ghost: Story = {
  args: { variant: "ghost" },
};

/** Every variant at every size, with and without an icon. */
export const Gallery: Story = {
  parameters: { controls: { disable: true } },
  render: () => (
    <Stack>
      {(["sm", "md", "lg"] as const).map((size) => (
        <Group key={size} gap="sm">
          {(["outline", "primary", "ghost"] as const).map((variant) => (
            <Button key={variant} variant={variant} size={size}>
              {variant}
            </Button>
          ))}
          <Button size={size} icon={<HiArrowDownTray />}>
            Download
          </Button>
        </Group>
      ))}
    </Stack>
  ),
};

/** Every tone, in every variant: a button that says what it does. */
export const Tones: Story = {
  parameters: { controls: { disable: true } },
  render: () => (
    <Stack>
      {(["outline", "primary", "ghost"] as const).map((variant) => (
        <Group key={variant} gap="sm">
          {tones.map((tone) => (
            <Button key={tone} variant={variant} tone={tone} size="sm">
              {labels[tone]}
            </Button>
          ))}
        </Group>
      ))}
    </Stack>
  ),
};

/**
 * The brand's colors, for a call to action on brand rather than a status:
 * an orange Sign up, say. Filled, yellow, orange and sky blue take
 * dark text, as white on them is hard to read.
 */
export const BrandColors: Story = {
  parameters: { controls: { disable: true } },
  render: () => (
    <Stack>
      {(["outline", "primary", "ghost"] as const).map((variant) => (
        <Group key={variant} gap="sm">
          {BRAND_TONES.map((tone) => (
            <Button key={tone} variant={variant} tone={tone} size="sm">
              {tone}
            </Button>
          ))}
        </Group>
      ))}
    </Stack>
  ),
};

/**
 * `shape="rounded"`: a rectangle with rounded corners, the radius growing
 * with the size.
 */
export const Rounded: Story = {
  parameters: { controls: { disable: true } },
  render: () => (
    <Stack>
      {(["sm", "md", "lg"] as const).map((size) => (
        <Group key={size} gap="sm">
          {(["outline", "primary", "ghost"] as const).map((variant) => (
            <Button key={variant} variant={variant} size={size} shape="rounded">
              {variant}
            </Button>
          ))}
          <Button size={size} shape="rounded" icon={<HiArrowDownTray />}>
            Download
          </Button>
        </Group>
      ))}
    </Stack>
  ),
};

/** An icon and no label: a square, named by its `aria-label`. */
export const IconOnly: Story = {
  parameters: { controls: { disable: true } },
  render: () => (
    <Stack>
      {(["sm", "md", "lg"] as const).map((size) => (
        <Group key={size} gap="sm">
          {(["outline", "primary", "ghost"] as const).map((variant) => (
            <Button
              key={variant}
              variant={variant}
              size={size}
              icon={<HiXMark />}
              aria-label="Lorem ipsum"
            />
          ))}
        </Group>
      ))}
    </Stack>
  ),
  play: async ({ canvas }) => {
    await expect(
      canvas.getAllByRole("button", { name: "Lorem ipsum" }),
    ).toHaveLength(9);
  },
};

/** With `href`, a link that looks like a button. */
export const AsLink: Story = {
  args: { href: "#", size: "lg", icon: <HiArrowDownTray /> },
};

export const Disabled: Story = {
  args: { disabled: true },
};
