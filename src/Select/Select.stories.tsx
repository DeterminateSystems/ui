import type { Meta, StoryObj } from "@storybook/react-vite";
import { HiArrowsUpDown, HiClock, HiFire, HiStar } from "react-icons/hi2";
import { expect, fn, userEvent, waitFor, within } from "storybook/test";

import { phoneModes } from "../../.storybook/modes";
import Group from "../Group";
import Stack from "../Stack";
import { Heading, Width, withWidth } from "../stories";
import Select from "./";

const meta = {
  title: "Molecules/Select",
  component: Select,
  args: {
    label: "Lorem ipsum",
    placeholder: "Dolor sit amet…",
    help: "Consectetur adipiscing elit.",
    onValueChange: fn(),
    children: null,
  },
  argTypes: {
    size: { control: "inline-radio", options: ["sm", "md"] },
    width: { control: "inline-radio", options: ["full", "auto"] },
    children: { control: false },
  },
  decorators: [withWidth("24rem")],
  render: (args) => (
    <Select {...args}>
      <Select.Item value="lorem">Lorem</Select.Item>
      <Select.Item value="ipsum">Ipsum</Select.Item>
      <Select.Item value="dolor">Dolor</Select.Item>
      <Select.Item value="sit" disabled>
        Sit amet
      </Select.Item>
      <Select.Item value="consectetur">Consectetur</Select.Item>
    </Select>
  ),
} satisfies Meta<typeof Select>;

export default meta;
type Story = StoryObj<typeof meta>;

/** A label over the field, a placeholder until something's chosen, and help under it. */
export const Default: Story = {
  play: async ({ args, canvasElement }) => {
    const canvas = within(canvasElement);
    const body = within(canvasElement.ownerDocument.body);
    const trigger = canvas.getByRole("combobox", { name: "Lorem ipsum" });
    await expect(trigger).toHaveAccessibleDescription("Consectetur adipiscing elit.");
    await expect(trigger).toHaveTextContent("Dolor sit amet…");

    // By keyboard, as a keyboard user would, once the list has focus.
    trigger.focus();
    await userEvent.keyboard("{Enter}");
    const first = await body.findByRole("option", { name: "Lorem" });
    await waitFor(async () => {
      await expect(first).toHaveFocus();
    });
    await userEvent.keyboard("{ArrowDown}{ArrowDown}{Enter}");
    await expect(args.onValueChange).toHaveBeenCalledWith("dolor");
    await expect(trigger).toHaveTextContent("Dolor");
  },
};

/** An icon and a line of description to each choice. The trigger shows the icon too. */
export const IconsAndDescriptions: Story = {
  args: { label: "Sort by", defaultValue: "popular", help: undefined },
  render: (args) => (
    <Select {...args}>
      <Select.Item value="popular" icon={HiFire} description="Lorem ipsum dolor sit amet.">
        Popular
      </Select.Item>
      <Select.Item value="recent" icon={HiClock} description="Consectetur adipiscing elit.">
        Recent
      </Select.Item>
      <Select.Item value="starred" icon={HiStar} description="Sed do eiusmod tempor.">
        Starred
      </Select.Item>
      <Select.Item value="name" icon={HiArrowsUpDown} description="Ut labore et dolore.">
        Name
      </Select.Item>
    </Select>
  ),
};

/** Many choices, under headings with rules between, scroll in the list. */
export const Groups: Story = {
  args: { label: "Dolor sit", help: undefined },
  render: (args) => (
    <Select {...args}>
      <Select.Group label="Lorem">
        <Select.Item value="a1">Ipsum dolor</Select.Item>
        <Select.Item value="a2">Sit amet</Select.Item>
        <Select.Item value="a3">Consectetur</Select.Item>
        <Select.Item value="a4">Adipiscing elit</Select.Item>
      </Select.Group>
      <Select.Separator />
      <Select.Group label="Sed do">
        <Select.Item value="b1">Eiusmod</Select.Item>
        <Select.Item value="b2">Tempor</Select.Item>
        <Select.Item value="b3">Incididunt</Select.Item>
        <Select.Item value="b4">Ut labore</Select.Item>
      </Select.Group>
      <Select.Separator />
      <Select.Group label="Ut enim">
        <Select.Item value="c1">Ad minim</Select.Item>
        <Select.Item value="c2">Veniam</Select.Item>
        <Select.Item value="c3">Quis nostrud</Select.Item>
        <Select.Item value="c4">Exercitation</Select.Item>
      </Select.Group>
    </Select>
  ),
  play: async ({ canvasElement }) => {
    const body = within(canvasElement.ownerDocument.body);
    within(canvasElement).getByRole("combobox", { name: "Dolor sit" }).focus();
    await userEvent.keyboard("{Enter}");
    await expect(await body.findByRole("group", { name: "Sed do" })).toBeInTheDocument();
    await expect(body.getByRole("listbox", { name: "Dolor sit" })).toBeInTheDocument();
  },
};

/**
 * Small, as wide as its choice, its label for screen readers only: beside a
 * heading, in a toolbar.
 */
export const InToolbar: Story = {
  parameters: { controls: { disable: true } },
  render: () => (
    <Group gap="md" justify="between">
      <Heading as="h3">Lorem ipsum</Heading>
      <Select label="Sort by" hideLabel size="sm" width="auto" defaultValue="recent">
        <Select.Item value="popular" icon={HiFire}>
          Popular
        </Select.Item>
        <Select.Item value="recent" icon={HiClock}>
          Recent
        </Select.Item>
        <Select.Item value="starred" icon={HiStar}>
          Starred
        </Select.Item>
      </Select>
    </Group>
  ),
  play: async ({ canvasElement }) => {
    await expect(
      within(canvasElement).getByRole("combobox", { name: "Sort by" }),
    ).toHaveTextContent("Recent");
  },
};

/** An error in place of the help, and the field marked invalid. */
export const Invalid: Story = {
  args: { error: "Lorem ipsum is required.", required: true },
  play: async ({ canvasElement }) => {
    const trigger = within(canvasElement).getByRole("combobox", { name: "Lorem ipsum" });
    await expect(trigger).toHaveAttribute("aria-invalid", "true");
    await expect(trigger).toHaveAccessibleDescription("Lorem ipsum is required.");
  },
};

/** Can't be opened. */
export const Disabled: Story = {
  args: { disabled: true, defaultValue: "ipsum" },
};

/** Open on a phone: the list is as wide as the field. */
export const Narrow: Story = {
  globals: { viewport: { value: "mobile1" } },
  parameters: { chromatic: { modes: phoneModes } },
  play: async ({ canvasElement }) => {
    const body = within(canvasElement.ownerDocument.body);
    within(canvasElement).getByRole("combobox").focus();
    await userEvent.keyboard("{Enter}");
    await waitFor(async () => expect(body.getByRole("listbox")).toBeVisible());
  },
};

/** The icons and descriptions, already open. */
export const IconsAndDescriptionsOpen: Story = {
  ...IconsAndDescriptions,
  name: "Icons and descriptions, open",
  tags: ["!autodocs"],
  play: async ({ canvasElement }) => {
    const body = within(canvasElement.ownerDocument.body);
    within(canvasElement).getByRole("combobox").focus();
    await userEvent.keyboard("{Enter}");
    await waitFor(async () => expect(body.getByRole("listbox")).toBeVisible());
  },
};

/** `auto` is as wide as its choice, in a block as in a row, and a long choice ends in "…". */
export const Widths: Story = {
  parameters: { controls: { disable: true } },
  render: () => (
    <Stack>
      <Width max="24rem">
        <Select label="Lorem" width="auto" defaultValue="lorem">
          <Select.Item value="lorem">Lorem</Select.Item>
        </Select>
      </Width>
      <Width max="12rem">
        <Select label="Ipsum" width="auto" defaultValue="ipsum">
          <Select.Item value="ipsum" icon={HiStar}>
            Ipsum dolor sit amet, consectetur adipiscing elit
          </Select.Item>
        </Select>
      </Width>
    </Stack>
  ),
  play: async ({ canvas }) => {
    const auto = canvas.getByRole("combobox", { name: "Lorem" });
    await expect(auto.offsetWidth).toBeLessThan(160);
    const long = canvas.getByRole("combobox", { name: "Ipsum" });
    await expect(long.offsetWidth).toBeLessThanOrEqual(192);
    const text = within(long).getByText(/^Ipsum dolor/);
    await expect(getComputedStyle(text).textOverflow).toBe("ellipsis");
    await expect(getComputedStyle(text).display).toBe("block");
    await expect(text.scrollWidth).toBeGreaterThan(text.clientWidth);
  },
};
