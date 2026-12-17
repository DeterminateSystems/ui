import { DirectionProvider } from "@base-ui/react/direction-provider";
import type { Meta, StoryObj } from "@storybook/react-vite";
import { FaApple, FaLinux, FaWindows } from "react-icons/fa6";
import { SiNixos } from "react-icons/si";
import { expect, userEvent, within } from "storybook/test";

import { withWidth } from "../stories";
import Tabs from "./";

const meta = {
  title: "Molecules/Tabs",
  component: Tabs,
  args: { defaultValue: "overview" },
  argTypes: {
    variant: { control: "inline-radio", options: ["card", "outline", "plain"] },
  },
  decorators: [withWidth("36rem")],
  render: (args) => (
    <Tabs {...args}>
      <Tabs.List label="Consectetur">
        <Tabs.Tab value="overview">Lorem</Tabs.Tab>
        <Tabs.Tab value="install">Ipsum</Tabs.Tab>
        <Tabs.Tab value="usage">Dolor</Tabs.Tab>
      </Tabs.List>
      <Tabs.Panel value="overview">
        Lorem ipsum dolor sit amet, consectetur adipiscing elit.
      </Tabs.Panel>
      <Tabs.Panel value="install">Sed do eiusmod tempor incididunt.</Tabs.Panel>
      <Tabs.Panel value="usage">Ut labore et dolore magna aliqua.</Tabs.Panel>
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
      <Tabs.Panel value="macos">Lorem ipsum dolor.</Tabs.Panel>
      <Tabs.Panel value="windows">Dolor sit amet, consectetur.</Tabs.Panel>
      <Tabs.Panel value="linux">Ipsum dolor sit amet.</Tabs.Panel>
      <Tabs.List
        label="Lorem ipsum"
        placement="bottom"
        trailing={
          <Tabs.Link href="#nixos" icon={SiNixos}>
            Sit
          </Tabs.Link>
        }
      >
        <Tabs.Tab value="macos" icon={FaApple}>
          Lorem
        </Tabs.Tab>
        <Tabs.Tab value="windows" icon={FaWindows}>
          Dolor
        </Tabs.Tab>
        <Tabs.Tab value="linux" icon={FaLinux}>
          Ipsum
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
      <Tabs.Panel value="macos">Lorem ipsum dolor.</Tabs.Panel>
      <Tabs.List
        label="Lorem ipsum"
        trailing={
          <>
            <Tabs.Link href={`${window.location.origin}/guide`}>Amet</Tabs.Link>
            <Tabs.Link href=" https://example.com/">Aliquip</Tabs.Link>
          </>
        }
      >
        <Tabs.Tab value="macos">Lorem</Tabs.Tab>
      </Tabs.List>
    </Tabs>
  ),
  play: async ({ canvas }) => {
    const guide = canvas.getByRole("link", { name: "Amet" });
    const elsewhere = canvas.getByRole("link", { name: "Aliquip" });
    await expect(guide.querySelector("svg")).toBeNull();
    await expect(elsewhere.querySelector("svg")).not.toBeNull();
  },
};

/** The arrow keys, Home and End move between the tabs and open them. */
export const KeyboardNavigation: Story = {
  parameters: { chromatic: { disableSnapshot: true } },
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);

    await userEvent.click(canvas.getByRole("tab", { name: "Lorem" }));
    await userEvent.keyboard("{ArrowRight}");

    const install = canvas.getByRole("tab", { name: "Ipsum" });
    await expect(install).toHaveAttribute("aria-selected", "true");
    await expect(install).toHaveFocus();
    // The panel the open tab names: Base UI can keep the last one mounted
    // for a moment as it switches.
    await expect(canvas.getByRole("tabpanel", { name: "Ipsum" })).toHaveTextContent(
      "Sed do eiusmod tempor incididunt.",
    );

    await userEvent.keyboard("{End}");
    await expect(canvas.getByRole("tab", { name: "Dolor" })).toHaveAttribute(
      "aria-selected",
      "true",
    );

    await userEvent.keyboard("{ArrowRight}");
    await expect(canvas.getByRole("tab", { name: "Lorem" })).toHaveFocus();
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
    const linux = canvas.getByRole("tab", { name: "Ipsum" });
    const nixos = canvas.getByRole("link", { name: "Sit" });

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
    const linux = canvas.getByRole("tab", { name: "Ipsum" });
    const nixos = canvas.getByRole("link", { name: "Sit" });

    await userEvent.click(linux);
    await userEvent.keyboard("{ArrowLeft}");
    await expect(nixos).toHaveFocus();
    await expect(linux).toHaveAttribute("aria-selected", "true");

    await userEvent.keyboard("{ArrowRight}");
    await expect(linux).toHaveFocus();
  },
};
