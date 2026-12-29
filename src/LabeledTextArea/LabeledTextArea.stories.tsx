import type { Meta, StoryObj } from "@storybook/react-vite";
import { expect } from "storybook/test";

import { Text, withWidth } from "../stories";
import LabeledTextArea from "./";

const meta = {
  title: "Molecules/LabeledTextArea",
  component: LabeledTextArea,
  args: { name: "message", label: "Lorem ipsum?" },
  decorators: [withWidth("24rem")],
} satisfies Meta<typeof LabeledTextArea>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {
  play: async ({ canvas, userEvent }) => {
    const area = canvas.getByRole("textbox", { name: "Lorem ipsum?" });
    await userEvent.type(area, "Lorem ipsum dolor.{enter}Sit amet.");
    await expect(area).toHaveValue("Lorem ipsum dolor.\nSit amet.");
  },
};

export const WithPlaceholder: Story = {
  args: {
    placeholder: "Consectetur, adipiscing, elit.",
  },
};

export const WithHelp: Story = {
  args: { help: "Sed do eiusmod tempor." },
  play: async ({ canvas }) => {
    await expect(canvas.getByRole("textbox", { name: "Lorem ipsum?" })).toHaveAccessibleDescription(
      "Sed do eiusmod tempor.",
    );
  },
};

export const WithError: Story = {
  args: { error: "Incididunt ut labore et dolore." },
  play: async ({ canvas }) => {
    await expect(canvas.getByRole("textbox", { name: "Lorem ipsum?" })).toHaveAttribute(
      "aria-invalid",
      "true",
    );
  },
};

/** An `id` and a description of its own go with its label, help and error. */
export const OwnIdAndDescription: Story = {
  tags: ["!dev"],
  parameters: { chromatic: { disableSnapshot: true } },
  args: {
    id: "lorem",
    "aria-describedby": "ipsum",
    help: "Sed do eiusmod tempor.",
    error: "Incididunt ut labore.",
  },
  render: (args) => (
    <>
      <LabeledTextArea {...args} />
      <div id="ipsum">
        <Text>Dolor sit amet.</Text>
      </div>
    </>
  ),
  play: async ({ canvas, userEvent }) => {
    const area = canvas.getByRole("textbox", { name: "Lorem ipsum?" });
    await expect(area).toHaveAttribute("id", "lorem");
    await userEvent.click(canvas.getByText("Lorem ipsum?"));
    await expect(area).toHaveFocus();
    await expect(area).toHaveAccessibleDescription(/Dolor sit amet\./);
    await expect(area).toHaveAccessibleDescription(/Sed do eiusmod tempor\./);
    await expect(area).toHaveAccessibleDescription(/Incididunt ut labore\./);
  },
};

export const Disabled: Story = {
  args: { disabled: true, defaultValue: "Lorem ipsum dolor." },
};
