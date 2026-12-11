import type { Meta, StoryObj } from "@storybook/react-vite";
import { HiArrowDownTray } from "react-icons/hi2";

import Button from "./";

const meta = {
  title: "Components/Button",
  component: Button,
  args: { children: "Get started" },
  argTypes: {
    variant: {
      control: "inline-radio",
      options: ["outline", "primary", "ghost"],
    },
    size: { control: "inline-radio", options: ["sm", "md", "lg"] },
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
    <div style={{ display: "grid", gap: "1rem" }}>
      {(["sm", "md", "lg"] as const).map((size) => (
        <div
          key={size}
          style={{ display: "flex", gap: "0.75rem", alignItems: "center" }}
        >
          {(["outline", "primary", "ghost"] as const).map((variant) => (
            <Button key={variant} variant={variant} size={size}>
              {variant}
            </Button>
          ))}
          <Button size={size} icon={<HiArrowDownTray />}>
            Download
          </Button>
        </div>
      ))}
    </div>
  ),
};

/** With `href`, a link that looks like a button. */
export const AsLink: Story = {
  args: { href: "#", size: "lg", icon: <HiArrowDownTray /> },
};

export const Disabled: Story = {
  args: { disabled: true },
};
