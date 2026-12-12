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

    // Moving between options isn't a blur.
    await userEvent.keyboard("{ArrowUp}");
    await expect(
      canvas.getByRole("radio", { name: /My personal account/ }),
    ).toBeChecked();
    await expect(args.onBlur).not.toHaveBeenCalled();

    // Leaving the group is.
    await userEvent.tab();
    await expect(args.onBlur).toHaveBeenLastCalledWith({
      target: { name: "orgType", value: "Personal" },
      type: "blur",
    });
  },
};

export const Selected: Story = {
  args: { selected: "Personal" },
};

/** Set by the form, as `value={watch("orgType")}` does. */
export const Controlled: Story = {
  args: { value: "Business" },
  play: async ({ args, canvas, userEvent }) => {
    const business = canvas.getByRole("radio", {
      name: /A business or institution/,
    });
    await expect(business).toBeChecked();

    // Leaving without a choice reports the form's value, not an empty one.
    await userEvent.tab();
    await userEvent.tab();
    await expect(args.onBlur).toHaveBeenLastCalledWith({
      target: { name: "orgType", value: "Business" },
      type: "blur",
    });

    // A choice goes to `onChange`; the form decides what shows.
    await userEvent.click(canvas.getByText("My personal account."));
    await expect(args.onChange).toHaveBeenLastCalledWith({
      target: { name: "orgType", value: "Personal" },
      type: "change",
    });
    await expect(business).toBeChecked();
  },
};

export const WithError: Story = {
  args: {
    required: true,
    help: "You can't change this later.",
    error: "Choose who the organization belongs to.",
  },
};

export const Disabled: Story = {
  args: { selected: "Business", disabled: true },
};
