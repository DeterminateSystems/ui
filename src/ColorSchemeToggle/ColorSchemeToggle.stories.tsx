import type { Meta, StoryObj } from "@storybook/react-vite";
import { expect, userEvent, within } from "storybook/test";

import { ThemeProvider } from "next-themes";

import ColorSchemeToggle from "./";

const meta = {
  title: "Components/ColorSchemeToggle",
  component: ColorSchemeToggle,
  decorators: [
    (Story) => (
      <ThemeProvider>
        <Story />
      </ThemeProvider>
    ),
  ],
} satisfies Meta<typeof ColorSchemeToggle>;

export default meta;
type Story = StoryObj<typeof meta>;

/** Cycles system, dark, and light, inside `ThemeProvider`. */
export const Default: Story = {
  // The toggle sets the scheme, so the wrapper mustn't pin one.
  parameters: { manageColorScheme: false },
  // Start in the toolbar's scheme, not the system's, and restore the page after.
  beforeEach: ({ globals }) => {
    const root = document.documentElement;
    const stored = localStorage.getItem("theme");
    const attribute = root.getAttribute("data-theme");
    const inline = root.style.colorScheme;
    localStorage.setItem(
      "theme",
      globals.simulatedSystemColorScheme === "dark" ? "dark" : "light",
    );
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
    const order = ["system", "dark", "light"] as const;
    const start = order.indexOf(
      localStorage.getItem("theme") as (typeof order)[number],
    );

    // Round the cycle, back to where it started.
    for (let step = 0; step <= order.length; step++) {
      const current = order[(start + step) % order.length]!;
      const next = order[(start + step + 1) % order.length]!;
      await expect(toggle()).toHaveAccessibleName(
        `Color scheme: ${current}. Switch to ${next}.`,
      );
      await expect(root).toHaveAttribute(
        "data-theme",
        current === "system" ? system : current,
      );
      if (step < order.length) await userEvent.click(toggle());
    }
    await expect(localStorage.getItem("theme")).toBe(order[start]);
  },
};
