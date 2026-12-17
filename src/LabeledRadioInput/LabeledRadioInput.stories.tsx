import type { Meta, StoryObj } from "@storybook/react-vite";
import { expect, fn } from "storybook/test";

import { withWidth } from "../stories";
import LabeledRadioInput from "./";

const meta = {
  title: "Molecules/LabeledRadioInput",
  component: LabeledRadioInput,
  args: {
    name: "orgType",
    label: "Lorem ipsum dolor:",
    options: [
      {
        value: "Lorem",
        children: (
          <>
            <strong>Sed do eiusmod.</strong> Ut enim ad minim veniam,
            Consectetur.
          </>
        ),
      },
      {
        value: "Ipsum",
        children: (
          <>
            <strong>Dolor sit amet.</strong> Quis nostrud, exercitation Tempor
            incididunt ut labore.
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
      canvas.getByRole("radiogroup", { name: "Lorem ipsum dolor:" }),
    ).toBeVisible();

    await userEvent.click(canvas.getByText("Dolor sit amet."));
    await expect(
      canvas.getByRole("radio", { name: /Dolor sit amet/ }),
    ).toBeChecked();
    await expect(args.onChange).toHaveBeenLastCalledWith({
      target: { name: "orgType", value: "Ipsum" },
      type: "change",
    });

    // Moving between options isn't a blur.
    await userEvent.keyboard("{ArrowUp}");
    await expect(
      canvas.getByRole("radio", { name: /Sed do eiusmod/ }),
    ).toBeChecked();
    await expect(args.onBlur).not.toHaveBeenCalled();

    // Leaving the group is.
    await userEvent.tab();
    await expect(args.onBlur).toHaveBeenLastCalledWith({
      target: { name: "orgType", value: "Lorem" },
      type: "blur",
    });
  },
};

export const Selected: Story = {
  args: { selected: "Lorem" },
  parameters: { chromatic: { disableSnapshot: true } },
};

/** Set by the form, as `value={watch("orgType")}` does. */
export const Controlled: Story = {
  args: { value: "Ipsum" },
  play: async ({ args, canvas, userEvent }) => {
    const business = canvas.getByRole("radio", {
      name: /Dolor sit amet/,
    });
    await expect(business).toBeChecked();

    // Leaving without a choice reports the form's value, not an empty one.
    await userEvent.tab();
    await userEvent.tab();
    await expect(args.onBlur).toHaveBeenLastCalledWith({
      target: { name: "orgType", value: "Ipsum" },
      type: "blur",
    });

    // A choice goes to `onChange`; the form decides what shows.
    await userEvent.click(canvas.getByText("Sed do eiusmod."));
    await expect(args.onChange).toHaveBeenLastCalledWith({
      target: { name: "orgType", value: "Lorem" },
      type: "change",
    });
    await expect(business).toBeChecked();
  },
};

export const WithError: Story = {
  args: {
    required: true,
    help: "Ut enim ad minim veniam.",
    error: "Adipiscing elit, sed do eiusmod.",
  },
};

export const Disabled: Story = {
  args: { selected: "Ipsum", disabled: true },
};
