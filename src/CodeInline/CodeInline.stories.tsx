import type { Meta, StoryObj } from "@storybook/react-vite";
import { expect, within } from "storybook/test";

import { phoneModes } from "../../.storybook/modes";
import { Text, Width } from "../stories";
import CodeInline from "./";

const meta = {
  title: "Components/CodeInline",
  component: CodeInline,
  args: { code: "FlakeHub" },
  decorators: [
    (Story) => (
      <Width max="36rem">
        <Text>
          Set the application name to <Story /> and save it.
        </Text>
      </Width>
    ),
  ],
} satisfies Meta<typeof CodeInline>;

export default meta;
type Story = StoryObj<typeof meta>;

/** In a sentence, as the docs use it. */
export const Default: Story = {};

/** A long value wraps inside the chip instead of running off the page. */
export const LongValue: Story = {
  args: { code: "https://api.flakehub.com/login/okta/callback" },
  globals: { viewport: { value: "mobile1" } },
  parameters: { chromatic: { modes: phoneModes } },
};

/** A screen reader hears the value, then what the button does. */
export const AccessibleName: Story = {
  parameters: { chromatic: { disableSnapshot: true } },
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);
    await expect(
      await canvas.findByRole("button", { name: "FlakeHub, copy" }),
    ).toBeInTheDocument();
  },
};
