import type { Meta, StoryObj } from "@storybook/react-vite";
import { expect, userEvent, within } from "storybook/test";

import ColorSchemeToggle from "./";

const meta = {
  title: "Components/ColorSchemeToggle",
  component: ColorSchemeToggle,
} satisfies Meta<typeof ColorSchemeToggle>;

export default meta;
type Story = StoryObj<typeof meta>;

/**
 * Each press, the next: the system's, then dark, then light. It sets `data-theme`
 * on `<html>` and saves the choice under `theme`, where the head script
 * reads it on the next page.
 */
export const Default: Story = {
  // Start with no saved choice, and leave the page as it found it.
  beforeEach: () => {
    const root = document.documentElement;
    const stored = localStorage.getItem("theme");
    const attribute = root.getAttribute("data-theme");
    const inline = root.style.colorScheme;
    localStorage.removeItem("theme");
    return () => {
      if (stored === null) localStorage.removeItem("theme");
      else localStorage.setItem("theme", stored);
      if (attribute === null) root.removeAttribute("data-theme");
      else root.setAttribute("data-theme", attribute);
      root.style.colorScheme = inline;
    };
  },
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);
    const root = document.documentElement;
    const toggle = () => canvas.getByRole("button", { name: /^Color scheme/ });
    const system = matchMedia("(prefers-color-scheme: dark)").matches
      ? "dark"
      : "light";

    await expect(toggle()).toHaveAccessibleName(
      "Color scheme: system. Switch to dark.",
    );

    await userEvent.click(toggle());
    await expect(toggle()).toHaveAccessibleName(
      "Color scheme: dark. Switch to light.",
    );
    await expect(root).toHaveAttribute("data-theme", "dark");
    await expect(localStorage.getItem("theme")).toBe("dark");

    await userEvent.click(toggle());
    await expect(toggle()).toHaveAccessibleName(
      "Color scheme: light. Switch to system.",
    );
    await expect(root).toHaveAttribute("data-theme", "light");
    await expect(localStorage.getItem("theme")).toBe("light");

    // The system's: no saved choice, and the page in the system's scheme.
    await userEvent.click(toggle());
    await expect(toggle()).toHaveAccessibleName(
      "Color scheme: system. Switch to dark.",
    );
    await expect(root).toHaveAttribute("data-theme", system);
    await expect(localStorage.getItem("theme")).toBeNull();
  },
};
