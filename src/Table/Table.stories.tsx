import type { Meta, StoryObj } from "@storybook/react-vite";
import { useState } from "react";
import { HiScale } from "react-icons/hi2";
import { expect, fn, userEvent, within } from "storybook/test";

import { phoneModes } from "../../.storybook/modes";
import Avatar from "../Avatar";
import Badge from "../Badge";
import Card from "../Card";
import Group from "../Group";
import Stack from "../Stack";
import { Heading, withWidth } from "../stories";
import Table, { type TableSort } from "./";

const rows = [
  { name: "lorem-ipsum", status: "Passing", version: "3.11.2", size: 1284, updated: "Dec 4, 2026" },
  { name: "dolor-sit", status: "Failing", version: "0.9.0", size: 86, updated: "Nov 28, 2026" },
  {
    name: "amet-consectetur",
    status: "Passing",
    version: "2.0.1",
    size: 15702,
    updated: "Nov 2, 2026",
  },
  {
    name: "adipiscing-elit",
    status: "Pending",
    version: "1.4.7",
    size: 431,
    updated: "Oct 19, 2026",
  },
  { name: "sed-eiusmod", status: "Passing", version: "5.2.0", size: 2950, updated: "Sep 30, 2026" },
] as const;

const tones = { Passing: "success", Failing: "danger", Pending: "warning" } as const;

const meta = {
  title: "Molecules/Table",
  component: Table,
  args: { variant: "outline", size: "md", striped: false, highlightOnHover: false },
  argTypes: {
    variant: { control: "inline-radio", options: ["outline", "plain"] },
    size: { control: "inline-radio", options: ["sm", "md"] },
    children: { control: false },
  },
  decorators: [withWidth("48rem")],
  render: (args) => (
    <Table {...args}>
      <Table.Header>
        <Table.Row>
          <Table.ColumnHeader>Name</Table.ColumnHeader>
          <Table.ColumnHeader>Status</Table.ColumnHeader>
          <Table.ColumnHeader>Version</Table.ColumnHeader>
          <Table.ColumnHeader align="end">Updated</Table.ColumnHeader>
        </Table.Row>
      </Table.Header>
      <Table.Body>
        {rows.map((row) => (
          <Table.Row key={row.name}>
            <Table.RowHeader mono>{row.name}</Table.RowHeader>
            <Table.Cell>
              <Badge tone={tones[row.status]}>{row.status}</Badge>
            </Table.Cell>
            <Table.Cell mono>{row.version}</Table.Cell>
            <Table.Cell align="end" muted nowrap>
              {row.updated}
            </Table.Cell>
          </Table.Row>
        ))}
      </Table.Body>
    </Table>
  ),
} satisfies Meta<typeof Table>;

export default meta;
type Story = StoryObj<typeof meta>;

/** In a bordered, rounded frame. Each row's first cell names it. Try the others from the controls. */
export const Default: Story = {};

/** Smaller, for more rows in less room. */
export const Small: Story = { args: { size: "sm" } };

/** Every other row tinted, and the row under the pointer. */
export const StripedAndHover: Story = { args: { striped: true, highlightOnHover: true } };

/** No border: rules between the rows alone, on the page. */
export const Plain: Story = { args: { variant: "plain", highlightOnHover: true } };

/** Rules alone, with no frame: in a card with no padding, the card is the frame. */
export const InACard: Story = {
  args: { variant: "plain" },
  render: (args) => (
    <Card padding="none">
      <Table {...args}>
        <Table.Header>
          <Table.Row>
            <Table.ColumnHeader>Name</Table.ColumnHeader>
            <Table.ColumnHeader>Version</Table.ColumnHeader>
            <Table.ColumnHeader align="end">Updated</Table.ColumnHeader>
          </Table.Row>
        </Table.Header>
        <Table.Body>
          {rows.slice(0, 3).map((row) => (
            <Table.Row key={row.name}>
              <Table.RowHeader mono>{row.name}</Table.RowHeader>
              <Table.Cell mono>{row.version}</Table.Cell>
              <Table.Cell align="end" muted nowrap>
                {row.updated}
              </Table.Cell>
            </Table.Row>
          ))}
        </Table.Body>
      </Table>
    </Card>
  ),
};

/**
 * Numbers line up at the end, with a total in the footer and a caption under
 * it all. A table that fits takes no focus: there is nothing to scroll.
 */
export const FooterAndCaption: Story = {
  render: (args) => (
    <Table {...args}>
      <Table.Caption>Lorem ipsum dolor sit amet, in kilobytes.</Table.Caption>
      <Table.Header>
        <Table.Row>
          <Table.ColumnHeader>Name</Table.ColumnHeader>
          <Table.ColumnHeader align="end">Size</Table.ColumnHeader>
        </Table.Row>
      </Table.Header>
      <Table.Body>
        {rows.map((row) => (
          <Table.Row key={row.name}>
            <Table.RowHeader mono>{row.name}</Table.RowHeader>
            <Table.Cell align="end">{row.size.toLocaleString("en-US")}</Table.Cell>
          </Table.Row>
        ))}
      </Table.Body>
      <Table.Footer>
        <Table.Row>
          <Table.RowHeader>Total</Table.RowHeader>
          <Table.Cell align="end">
            {rows.reduce((total, row) => total + row.size, 0).toLocaleString("en-US")}
          </Table.Cell>
        </Table.Row>
      </Table.Footer>
    </Table>
  ),
  play: async ({ canvasElement }) => {
    await expect(within(canvasElement).queryByRole("region")).toBeNull();
    await expect(canvasElement.querySelector("[tabindex]")).toBeNull();
  },
};

/**
 * A header with `onSort` is a button. The table shows the order and tells
 * screen readers; the rows are the caller's to sort.
 */
export const Sortable: Story = {
  render: function Render(args) {
    const [sort, setSort] = useState<{ key: "name" | "size"; order: TableSort }>({
      key: "name",
      order: "ascending",
    });
    const toggle = (key: "name" | "size") =>
      setSort((current) => ({
        key,
        order: current.key === key && current.order === "ascending" ? "descending" : "ascending",
      }));
    const sorted = [...rows].sort((a, b) => {
      const order = sort.key === "name" ? a.name.localeCompare(b.name) : a.size - b.size;
      return sort.order === "ascending" ? order : -order;
    });

    return (
      <Table {...args}>
        <Table.Header>
          <Table.Row>
            <Table.ColumnHeader
              sort={sort.key === "name" ? sort.order : "none"}
              onSort={() => toggle("name")}
            >
              Name
            </Table.ColumnHeader>
            <Table.ColumnHeader>Version</Table.ColumnHeader>
            <Table.ColumnHeader
              align="end"
              sort={sort.key === "size" ? sort.order : "none"}
              onSort={() => toggle("size")}
            >
              Size
            </Table.ColumnHeader>
          </Table.Row>
        </Table.Header>
        <Table.Body>
          {sorted.map((row) => (
            <Table.Row key={row.name}>
              <Table.RowHeader mono>{row.name}</Table.RowHeader>
              <Table.Cell mono>{row.version}</Table.Cell>
              <Table.Cell align="end">{row.size.toLocaleString("en-US")}</Table.Cell>
            </Table.Row>
          ))}
        </Table.Body>
      </Table>
    );
  },
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);
    const name = canvas.getByRole("columnheader", { name: "Name" });
    const size = canvas.getByRole("columnheader", { name: "Size" });
    await expect(name).toHaveAttribute("aria-sort", "ascending");
    await expect(size).not.toHaveAttribute("aria-sort");

    await userEvent.click(within(size).getByRole("button", { name: "Size" }));
    await expect(size).toHaveAttribute("aria-sort", "ascending");
    await expect(name).not.toHaveAttribute("aria-sort");
    await expect(canvas.getAllByRole("rowheader")[0]).toHaveTextContent("dolor-sit");

    await userEvent.click(within(size).getByRole("button", { name: "Size" }));
    await expect(size).toHaveAttribute("aria-sort", "descending");
    await expect(canvas.getAllByRole("rowheader")[0]).toHaveTextContent("amet-consectetur");
  },
};

/** No rows: one message in their place, across every column. */
export const Empty: Story = {
  render: (args) => (
    <Table {...args}>
      <Table.Header>
        <Table.Row>
          <Table.ColumnHeader>Name</Table.ColumnHeader>
          <Table.ColumnHeader>Status</Table.ColumnHeader>
          <Table.ColumnHeader align="end">Updated</Table.ColumnHeader>
        </Table.Row>
      </Table.Header>
      <Table.Body>
        <Table.Empty colSpan={3}>Lorem ipsum dolor sit amet.</Table.Empty>
      </Table.Body>
    </Table>
  ),
};

/** Many rows scroll within `maxHeight`, the header staying in view. */
export const MaxHeight: Story = {
  args: { maxHeight: "16rem" },
  render: (args) => (
    <Table {...args}>
      <Table.Caption>Lorem ipsum, every version.</Table.Caption>
      <Table.Header>
        <Table.Row>
          <Table.ColumnHeader>Version</Table.ColumnHeader>
          <Table.ColumnHeader align="end">Size</Table.ColumnHeader>
        </Table.Row>
      </Table.Header>
      <Table.Body>
        {Array.from({ length: 20 }, (_, i) => (
          <Table.Row key={i}>
            <Table.RowHeader mono>{`1.${20 - i}.0`}</Table.RowHeader>
            <Table.Cell align="end">{(1200 + i * 37).toLocaleString("en-US")}</Table.Cell>
          </Table.Row>
        ))}
      </Table.Body>
    </Table>
  ),
  play: async ({ canvasElement }) => {
    const region = await within(canvasElement).findByRole("region", {
      name: "Lorem ipsum, every version.",
    });
    await expect(region).toHaveAttribute("tabindex", "0");
  },
};

/**
 * On a phone, a wide table scrolls sideways in its frame. The frame takes
 * focus, to scroll by keyboard, named by the caption.
 */
export const Narrow: Story = {
  render: (args) => (
    <Table {...args}>
      <Table.Caption>Lorem ipsum dolor sit amet.</Table.Caption>
      <Table.Header>
        <Table.Row>
          <Table.ColumnHeader>Name</Table.ColumnHeader>
          <Table.ColumnHeader>Status</Table.ColumnHeader>
          <Table.ColumnHeader>Version</Table.ColumnHeader>
          <Table.ColumnHeader align="end">Size</Table.ColumnHeader>
          <Table.ColumnHeader align="end">Updated</Table.ColumnHeader>
        </Table.Row>
      </Table.Header>
      <Table.Body>
        {rows.map((row) => (
          <Table.Row key={row.name}>
            <Table.RowHeader mono nowrap>
              {row.name}
            </Table.RowHeader>
            <Table.Cell>
              <Badge tone={tones[row.status]}>{row.status}</Badge>
            </Table.Cell>
            <Table.Cell mono>{row.version}</Table.Cell>
            <Table.Cell align="end">{row.size.toLocaleString("en-US")}</Table.Cell>
            <Table.Cell align="end" muted nowrap>
              {row.updated}
            </Table.Cell>
          </Table.Row>
        ))}
      </Table.Body>
    </Table>
  ),
  globals: { viewport: { value: "mobile1" } },
  parameters: { chromatic: { modes: phoneModes } },
  play: async ({ canvasElement }) => {
    const region = await within(canvasElement).findByRole("region", {
      name: "Lorem ipsum dolor sit amet.",
    });
    await expect(region).toHaveAttribute("tabindex", "0");
  },
};

const Note = () => <Table.Caption>Lorem ipsum, by size.</Table.Caption>;

/** Rows of headers stay in order as the table scrolls. A caption in a component still names it. */
export const HeaderRows: Story = {
  args: { maxHeight: "16rem" },
  render: (args) => (
    <Table {...args}>
      <Note />
      <Table.Header>
        <Table.Row>
          <Table.ColumnHeader>Lorem</Table.ColumnHeader>
          <Table.ColumnHeader align="end">Ipsum</Table.ColumnHeader>
        </Table.Row>
        <Table.Row>
          <Table.ColumnHeader>Version</Table.ColumnHeader>
          <Table.ColumnHeader align="end" aria-label="Size" onSort={fn()}>
            <HiScale aria-hidden="true" />
          </Table.ColumnHeader>
        </Table.Row>
      </Table.Header>
      <Table.Body>
        {Array.from({ length: 20 }, (_, i) => (
          <Table.Row key={i}>
            <Table.RowHeader mono>
              <Group gap="xs" wrap={false}>
                <Avatar size="xs" />
                {`1.${20 - i}.0`}
              </Group>
            </Table.RowHeader>
            <Table.Cell align="end">{(1200 + i * 37).toLocaleString("en-US")}</Table.Cell>
          </Table.Row>
        ))}
      </Table.Body>
    </Table>
  ),
  play: async ({ canvas, canvasElement }) => {
    const region = await canvas.findByRole("region", { name: "Lorem ipsum, by size." });
    region.scrollTop = 200;
    const { top } = region.getBoundingClientRect();
    const first = canvas.getByRole("columnheader", { name: "Lorem" }).getBoundingClientRect();
    const second = canvas.getByRole("columnheader", { name: "Version" }).getBoundingClientRect();
    await expect(region.scrollTop).toBe(200);
    await expect(first.top).toBeGreaterThanOrEqual(top);
    await expect(first.top).toBeLessThan(top + 2);
    await expect(second.top).toBeGreaterThanOrEqual(first.bottom - 1);
    await expect(canvas.getByRole("button", { name: "Size" })).toBeVisible();

    // What's in the rows passes under the header, an avatar included.
    const row = canvas.getByRole("rowheader", { name: "1.18.0" });
    region.scrollTop += row.getBoundingClientRect().top - second.top;
    const avatar = row.querySelector("span")?.getBoundingClientRect();
    const over = canvasElement.ownerDocument.elementFromPoint(
      (avatar?.left ?? 0) + (avatar?.width ?? 0) / 2,
      (avatar?.top ?? 0) + (avatar?.height ?? 0) / 2,
    );
    await expect(over?.closest("thead")).toBeInstanceOf(HTMLElement);
  },
};

/** Named by a heading, whatever its `aria-label`. */
export const LabelledBy: Story = {
  tags: ["!dev"],
  parameters: { chromatic: { disableSnapshot: true } },
  args: { maxHeight: "8rem", "aria-label": "", "aria-labelledby": "lorem-title" },
  decorators: [
    (Story) => (
      <Stack>
        <Heading id="lorem-title">Lorem ipsum</Heading>
        <Story />
      </Stack>
    ),
  ],
  play: async ({ canvas }) => {
    await expect(await canvas.findByRole("region", { name: "Lorem ipsum" })).toHaveAttribute(
      "tabindex",
      "0",
    );
  },
};
