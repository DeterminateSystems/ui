import type { Meta, StoryObj } from "@storybook/react-vite";
import { expect, screen, spyOn, waitFor, within } from "storybook/test";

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

export const Default: Story = {};

/** A long value wraps. */
export const LongValue: Story = {
  args: { code: "https://api.flakehub.com/login/okta/callback" },
  globals: { viewport: { value: "mobile1" } },
  parameters: { chromatic: { modes: phoneModes } },
};

export const AccessibleName: Story = {
  parameters: { chromatic: { disableSnapshot: true } },
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);
    await expect(
      await canvas.findByRole("button", { name: "FlakeHub, copy" }),
    ).toBeInTheDocument();
  },
};

/** Says so over the code until dismissed. */
export const Failed: Story = {
  tags: ["!dev", "!autodocs"],
  parameters: { chromatic: { disableSnapshot: true } },
  beforeEach: () => {
    const writeText = spyOn(navigator.clipboard, "writeText").mockRejectedValue(
      new DOMException("Denied", "NotAllowedError"),
    );
    const error = spyOn(console, "error").mockImplementation(() => {});
    return () => {
      writeText.mockRestore();
      error.mockRestore();
    };
  },
  play: async ({ canvas, userEvent }) => {
    await userEvent.click(
      canvas.getByRole("button", { name: "FlakeHub, copy" }),
    );
    await waitFor(() =>
      expect(canvas.getByRole("status")).toHaveTextContent(
        "Couldn't copy FlakeHub",
      ),
    );
    await expect(
      canvas.getByRole("button", { name: "FlakeHub, couldn't copy" }),
    ).toBeVisible();
    await expect(await screen.findByText("Couldn't copy")).toBeVisible();

    await userEvent.keyboard("{Escape}");
    await waitFor(() =>
      expect(screen.queryByText("Couldn't copy")).not.toBeInTheDocument(),
    );
    await expect(
      canvas.getByRole("button", { name: "FlakeHub, copy" }),
    ).toBeVisible();
  },
};
