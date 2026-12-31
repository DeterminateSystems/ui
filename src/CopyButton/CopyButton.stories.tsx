import type { Meta, StoryObj } from "@storybook/react-vite";
import { expect, screen, spyOn, waitFor } from "storybook/test";

import CopyButton from "./";

const meta = {
  title: "Molecules/CopyButton",
  component: CopyButton,
  args: { data: "lorem:ipsum/123e4567-e89b-12d3-a456-426614174000" },
} satisfies Meta<typeof CopyButton>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {
  args: { what: "the lorem ipsum" },
};

export const Copied: Story = {
  args: { showText: true, what: "the lorem ipsum" },
  tags: ["!dev", "!autodocs"],
  parameters: { chromatic: { disableSnapshot: true } },
  // The test browser has no clipboard access.
  beforeEach: () => {
    const writeText = spyOn(navigator.clipboard, "writeText").mockResolvedValue();
    return () => writeText.mockRestore();
  },
  play: async ({ args, canvas, userEvent }) => {
    await userEvent.click(canvas.getByRole("button", { name: "Copy the lorem ipsum" }));
    // oxlint-disable-next-line typescript/unbound-method -- a spy, asserted on, never called
    await expect(navigator.clipboard.writeText).toHaveBeenCalledWith(args.data);
    await waitFor(async () =>
      expect(canvas.getByRole("status")).toHaveTextContent("Copied to the clipboard."),
    );
    await expect(canvas.getByRole("button", { name: "Copy the lorem ipsum" })).toBeVisible();
    await expect(canvas.getByText("Copy")).toBeVisible();
  },
};

export const WithText: Story = {
  args: { showText: true, what: "the dolor sit" },
};

/**
 * The browser refuses the clipboard here: click Copy, and it says so over
 * the button, so nothing moves. Clicking it again tries again.
 */
export const CouldntCopy: Story = {
  name: "Couldn't copy",
  args: { showText: true, what: "the dolor sit" },
  tags: ["!autodocs"],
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
};

/** "Couldn't copy" clicked, for the tests and Chromatic. */
export const CouldntCopyClicked: Story = {
  args: { showText: true, what: "the dolor sit" },
  tags: ["!dev", "!autodocs"],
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
    await userEvent.click(canvas.getByRole("button", { name: "Copy the dolor sit" }));
    await waitFor(async () =>
      expect(canvas.getByRole("status")).toHaveTextContent("Couldn't copy to the clipboard."),
    );
    await expect(await screen.findByText("Couldn't copy")).toBeVisible();

    await userEvent.click(canvas.getByRole("button", { name: "Copy the dolor sit" }));
    // oxlint-disable-next-line typescript/unbound-method -- a spy, asserted on, never called
    await expect(navigator.clipboard.writeText).toHaveBeenCalledTimes(2);
    await expect(await screen.findByText("Couldn't copy")).toBeVisible();
  },
};
