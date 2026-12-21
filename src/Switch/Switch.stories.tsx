import type { Meta, StoryObj } from "@storybook/react-vite";
import { HiMiniCheck, HiMiniLockClosed, HiMiniMoon, HiMiniSun, HiMiniXMark } from "react-icons/hi2";
import { expect, fn } from "storybook/test";

import Stack from "../Stack";
import { withWidth } from "../stories";
import Switch from "./";

const meta = {
  title: "Molecules/Switch",
  component: Switch,
  args: { label: "Lorem ipsum", onCheckedChange: fn() },
  argTypes: {
    size: { control: "inline-radio", options: ["sm", "md", "lg"] },
    labelPosition: { control: "inline-radio", options: ["end", "start"] },
  },
  decorators: [withWidth("24rem")],
} satisfies Meta<typeof Switch>;

export default meta;
type Story = StoryObj<typeof meta>;

/** A click on the switch or its label turns it on, and Space turns it off. */
export const Default: Story = {
  play: async ({ args, canvas, userEvent }) => {
    const control = canvas.getByRole("switch", { name: "Lorem ipsum" });
    await expect(control).not.toBeChecked();

    await userEvent.click(canvas.getByText("Lorem ipsum"));
    await expect(control).toBeChecked();
    await expect(args.onCheckedChange).toHaveBeenLastCalledWith(true);

    await expect(control).toHaveFocus();
    await userEvent.keyboard(" ");
    await expect(control).not.toBeChecked();
    await expect(args.onCheckedChange).toHaveBeenLastCalledWith(false);
  },
};

export const Checked: Story = {
  args: { defaultChecked: true },
};

/** Help under the label, read out with the switch. */
export const WithHelp: Story = {
  args: { help: "Sed do eiusmod tempor incididunt ut labore et dolore magna aliqua." },
  play: async ({ canvas }) => {
    await expect(canvas.getByRole("switch", { name: "Lorem ipsum" })).toHaveAccessibleDescription(
      "Sed do eiusmod tempor incididunt ut labore et dolore magna aliqua.",
    );
  },
};

/** `sm`, the default `md`, and `lg`. */
export const Sizes: Story = {
  render: (args) => (
    <Stack gap="md">
      <Switch onCheckedChange={args.onCheckedChange} size="sm" label="Lorem ipsum" defaultChecked />
      <Switch
        onCheckedChange={args.onCheckedChange}
        size="md"
        label="Dolor sit amet"
        defaultChecked
      />
      <Switch onCheckedChange={args.onCheckedChange} size="lg" label="Consectetur" defaultChecked />
    </Stack>
  ),
};

/** An icon in the thumb: one for each state, or one for both. */
export const WithIcon: Story = {
  render: (args) => (
    <Stack gap="md">
      <Switch
        onCheckedChange={args.onCheckedChange}
        icon={{ on: HiMiniCheck, off: HiMiniXMark }}
        label="Lorem ipsum"
        defaultChecked
      />
      <Switch
        onCheckedChange={args.onCheckedChange}
        size="lg"
        icon={{ on: HiMiniMoon, off: HiMiniSun }}
        label="Dolor sit amet"
      />
      <Switch
        onCheckedChange={args.onCheckedChange}
        size="lg"
        icon={HiMiniLockClosed}
        label="Consectetur"
        defaultChecked
      />
    </Stack>
  ),
  play: async ({ canvas, userEvent }) => {
    const control = canvas.getByRole("switch", { name: "Dolor sit amet" });
    await userEvent.click(control);
    await expect(control).toBeChecked();
    // The icons are decoration: the name stays the label's.
    await expect(control).toHaveAccessibleName("Dolor sit amet");
  },
};

/** Settings rows: the label first, the switch at the far end. */
export const LabelStart: Story = {
  render: (args) => (
    <Stack gap="lg">
      <Switch
        onCheckedChange={args.onCheckedChange}
        labelPosition="start"
        label="Lorem ipsum"
        help="Sed do eiusmod tempor incididunt."
      />
      <Switch
        onCheckedChange={args.onCheckedChange}
        labelPosition="start"
        label="Dolor sit amet"
        help="Ut enim ad minim veniam."
        defaultChecked
      />
      <Switch onCheckedChange={args.onCheckedChange} labelPosition="start" label="Consectetur" />
    </Stack>
  ),
};

/** Off and on, neither of which can change. */
export const Disabled: Story = {
  render: (args) => (
    <Stack gap="md">
      <Switch onCheckedChange={args.onCheckedChange} label="Lorem ipsum" disabled />
      <Switch
        onCheckedChange={args.onCheckedChange}
        label="Dolor sit amet"
        disabled
        defaultChecked
      />
    </Stack>
  ),
  play: async ({ args, canvas, userEvent }) => {
    await userEvent.click(canvas.getByText("Lorem ipsum"));
    await expect(canvas.getByRole("switch", { name: "Lorem ipsum" })).not.toBeChecked();
    await expect(args.onCheckedChange).not.toHaveBeenCalled();
  },
};

/** No label beside it, named with `aria-label`. */
export const WithoutLabel: Story = {
  args: { label: undefined, "aria-label": "Lorem ipsum" },
  play: async ({ canvas }) => {
    await expect(canvas.getByRole("switch", { name: "Lorem ipsum" })).toBeVisible();
  },
};
