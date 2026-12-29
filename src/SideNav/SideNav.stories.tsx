import type { Meta, StoryObj } from "@storybook/react-vite";
import { useState } from "react";
import { expect, userEvent, within } from "storybook/test";

import Button from "../Button";
import { withWidth } from "../stories";
import SideNav from "./";

const meta = {
  title: "Organisms/SideNav",
  component: SideNav,
  tags: ["!autodocs"],
  args: { children: null },
  parameters: { controls: { disable: true } },
  decorators: [withWidth("16rem")],
  beforeEach: () => {
    localStorage.removeItem("sidebar-open");
  },
} satisfies Meta<typeof SideNav>;

export default meta;
type Story = StoryObj<typeof meta>;

/**
 * Pages, and sections of them. The sections around the current page are
 * open; a section with a page of its own links there, with a caret beside
 * it to open it.
 */
export const Default: Story = {
  render: () => (
    <SideNav>
      <SideNav.Link href="/">Lorem ipsum</SideNav.Link>
      <SideNav.Section title="Dolor sit" href="/dolor">
        <SideNav.Link href="/dolor/amet">Amet consectetur</SideNav.Link>
        <SideNav.Section title="Adipiscing elit">
          <SideNav.Link href="/dolor/sed">Sed do eiusmod</SideNav.Link>
          <SideNav.Link href="/dolor/tempor" active>
            Tempor incididunt
          </SideNav.Link>
        </SideNav.Section>
        <SideNav.Link href="/dolor/labore">Ut labore</SideNav.Link>
      </SideNav.Section>
      <SideNav.Section title="Magna aliqua" href="/magna">
        <SideNav.Link href="/magna/enim">Ut enim ad minim</SideNav.Link>
        <SideNav.Link href="/magna/veniam">Quis nostrud</SideNav.Link>
      </SideNav.Section>
      <SideNav.Section title="Exercitation">
        <SideNav.Link href="/ullamco">Ullamco laboris</SideNav.Link>
        <SideNav.Link href="/nisi">Nisi ut aliquip</SideNav.Link>
      </SideNav.Section>
      <SideNav.Link href="/commodo">Ex ea commodo</SideNav.Link>
    </SideNav>
  ),
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);
    await expect(canvas.getByRole("link", { name: "Tempor incididunt" })).toHaveAttribute(
      "aria-current",
      "page",
    );

    const caret = canvas.getByRole("button", { name: "Magna aliqua pages" });
    await expect(caret).toHaveAttribute("aria-expanded", "false");
    await userEvent.click(caret);
    await expect(caret).toHaveAttribute("aria-expanded", "true");
    await expect(await canvas.findByRole("link", { name: "Ut enim ad minim" })).toBeVisible();

    const row = canvas.getByRole("button", { name: "Exercitation" });
    await userEvent.click(row);
    await expect(row).toHaveAttribute("aria-expanded", "true");

    await expect(JSON.parse(localStorage.getItem("sidebar-open") ?? "[]")).toEqual(
      expect.arrayContaining(["/dolor", "Adipiscing elit", "/magna", "Exercitation"]),
    );
  },
};

/**
 * The sections a reader opened on an earlier visit, kept in `localStorage`,
 * open again. The ones around the current page open regardless.
 */
export const Saved: Story = {
  // It looks like the default, with other sections open.
  parameters: { chromatic: { disableSnapshot: true } },
  beforeEach: () => {
    localStorage.setItem("sidebar-open", JSON.stringify(["/magna"]));
  },
  render: Default.render,
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);
    await expect(canvas.getByRole("button", { name: "Magna aliqua pages" })).toHaveAttribute(
      "aria-expanded",
      "true",
    );
    await expect(canvas.getByRole("button", { name: "Dolor sit pages" })).toHaveAttribute(
      "aria-expanded",
      "true",
    );
    await expect(canvas.getByRole("button", { name: "Exercitation" })).toHaveAttribute(
      "aria-expanded",
      "false",
    );
  },
};

const TwoNavs = () => {
  const [storageKey, setStorageKey] = useState("sidebar-lorem");
  return (
    <>
      <Button size="sm" onClick={() => setStorageKey("sidebar-ipsum")}>
        Ipsum
      </Button>
      <SideNav storageKey={storageKey}>
        <SideNav.Section title="Magna aliqua" href="/magna">
          <SideNav.Link href="/magna/enim">Ut enim ad minim</SideNav.Link>
        </SideNav.Section>
      </SideNav>
    </>
  );
};

/** Given another `storageKey`, the sections open as that one has them saved. */
export const StorageKeyChanged: Story = {
  tags: ["!dev"],
  parameters: { chromatic: { disableSnapshot: true } },
  beforeEach: () => {
    localStorage.setItem("sidebar-lorem", JSON.stringify(["/magna"]));
    localStorage.setItem("sidebar-ipsum", "[]");
    return () => {
      localStorage.removeItem("sidebar-lorem");
      localStorage.removeItem("sidebar-ipsum");
    };
  },
  render: () => <TwoNavs />,
  play: async ({ canvas }) => {
    const caret = () => canvas.getByRole("button", { name: "Magna aliqua pages" });
    await expect(caret()).toHaveAttribute("aria-expanded", "true");
    await userEvent.click(canvas.getByRole("button", { name: "Ipsum" }));
    await expect(caret()).toHaveAttribute("aria-expanded", "false");
    await expect(localStorage.getItem("sidebar-lorem")).toBe('["/magna"]');
  },
};
