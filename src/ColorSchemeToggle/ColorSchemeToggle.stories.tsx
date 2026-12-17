import type { Meta, StoryObj } from "@storybook/react-vite";
import { ThemeProvider } from "next-themes";
import { expect, userEvent, within } from "storybook/test";

import ColorSchemeToggle from "./";

/** The Storybook toolbar's scheme. */
function toolbarScheme(globals: Record<string, unknown>): "light" | "dark" {
  return globals.simulatedSystemColorScheme === "dark" ? "dark" : "light";
}

const meta = {
  title: "Molecules/ColorSchemeToggle",
  component: ColorSchemeToggle,
  decorators: [
    // Starts in the toolbar's scheme, and starts again when it changes.
    (Story, { globals }) => {
      const scheme = toolbarScheme(globals);
      return (
        <ThemeProvider key={scheme} defaultTheme={scheme}>
          <Story />
        </ThemeProvider>
      );
    },
  ],
} satisfies Meta<typeof ColorSchemeToggle>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {
  // The toggle sets the scheme, so the wrapper mustn't pin one.
  parameters: { manageColorScheme: false },
  // Start with no saved choice, and restore the page after.
  beforeEach: () => {
    const root = document.documentElement;
    const stored = localStorage.getItem("theme");
    const attribute = root.getAttribute("data-theme");
    const inline = root.style.colorScheme;
    localStorage.removeItem("theme");
    return () => {
      if (stored === null) {
        localStorage.removeItem("theme");
      } else {
        localStorage.setItem("theme", stored);
      }
      if (attribute === null) {
        root.removeAttribute("data-theme");
      } else {
        root.setAttribute("data-theme", attribute);
      }
      root.style.colorScheme = inline;
    };
  },
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);
    const root = document.documentElement;
    const toggle = () => canvas.getByRole("button", { name: /^Color scheme/ });
    const system = matchMedia("(prefers-color-scheme: dark)").matches ? "dark" : "light";
    const order = ["system", "dark", "light"] as const;
    // Where the toggle is: the toolbar's scheme, unless Chromatic reran the
    // story without remounting it.
    const label = toggle().getAttribute("aria-label") ?? "";
    const start = order.findIndex((setting) => label.startsWith(`Color scheme: ${setting}.`));
    await expect(start).toBeGreaterThanOrEqual(0);

    // Round the cycle, back to where it started.
    for (let step = 0; step <= order.length; step++) {
      const current = order[(start + step) % order.length];
      const next = order[(start + step + 1) % order.length];
      await expect(toggle()).toHaveAccessibleName(`Color scheme: ${current}. Switch to ${next}.`);
      // Checked after a click, which sets it: a rerun can leave it unset.
      if (step > 0) {
        await expect(root).toHaveAttribute("data-theme", current === "system" ? system : current);
      }
      if (step < order.length) {
        await userEvent.click(toggle());
      }
    }
    await expect(localStorage.getItem("theme")).toBe(order[start]);
  },
};
