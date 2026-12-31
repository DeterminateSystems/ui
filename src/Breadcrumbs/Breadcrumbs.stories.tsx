import type { Meta, StoryObj } from "@storybook/react-vite";
import { HiBuildingOffice2, HiCube } from "react-icons/hi2";
import { expect, userEvent, within } from "storybook/test";

import { phoneModes } from "../../.storybook/modes";
import Stack from "../Stack";
import { Heading, withInertLinks, withWidth } from "../stories";
import Breadcrumbs from "./";

const meta = {
  title: "Molecules/Breadcrumbs",
  component: Breadcrumbs,
  args: { children: null },
  argTypes: {
    separator: { control: "inline-radio", options: ["chevron", "slash"] },
    size: { control: "inline-radio", options: ["sm", "md"] },
    align: { control: "inline-radio", options: ["start", "center"] },
    children: { control: false },
  },
  decorators: [withInertLinks, withWidth("40rem")],
  render: (args) => (
    <Breadcrumbs {...args}>
      <Breadcrumbs.Item href="/">Lorem</Breadcrumbs.Item>
      <Breadcrumbs.Item href="/ipsum">Ipsum dolor</Breadcrumbs.Item>
      <Breadcrumbs.Item current>Sit amet</Breadcrumbs.Item>
    </Breadcrumbs>
  ),
} satisfies Meta<typeof Breadcrumbs>;

export default meta;
type Story = StoryObj<typeof meta>;

/** Links back up, an arrow between them, ending on the page you're on. Bold on hover. */
export const Default: Story = {
  play: async ({ canvasElement }) => {
    const nav = within(canvasElement).getByRole("navigation", { name: "Breadcrumb" });
    await expect(within(nav).getAllByRole("link")).toHaveLength(2);
    await expect(nav.querySelector('[aria-current="page"]')).toHaveTextContent("Sit amet");
    await expect(within(nav).getAllByRole("listitem")).toHaveLength(3);
  },
};

/** A `/` between items instead. */
export const Slash: Story = {
  args: { separator: "slash" },
};

/**
 * Over a heading that names the page: every item a link, ending on a
 * separator, the heading finishing the trail.
 */
export const Trailing: Story = {
  render: (args) => (
    <Stack gap="xs">
      <Breadcrumbs {...args} trailing>
        <Breadcrumbs.Item href="/lorem">Lorem</Breadcrumbs.Item>
      </Breadcrumbs>
      <Heading as="h1" size="lg">
        Ipsum dolor sit amet, consectetur adipiscing
      </Heading>
    </Stack>
  ),
};

/** Centered, over a centered heading. */
export const Centered: Story = {
  args: { align: "center" },
};

/** A path of names in the mono face, with an icon to each: an owner, a project, a version. */
export const Path: Story = {
  args: { mono: true, size: "md" },
  render: (args) => (
    <Breadcrumbs {...args}>
      <Breadcrumbs.Item href="/lorem" icon={<HiBuildingOffice2 />}>
        lorem-ipsum
      </Breadcrumbs.Item>
      <Breadcrumbs.Item href="/lorem/dolor" icon={<HiCube />}>
        dolor-sit
      </Breadcrumbs.Item>
      <Breadcrumbs.Item current>0.1.2</Breadcrumbs.Item>
    </Breadcrumbs>
  ),
};

/**
 * A long trail, at most four items: the first and the last three, the rest
 * folded into "…", which shows them and moves focus to the first.
 */
export const Collapsed: Story = {
  args: { max: 4 },
  render: (args) => (
    <Breadcrumbs {...args}>
      <Breadcrumbs.Item href="/">Lorem</Breadcrumbs.Item>
      <Breadcrumbs.Item href="/a">Ipsum</Breadcrumbs.Item>
      <Breadcrumbs.Item href="/a/b">Dolor</Breadcrumbs.Item>
      <Breadcrumbs.Item href="/a/b/c">Sit amet</Breadcrumbs.Item>
      <Breadcrumbs.Item href="/a/b/c/d">Consectetur</Breadcrumbs.Item>
      <Breadcrumbs.Item current>Adipiscing elit</Breadcrumbs.Item>
    </Breadcrumbs>
  ),
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);
    // The first, "…", and the last three.
    await expect(canvas.getAllByRole("listitem")).toHaveLength(5);
    await userEvent.click(canvas.getByRole("button", { name: "Show 2 more" }));
    await expect(canvas.getAllByRole("listitem")).toHaveLength(6);
    await expect(canvas.getByRole("link", { name: "Ipsum" })).toHaveFocus();
  },
};

/** Still folded: the test above ends with them all showing. */
export const Folded: Story = {
  ...Collapsed,
  tags: ["!autodocs"],
  play: async ({ canvas }) => {
    await expect(canvas.getByRole("button", { name: "Show 2 more" })).toBeVisible();
  },
};

/** On a phone, long names break rather than widen the page. */
export const Narrow: Story = {
  args: { mono: true },
  render: (args) => (
    <Breadcrumbs {...args}>
      <Breadcrumbs.Item href="/lorem">lorem-ipsum-dolor-sit-amet</Breadcrumbs.Item>
      <Breadcrumbs.Item href="/lorem/consectetur">
        consectetur-adipiscing-elit-sed-do
      </Breadcrumbs.Item>
      <Breadcrumbs.Item current>eiusmod-tempor-incididunt</Breadcrumbs.Item>
    </Breadcrumbs>
  ),
  globals: { viewport: { value: "mobile1" } },
  parameters: { chromatic: { modes: phoneModes } },
};
