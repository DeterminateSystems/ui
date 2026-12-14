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

export const Default: Story = {
  args: { what: "the FlakeHub resource name" },
};

export const Copied: Story = {
  args: { what: "the FlakeHub resource name" },
  // The test browser has no clipboard access.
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
    await expect(
      canvas.getByRole("button", { name: "Copy the FlakeHub resource name" }),
    ).toBeVisible();
  },
};

export const Failed: Story = {
  args: { what: "the FlakeHub resource name", showText: true },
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
      canvas.getByRole("button", { name: "Copy the FlakeHub resource name" }),
    );
    await waitFor(() =>
      expect(canvas.getByRole("status")).toHaveTextContent(
        "Couldn't copy to the clipboard.",
      ),
    );
    await expect(canvas.getByText("Couldn't copy")).toBeVisible();
  },
};

export const WithText: Story = {
  args: { showText: true, what: "the command" },
};
