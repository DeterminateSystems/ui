import type { Meta, StoryObj } from "@storybook/react-vite";
import { useState } from "react";
import { expect, fn, userEvent, waitFor, within } from "storybook/test";

import { phoneModes } from "../../.storybook/modes";
import Group from "../Group";
import { LinkProvider, type RouterLinkProps } from "../Link";
import { withHeight, withWidth } from "../stories";
import Pagination from "./";

const meta = {
  title: "Molecules/Pagination",
  component: Pagination,
  args: { page: 4, total: 430, perPage: 50 },
  decorators: [withWidth("48rem")],
  render: function Render(args) {
    const [page, setPage] = useState(args.page);

    return (
      <Pagination
        {...args}
        page={page}
        href={(n) => `#page-${n}`}
        onPageChange={(n, event) => {
          event.preventDefault();
          setPage(n);
        }}
      />
    );
  },
} satisfies Meta<typeof Pagination>;

export default meta;
type Story = StoryObj<typeof meta>;

/**
 * Which rows are shown, then previous, the pages, and next. Each page is a
 * link, from `href`, so a page can be shared and rendered on the server.
 */
export const Default: Story = {
  // By previous and next, and the current page by `aria-current`, so the
  // test holds on a phone too, where the numbers give way to "4 / 9".
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);
    const current = () => canvasElement.querySelector('[aria-current="page"]');
    await expect(current()).toHaveTextContent("Page 4");
    await expect(canvas.getByText("151–200 of 430")).toBeVisible();

    await userEvent.click(canvas.getByRole("link", { name: "Next page" }));
    await expect(current()).toHaveTextContent("Page 5");
    await expect(canvas.getByText("201–250 of 430")).toBeVisible();

    for (const _ of [6, 7, 8, 9]) {
      await userEvent.click(canvas.getByRole("link", { name: "Next page" }));
    }
    await expect(current()).toHaveTextContent("Page 9");
    await expect(canvas.getByRole("button", { name: "Next page" })).toBeDisabled();
  },
};

/** On the first page, there's no previous. */
export const FirstPage: Story = {
  args: { page: 1 },
  play: async ({ canvasElement }) => {
    await expect(
      within(canvasElement).getByRole("button", { name: "Previous page" }),
    ).toBeDisabled();
  },
};

/** Many pages: the runs between the ends and the current page are left out. */
export const ManyPages: Story = {
  args: { page: 37, total: 3_612, perPage: 50 },
};

/** Few pages: every one shows. */
export const FewPages: Story = {
  args: { page: 2, total: 120, perPage: 25 },
};

/** Without `href`, the pages are buttons, for a list that pages in place. */
export const Buttons: Story = {
  parameters: { chromatic: { disableSnapshot: true } },
  args: { onPageChange: fn() },
  render: function Render(args) {
    const [page, setPage] = useState(args.page);

    return (
      <Pagination
        {...args}
        page={page}
        onPageChange={(n, event) => {
          args.onPageChange?.(n, event);
          setPage(n);
        }}
      />
    );
  },
  play: async ({ args, canvasElement }) => {
    const canvas = within(canvasElement);
    await expect(canvas.queryByRole("link")).toBeNull();
    await userEvent.click(canvas.getByRole("button", { name: "Next page" }));
    await expect(args.onPageChange).toHaveBeenCalledWith(5, expect.anything());
    await expect(canvasElement.querySelector('[aria-current="page"]')).toHaveTextContent("Page 5");
  },
};

/** With the parts laid out by hand: the range and a choice of how many to a page. */
export const PerPage: Story = {
  render: function Render(args) {
    const [page, setPage] = useState(args.page);
    const [perPage, setPerPage] = useState(50);

    return (
      <Pagination
        page={page}
        total={430}
        perPage={perPage}
        href={(n) => `#page-${n}`}
        onPageChange={(n, event) => {
          event.preventDefault();
          setPage(n);
        }}
      >
        <Pagination.Range>lorem ipsum</Pagination.Range>
        <Group gap="lg">
          <Pagination.PerPage
            options={[25, 50, 100, 200]}
            onChange={(n) => {
              setPerPage(n);
              setPage(1);
            }}
          />
          <Group gap="xs" wrap={false}>
            <Pagination.Previous />
            <Pagination.Pages />
            <Pagination.Next />
          </Group>
        </Group>
      </Pagination>
    );
  },
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);
    const body = within(canvasElement.ownerDocument.body);
    // By keyboard, as a keyboard user would, once the list has focus.
    canvas.getByRole("combobox", { name: "Per page" }).focus();
    await userEvent.keyboard("{Enter}");
    const current = await body.findByRole("option", { name: "50" });
    await waitFor(async () => {
      await expect(current).toHaveFocus();
    });
    await expect(body.getByRole("listbox", { name: "Per page" })).toBeVisible();
    await userEvent.keyboard("{ArrowDown}{Enter}");
    await expect(canvas.getByRole("combobox", { name: "Per page" })).toHaveTextContent("100");
    await expect(canvas.getByText("1–100 of 430 lorem ipsum")).toBeVisible();
    await expect(canvasElement.querySelector('[aria-current="page"]')).toHaveTextContent("Page 1");
  },
};

/** The per-page choice, already open. */
export const PerPageOpen: Story = {
  ...PerPage,
  name: "Per page, open",
  tags: ["!autodocs"],
  decorators: [withHeight("16rem")],
  play: async ({ canvas, canvasElement, userEvent }) => {
    const body = within(canvasElement.ownerDocument.body);
    canvas.getByRole("combobox", { name: "Per page" }).focus();
    await userEvent.keyboard("{Enter}");
    await waitFor(async () =>
      expect(body.getByRole("listbox", { name: "Per page" })).toBeVisible(),
    );
  },
};

/** Pages alone, when the rows aren't counted. */
export const PagesOnly: Story = {
  render: function Render() {
    const [page, setPage] = useState(3);

    return (
      <Pagination
        page={page}
        pages={12}
        href={(n) => `#page-${n}`}
        onPageChange={(n, event) => {
          event.preventDefault();
          setPage(n);
        }}
      />
    );
  },
};

/** No rows: one page, and nowhere to go. */
export const Empty: Story = {
  args: { page: 1, total: 0 },
};

/** On a phone, the numbers give way to "4 / 9". */
export const Narrow: Story = {
  globals: { viewport: { value: "mobile1" } },
  parameters: { chromatic: { modes: phoneModes } },
  play: async ({ canvasElement }) => {
    await expect(within(canvasElement).getByText("4 / 9")).toBeVisible();
  },
};

const routes = ["/lorem", "/ipsum", "/dolor"].map((path) => ({ path }));

const RouterLink = ({ href, children, ...props }: RouterLinkProps) => (
  <a {...props} href={href} data-routed>
    {children}
  </a>
);

/** Asks for no address past either end, and links through the site's router. */
export const Addresses: Story = {
  tags: ["!dev"],
  parameters: { chromatic: { disableSnapshot: true } },
  render: () => (
    <LinkProvider component={RouterLink}>
      <Pagination aria-label="First" page={1} pages={3} href={(n) => routes[n - 1].path} />
      <Pagination aria-label="Last" page={3} pages={3} href={(n) => routes[n - 1].path} />
    </LinkProvider>
  ),
  play: async ({ canvas, canvasElement }) => {
    const first = within(canvas.getByRole("navigation", { name: "First" }));
    const last = within(canvas.getByRole("navigation", { name: "Last" }));
    await expect(first.getByRole("button", { name: "Previous page" })).toBeDisabled();
    await expect(first.getByRole("link", { name: "Next page" })).toHaveAttribute("href", "/ipsum");
    await expect(last.getByRole("button", { name: "Next page" })).toBeDisabled();
    await expect(canvasElement.querySelectorAll("a:not([data-routed])")).toHaveLength(0);
  },
};
