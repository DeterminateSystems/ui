import type { Meta, StoryObj } from "@storybook/react-vite";
import { expect, fn, userEvent, within } from "storybook/test";

import Group from "../Group";
import CloseButton from "./";

const meta = {
  title: "Atoms/CloseButton",
  component: CloseButton,
  args: { "aria-label": "Dismiss lorem ipsum", onClick: fn() },
  argTypes: { size: { control: "inline-radio", options: ["xs", "sm"] } },
} satisfies Meta<typeof CloseButton>;

export default meta;
type Story = StoryObj<typeof meta>;

/** An ×, its hover's tint hugging it, named for what it closes. */
export const Default: Story = {
  play: async ({ args, canvasElement }) => {
    await userEvent.click(
      within(canvasElement).getByRole("button", { name: "Dismiss lorem ipsum" }),
    );
    await expect(args.onClick).toHaveBeenCalledOnce();
  },
};

/** `xs`, the default, its hover hugging the ×; and `sm`, beside larger things. */
export const Sizes: Story = {
  parameters: { controls: { disable: true } },
  render: (args) => (
    <Group gap="md">
      <CloseButton {...args} size="xs" />
      <CloseButton {...args} size="sm" />
    </Group>
  ),
};
