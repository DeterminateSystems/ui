import type { Meta, StoryObj } from "@storybook/react-vite";
import { expect, waitFor, within } from "storybook/test";

import { desktopModes } from "../../.storybook/modes";
import Group from "../Group";
import Stack from "../Stack";
import { Heading, Sticky, Text, withWidth } from "../stories";
import OnThisPage from "./";

const meta = {
  title: "Organisms/OnThisPage",
  component: OnThisPage,
  tags: ["!autodocs"],
  args: { headings: [] },
  parameters: { controls: { disable: true } },
} satisfies Meta<typeof OnThisPage>;

export default meta;
type Story = StoryObj<typeof meta>;

const headings = [
  { id: "lorem", title: "Lorem ipsum", level: 2 },
  { id: "dolor", title: "Dolor sit amet", level: 3 },
  { id: "consectetur", title: "Consectetur adipiscing", level: 3 },
  { id: "sed", title: "Sed do eiusmod", level: 2 },
  { id: "tempor", title: "Tempor incididunt", level: 2 },
] as const;

const paragraph =
  "Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea commodo consequat. Duis aute irure dolor in reprehenderit in voluptate velit esse cillum dolore eu fugiat nulla pariatur.";

/** A page's sections, and the ones under them, indented. */
export const Default: Story = {
  args: { headings },
  decorators: [withWidth("14rem")],
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);
    await expect(canvas.getByRole("navigation", { name: "On this page" })).toBeVisible();
    await expect(canvas.getByRole("link", { name: "Dolor sit amet" })).toHaveAttribute(
      "href",
      "#dolor",
    );
  },
};

/**
 * Beside a page, as in our docs: the page opens with text, its sections are
 * `h2`s and the ones under them `h3`s. The section being read is marked as
 * you scroll.
 */
export const WithPage: Story = {
  parameters: { chromatic: { modes: desktopModes } },
  render: () => (
    <Group gap="4xl" align="start" wrap={false}>
      <Stack gap="2xl">
        <Text>{paragraph}</Text>
        {headings.map((heading) => (
          <Stack key={heading.id} gap="md">
            <Heading
              id={heading.id}
              as={heading.level === 2 ? "h2" : "h3"}
              size={heading.level === 2 ? "lg" : "sub"}
            >
              {heading.title}
            </Heading>
            <Text>{paragraph}</Text>
            <Text>{paragraph}</Text>
            <Text>{paragraph}</Text>
          </Stack>
        ))}
      </Stack>
      <Sticky>
        <OnThisPage headings={headings} />
      </Sticky>
    </Group>
  ),
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);
    const nav = canvas.getByRole("navigation", { name: "On this page" });
    canvas.getByRole("heading", { name: "Dolor sit amet" }).scrollIntoView({ block: "start" });
    await waitFor(async () =>
      expect(within(nav).getByRole("link", { name: "Dolor sit amet" })).toHaveAttribute(
        "aria-current",
        "location",
      ),
    );
    await expect(nav.querySelectorAll("[aria-current]")).toHaveLength(1);
  },
};

/**
 * A heading that mounts later is found without a scroll, and `scroll-padding-top` may be a
 * percentage.
 */
export const LateHeading: Story = {
  tags: ["!dev"],
  parameters: { chromatic: { disableSnapshot: true } },
  args: { headings: [{ id: "late", title: "Lorem ipsum", level: 2 }] },
  decorators: [withWidth("14rem")],
  play: async ({ canvas, canvasElement }) => {
    const link = canvas.getByRole("link", { name: "Lorem ipsum" });
    await expect(link).not.toHaveAttribute("aria-current");

    const root = canvasElement.ownerDocument.documentElement;
    root.style.scrollPaddingTop = "50%";
    const heading = canvasElement.ownerDocument.createElement("h2");
    heading.id = "late";
    heading.style.cssText = "position: absolute; margin: 0; top: 40vh";
    canvasElement.append(heading);
    await waitFor(async () => expect(link).toHaveAttribute("aria-current", "location"));

    heading.remove();
    root.style.scrollPaddingTop = "";
    await waitFor(async () => expect(link).not.toHaveAttribute("aria-current"));
  },
};
