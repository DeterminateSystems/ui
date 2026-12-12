import type { Meta, StoryObj } from "@storybook/react-vite";
import { expect, fn } from "storybook/test";

import { withWidth } from "../stories";
import LabeledRadioInput from "./";

const meta = {
  title: "Components/LabeledRadioInput",
  component: LabeledRadioInput,
  args: {
    name: "orgType",
    label: "This organization belongs to:",
    options: [
      {
        value: "Personal",
        children: (
          <>
            <strong>My personal account.</strong> This organization is for you,
            Ada Lovelace.
          </>
        ),
      },
      {
        value: "Business",
        children: (
          <>
            <strong>A business or institution.</strong> For example, Determinate
            Systems, Inc., or the World Health Organization.
          </>
        ),
      },
    ],
    onChange: fn(),
    onBlur: fn(),
  },
  decorators: [withWidth("32rem")],
} satisfies Meta<typeof LabeledRadioInput>;

export default meta;
type Story = StoryObj<typeof meta>;

/**
 * A question and its choices. A choice calls `onChange`, and leaving the
 * group calls `onBlur`, as an input's events would: with the field's name
 * and the value.
 */
export const Default: Story = {
  play: async ({ args, canvas, userEvent }) => {
    await expect(
      canvas.getByRole("radiogroup", { name: "This organization belongs to:" }),
    ).toBeVisible();

    await userEvent.click(canvas.getByText("A business or institution."));
    await expect(
      canvas.getByRole("radio", { name: /A business or institution/ }),
    ).toBeChecked();
    await expect(args.onChange).toHaveBeenLastCalledWith({
      target: { name: "orgType", value: "Business" },
      type: "change",
    });

    // The arrow keys move the choice, as a radio group's do, and moving
    // between options isn't leaving the group.
    await userEvent.keyboard("{ArrowUp}");
    await expect(
      canvas.getByRole("radio", { name: /My personal account/ }),
    ).toBeChecked();
    await expect(args.onBlur).not.toHaveBeenCalled();

    // Leaving it is: `onBlur` names the field and its value, as
    // React Hook Form needs to mark it touched.
    await userEvent.tab();
    await expect(args.onBlur).toHaveBeenLastCalledWith({
      target: { name: "orgType", value: "Personal" },
      type: "blur",
    });
  },
};

/** One chosen to begin with. */
export const Selected: Story = {
  args: { selected: "Personal" },
};

/** An error, under the choices, with help. */
export const WithError: Story = {
  args: {
    required: true,
    help: "You can't change this later.",
    error: "Choose who the organization belongs to.",
  },
};

/** Disabled: the choice is made, and can't change. */
export const Disabled: Story = {
  args: { selected: "Business", disabled: true },
};
