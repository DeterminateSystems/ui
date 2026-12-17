import type { Meta, StoryObj } from "@storybook/react-vite";
import { expect, fn, waitFor } from "storybook/test";

import { desktopModes } from "../../.storybook/modes";
import SearchButton from "./";

const meta = {
  title: "Molecules/SearchButton",
  component: SearchButton,
  args: { onClick: fn() },
} satisfies Meta<typeof SearchButton>;

export default meta;
type Story = StoryObj<typeof meta>;

/** A click opens the search. */
export const Default: Story = {
  play: async ({ args, canvas, userEvent }) => {
    await userEvent.click(canvas.getByRole("button", { name: "Search" }));
    await expect(args.onClick).toHaveBeenCalledOnce();
  },
};

/** So does Enter, from the keyboard. */
export const Keyboard: Story = {
  tags: ["!dev", "!autodocs"],
  parameters: { chromatic: { disableSnapshot: true } },
  play: async ({ args, canvas, userEvent }) => {
    await userEvent.tab();
    await expect(canvas.getByRole("button", { name: "Search" })).toHaveFocus();
    await userEvent.keyboard("{Enter}");
    await expect(args.onClick).toHaveBeenCalledOnce();
  },
};

/** With `shortcut`, from `lg` up: a pill with the keys that open search, ⌘ K on a Mac. */
export const Shortcut: Story = {
  args: { shortcut: true },
  globals: { viewport: { value: "desktop" } },
  parameters: { chromatic: { modes: desktopModes } },
  play: async ({ args, canvas, userEvent }) => {
    const visible = canvas
      .getAllByRole("button", { name: /^Search/ })
      .filter((button) => button.checkVisibility());
    await expect(visible).toHaveLength(1);
    const [button] = visible;
    await expect(button).toHaveAttribute("aria-keyshortcuts", "Meta+K Control+K");
    await waitFor(async () => expect(button).toHaveTextContent(/K$/));

    await userEvent.click(button);
    await expect(args.onClick).toHaveBeenCalledOnce();
  },
};
