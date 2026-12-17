import type { Meta, StoryObj } from "@storybook/react-vite";
import { expect, userEvent, within } from "storybook/test";

import { phoneModes } from "../../.storybook/modes";
import { withInertLinks, withWidth } from "../stories";
import InstallCTA from "./";
import { InstallTarget } from "./types";

const meta = {
  title: "Organisms/InstallCTA",
  component: InstallCTA,
  decorators: [withInertLinks, withWidth("48rem")],
  beforeEach: () => () =>
    document.documentElement.removeAttribute("data-install-target"),
  argTypes: {
    initialTarget: {
      control: "select",
      options: [InstallTarget.MacOS, InstallTarget.WSL, InstallTarget.Linux],
    },
    command: { control: false },
  },
  parameters: {
    docs: {
      description: {
        component:
          "Every story but **Detected** pins its tab with `initialTarget`, so " +
          "Chromatic's snapshots don't depend on the browser it runs.",
      },
    },
  },
} satisfies Meta<typeof InstallCTA>;

export default meta;
type Story = StoryObj<typeof meta>;

/** The `.pkg` download, which only macOS gets. */
export const MacOS: Story = {
  name: "macOS",
  args: { initialTarget: InstallTarget.MacOS },
};

/** Everything but macOS gets the installer command, with a copy button. */
export const Linux: Story = {
  args: { initialTarget: InstallTarget.Linux },
};

/** The longest tab label and heading. */
export const WSL: Story = {
  args: { initialTarget: InstallTarget.WSL },
};

/** No `initialTarget`: the tab is guessed from this browser's user agent. */
export const Detected: Story = {
  parameters: { chromatic: { disableSnapshot: true } },
};

/** On a phone the tabs wrap, and the command scrolls rather than wraps. */
export const Narrow: Story = {
  args: { initialTarget: InstallTarget.Linux },
  globals: { viewport: { value: "mobile1" } },
  parameters: { chromatic: { modes: phoneModes } },
};

/** The arrow keys move between the tabs, and open the one they land on. */
export const KeyboardNavigation: Story = {
  args: { initialTarget: InstallTarget.MacOS },
  parameters: { chromatic: { disableSnapshot: true } },
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);

    await userEvent.click(canvas.getByRole("tab", { name: "macOS" }));
    await userEvent.keyboard("{ArrowRight}");

    const wsl = canvas.getByRole("tab", { name: "WSL" });
    await expect(wsl).toHaveAttribute("aria-selected", "true");
    await expect(wsl).toHaveFocus();

    await userEvent.keyboard("{End}");
    await expect(canvas.getByRole("tab", { name: "Linux" })).toHaveAttribute(
      "aria-selected",
      "true",
    );
  },
};

/** The head script's target shows when no choice is stored. */
export const HeadTarget: Story = {
  args: { storageKey: "install-cta-story" },
  tags: ["!dev", "!autodocs"],
  parameters: { chromatic: { disableSnapshot: true } },
  beforeEach: () => {
    document.documentElement.setAttribute("data-install-target", "linux");
    localStorage.removeItem("install-cta-story");
    return () =>
      document.documentElement.removeAttribute("data-install-target");
  },
  play: async ({ canvas }) => {
    await expect(
      await canvas.findByRole("tab", { name: "Linux", selected: true }),
    ).toBeVisible();
  },
};

/** A choice stored since the head script ran wins over its target. */
export const StoredOverHead: Story = {
  args: { storageKey: "install-cta-story" },
  tags: ["!dev", "!autodocs"],
  parameters: { chromatic: { disableSnapshot: true } },
  beforeEach: () => {
    document.documentElement.setAttribute("data-install-target", "linux");
    localStorage.setItem("install-cta-story", InstallTarget.WSL);
    return () => {
      document.documentElement.removeAttribute("data-install-target");
      localStorage.removeItem("install-cta-story");
    };
  },
  play: async ({ canvas }) => {
    await expect(
      await canvas.findByRole("tab", { name: "WSL", selected: true }),
    ).toBeVisible();
  },
};

/** Choosing a tab stores it and sets the head script's attribute. */
export const ChoosingSetsBoth: Story = {
  args: { initialTarget: InstallTarget.MacOS, storageKey: "install-cta-story" },
  tags: ["!dev", "!autodocs"],
  beforeEach: () => {
    localStorage.removeItem("install-cta-story");
    return () => {
      document.documentElement.removeAttribute("data-install-target");
      localStorage.removeItem("install-cta-story");
    };
  },
  play: async ({ canvas, userEvent }) => {
    await userEvent.click(canvas.getByRole("tab", { name: "WSL" }));

    await expect(localStorage.getItem("install-cta-story")).toBe(
      InstallTarget.WSL,
    );
    await expect(document.documentElement).toHaveAttribute(
      "data-install-target",
      "wsl",
    );
  },
};
