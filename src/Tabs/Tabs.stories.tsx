import { DirectionProvider } from "@base-ui/react/direction-provider";
import type { Meta, StoryObj } from "@storybook/react-vite";
import { FaApple, FaLinux, FaWindows } from "react-icons/fa6";
import { SiNixos } from "react-icons/si";
import { expect, userEvent, within } from "storybook/test";

import { withWidth } from "../stories";
import Tabs from "./";

const meta = {
  title: "Components/Tabs",
  component: Tabs,
  args: { defaultValue: "overview" },
  argTypes: {
    variant: { control: "inline-radio", options: ["card", "outline", "plain"] },
  },
  decorators: [withWidth("36rem")],
  render: (args) => (
    <Tabs {...args}>
      <Tabs.List label="Sections">
        <Tabs.Tab value="overview">Overview</Tabs.Tab>
        <Tabs.Tab value="install">Install</Tabs.Tab>
        <Tabs.Tab value="usage">Usage</Tabs.Tab>
      </Tabs.List>
      <Tabs.Panel value="overview">
        Determinate Nix is Determinate Systems' distribution of Nix.
      </Tabs.Panel>
      <Tabs.Panel value="install">Install it with the installer.</Tabs.Panel>
      <Tabs.Panel value="usage">Then use it like any Nix.</Tabs.Panel>
    </Tabs>
  ),
} satisfies Meta<typeof Tabs>;

export default meta;
type Story = StoryObj<typeof meta>;

/** A card, with the list along its top. */
export const Card: Story = {};

/** The card's frame, on the background it sits on. */
export const Outline: Story = {
  args: { variant: "outline" },
};

/** The parts alone, for a page that frames them itself. */
export const Plain: Story = {
  args: { variant: "plain" },
};

/**
 * The list along the card's foot, with icons, and a link trailing the tabs
 * that goes somewhere instead of opening a panel. `InstallCTA` is this.
 */
export const BottomWithLink: Story = {
  args: { defaultValue: "macos" },
  render: (args) => (
    <Tabs {...args}>
      <Tabs.Panel value="macos">Instructions for macOS.</Tabs.Panel>
      <Tabs.Panel value="windows">Instructions for Windows.</Tabs.Panel>
      <Tabs.Panel value="linux">Instructions for Linux.</Tabs.Panel>
      <Tabs.List
        label="Operating system"
        placement="bottom"
        trailing={
          <Tabs.Link href="#nixos" icon={SiNixos}>
            NixOS
          </Tabs.Link>
        }
      >
        <Tabs.Tab value="macos" icon={FaApple}>
          macOS
        </Tabs.Tab>
        <Tabs.Tab value="windows" icon={FaWindows}>
          Windows
        </Tabs.Tab>
        <Tabs.Tab value="linux" icon={FaLinux}>
          Linux
        </Tabs.Tab>
      </Tabs.List>
    </Tabs>
  ),
};

/**
 * An arrow after a link that leaves the site, however its URL is written,
 * and none after one on the same site.
 */
export const LinkArrows: Story = {
  args: { defaultValue: "macos" },
  render: (args) => (
    <Tabs {...args}>
      <Tabs.Panel value="macos">Instructions for macOS.</Tabs.Panel>
      <Tabs.List
        label="Operating system"
        trailing={
          <>
            <Tabs.Link href={`${window.location.origin}/guide`}>
              Guide
            </Tabs.Link>
            <Tabs.Link href=" https://example.com/">Elsewhere</Tabs.Link>
          </>
        }
      >
        <Tabs.Tab value="macos">macOS</Tabs.Tab>
      </Tabs.List>
    </Tabs>
  ),
  play: async ({ canvas }) => {
    const guide = canvas.getByRole("link", { name: "Guide" });
    const elsewhere = canvas.getByRole("link", { name: "Elsewhere" });
    await expect(guide.querySelector("svg")).toBeNull();
    await expect(elsewhere.querySelector("svg")).not.toBeNull();
  },
};

/** The arrow keys, Home and End move between the tabs and open them. */
export const KeyboardNavigation: Story = {
  parameters: { chromatic: { disableSnapshot: true } },
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);

    await userEvent.click(canvas.getByRole("tab", { name: "Overview" }));
    await userEvent.keyboard("{ArrowRight}");

    const install = canvas.getByRole("tab", { name: "Install" });
    await expect(install).toHaveAttribute("aria-selected", "true");
    await expect(install).toHaveFocus();
    // The panel the open tab names: Base UI can keep the last one mounted
    // for a moment as it switches.
    await expect(
      canvas.getByRole("tabpanel", { name: "Install" }),
    ).toHaveTextContent("Install it with the installer.");

    await userEvent.keyboard("{End}");
    await expect(canvas.getByRole("tab", { name: "Usage" })).toHaveAttribute(
      "aria-selected",
      "true",
    );

    await userEvent.keyboard("{ArrowRight}");
    await expect(canvas.getByRole("tab", { name: "Overview" })).toHaveFocus();
  },
};

/**
 * With a trailing link, the arrow keys run on from the last tab onto the
 * link and back, rather than wrapping round. The open tab stays open.
 */
export const KeyboardToLink: Story = {
  ...BottomWithLink,
  parameters: { chromatic: { disableSnapshot: true } },
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);
    const linux = canvas.getByRole("tab", { name: "Linux" });
    const nixos = canvas.getByRole("link", { name: "NixOS" });

    await userEvent.click(linux);
    await userEvent.keyboard("{ArrowRight}");
    await expect(nixos).toHaveFocus();
    await expect(linux).toHaveAttribute("aria-selected", "true");

    await userEvent.keyboard("{ArrowLeft}");
    await expect(linux).toHaveFocus();
  },
};

/** Right to left, the arrow keys swap: the left arrow runs on to the link. */
export const KeyboardToLinkRightToLeft: Story = {
  ...BottomWithLink,
  tags: ["!autodocs"],
  parameters: { chromatic: { disableSnapshot: true } },
  render: (args, context) => (
    <DirectionProvider direction="rtl">
      <div dir="rtl">{BottomWithLink.render!(args, context)}</div>
    </DirectionProvider>
  ),
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);
    const linux = canvas.getByRole("tab", { name: "Linux" });
    const nixos = canvas.getByRole("link", { name: "NixOS" });

    await userEvent.click(linux);
    await userEvent.keyboard("{ArrowLeft}");
    await expect(nixos).toHaveFocus();
    await expect(linux).toHaveAttribute("aria-selected", "true");

    await userEvent.keyboard("{ArrowRight}");
    await expect(linux).toHaveFocus();
  },
};
