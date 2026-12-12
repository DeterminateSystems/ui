import type { Meta, StoryObj } from "@storybook/react-vite";
import { expect, spyOn, waitFor } from "storybook/test";

import CopyButton from "./";

const meta = {
  title: "Components/CopyButton",
  component: CopyButton,
  args: { data: "flakehub:org/123e4567-e89b-12d3-a456-426614174000" },
} satisfies Meta<typeof CopyButton>;

export default meta;
type Story = StoryObj<typeof meta>;

/**
 * The icon alone, to sit beside the value it copies: in a table's row, say.
 * (For a value in running text, `CodeInline` copies itself.)
 */
export const Default: Story = {
  args: { what: "the FlakeHub resource name" },
};

/**
 * Clicked: it copies the value, shows a check for a moment, and tells a
 * screen reader the value is on the clipboard.
 */
export const Copied: Story = {
  args: { what: "the FlakeHub resource name" },
  // The test's browser grants no clipboard: stand in for it.
  beforeEach: () => {
    const writeText = spyOn(
      navigator.clipboard,
      "writeText",
    ).mockResolvedValue();
    return () => writeText.mockRestore();
  },
  play: async ({ args, canvas, userEvent }) => {
    await userEvent.click(
      canvas.getByRole("button", { name: "Copy the FlakeHub resource name" }),
    );
    await expect(navigator.clipboard.writeText).toHaveBeenCalledWith(args.data);
    await waitFor(() =>
      expect(canvas.getByRole("status")).toHaveTextContent(
        "Copied to the clipboard.",
      ),
    );
    // Copied, it keeps its name, so each button on a page keeps its own.
    await expect(
      canvas.getByRole("button", { name: "Copy the FlakeHub resource name" }),
    ).toBeVisible();
  },
};

/** "Copy" beside the icon, as in a code block's strip. */
export const WithText: Story = {
  args: { showText: true, what: "the command" },
};
