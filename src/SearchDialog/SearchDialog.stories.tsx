import type { Meta, StoryObj } from "@storybook/react-vite";
import { useEffect, useRef, useState } from "react";
import { HiDocumentText, HiClock, HiHashtag, HiMagnifyingGlass } from "react-icons/hi2";
import { expect, screen, userEvent, waitFor, within } from "storybook/test";

import Badge from "../Badge";
import Button from "../Button";
import Combobox from "../Combobox";
import Kbd from "../Kbd";
import SearchDialog from "./";

const meta = {
  title: "Organisms/SearchDialog",
  component: SearchDialog,
  tags: ["!autodocs"],
  args: { label: "", children: null },
  parameters: { controls: { disable: true } },
} satisfies Meta<typeof SearchDialog>;

export default meta;
type Story = StoryObj<typeof meta>;

const pages = [
  {
    href: "/lorem",
    title: "Lorem ipsum",
    sections: [
      { href: "/lorem#dolor", title: "Dolor sit amet" },
      { href: "/lorem#consectetur", title: "Consectetur adipiscing" },
    ],
  },
  {
    href: "/lorem-sed",
    title: "Lorem sed do eiusmod",
    sections: [{ href: "/lorem-sed#tempor", title: "Tempor incididunt" }],
  },
  {
    href: "/ut-enim",
    title: "Ut enim",
    sections: [
      { href: "/ut-enim#minim", title: "Ad minim veniam" },
      { href: "/ut-enim#nostrud", title: "Quis nostrud" },
    ],
  },
];

/** Before you type: recent and suggested pages. ⌘ K, Ctrl K, or `/` opens it. */
export const Empty: Story = {
  render: () => (
    <SearchDialog
      label="Lorem ipsum"
      defaultOpen
      trigger={
        <Button variant="outline" size="sm" icon={<HiMagnifyingGlass aria-hidden="true" />}>
          Search{" "}
          <Kbd.Group>
            <Kbd name="command" />
            <Kbd>K</Kbd>
          </Kbd.Group>
        </Button>
      }
    >
      <Combobox>
        <Combobox.Input label="Lorem ipsum" placeholder="Lorem ipsum…" closeHint />
        <Combobox.List>
          <Combobox.Group label="Dolor sit">
            <Combobox.Item href="/ut-enim" title="Ut enim" icon={HiClock} />
            <Combobox.Item href="/lorem" title="Lorem ipsum" icon={HiClock} />
          </Combobox.Group>
          <Combobox.Group label="Amet">
            <Combobox.Item
              href="/exercitation"
              title="Exercitation ullamco"
              description="Laboris nisi ut aliquip ex ea commodo"
              icon={HiDocumentText}
            />
            <Combobox.Item
              href="/duis"
              title="Duis aute"
              description="Irure dolor in reprehenderit"
              icon={HiDocumentText}
            />
          </Combobox.Group>
        </Combobox.List>
        <Combobox.Footer
          hints={[
            [
              <Kbd.Group key="move">
                <Kbd name="up" />
                <Kbd name="down" />
              </Kbd.Group>,
              "to move",
            ],
            [<Kbd key="open" name="enter" />, "to open"],
            [<Kbd key="close" name="escape" />, "to close"],
          ]}
        />
      </Combobox>
    </SearchDialog>
  ),
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);
    const body = within(canvasElement.ownerDocument.body);
    let dialog = await body.findByRole("dialog", { name: "Lorem ipsum" });
    await waitFor(async () => expect(within(dialog).getByRole("combobox")).toHaveFocus());
    await expect(within(dialog).getByRole("group", { name: "Dolor sit" })).toBeVisible();

    await userEvent.keyboard("{Escape}");
    await waitFor(async () => expect(dialog).not.toBeInTheDocument());
    await expect(canvas.getByRole("button", { name: /Search/ })).toBeVisible();

    await userEvent.keyboard("{Meta>}k{/Meta}");
    dialog = await body.findByRole("dialog", { name: "Lorem ipsum" });
    await waitFor(async () => expect(within(dialog).getByRole("combobox")).toHaveFocus());
    await waitFor(async () =>
      expect(within(dialog).getByRole("group", { name: "Dolor sit" })).toBeVisible(),
    );
  },
};

/**
 * Recent pages can go: one with the × on its row, or Delete or
 * Shift+Backspace on the highlighted one, and all of them with Clear.
 */
export const Recent: Story = {
  render: function Render() {
    const [recent, setRecent] = useState([
      { href: "/ut-enim", title: "Ut enim" },
      { href: "/lorem", title: "Lorem ipsum" },
      { href: "/duis", title: "Duis aute" },
    ]);

    return (
      <SearchDialog label="Lorem ipsum" defaultOpen>
        <Combobox>
          <Combobox.Input label="Lorem ipsum" placeholder="Lorem ipsum…" />
          <Combobox.List empty="Nothing recent">
            {recent.length > 0 ? (
              <Combobox.Group
                label="Dolor sit"
                action={
                  <Combobox.GroupAction onClick={() => setRecent([])}>Clear</Combobox.GroupAction>
                }
              >
                {recent.map((page) => (
                  <Combobox.Item
                    key={page.href}
                    href={page.href}
                    value={page.href}
                    title={page.title}
                    icon={HiClock}
                    onRemove={() =>
                      setRecent((pages) => pages.filter(({ href }) => href !== page.href))
                    }
                  />
                ))}
              </Combobox.Group>
            ) : null}
          </Combobox.List>
          <Combobox.Footer />
        </Combobox>
      </SearchDialog>
    );
  },
  play: async ({ canvasElement }) => {
    const body = within(canvasElement.ownerDocument.body);
    const dialog = await body.findByRole("dialog", { name: "Lorem ipsum" });
    await waitFor(async () => expect(within(dialog).getByRole("combobox")).toHaveFocus());
    await waitFor(async () => expect(within(dialog).getAllByRole("option")).toHaveLength(3));

    await userEvent.keyboard("{ArrowDown}{Delete}");
    await waitFor(async () => expect(within(dialog).getAllByRole("option")).toHaveLength(2));
    await waitFor(async () => {
      const active = within(dialog).getByRole("combobox").getAttribute("aria-activedescendant");
      await expect(active === null || dialog.ownerDocument.getElementById(active) !== null).toBe(
        true,
      );
    });

    await userEvent.click(within(dialog).getByRole("button", { name: "Remove Duis aute" }));
    await waitFor(async () => expect(within(dialog).getAllByRole("option")).toHaveLength(1));

    await userEvent.click(within(dialog).getByRole("button", { name: "Clear" }));
    await expect(await within(dialog).findByText("Nothing recent")).toBeVisible();
    await waitFor(async () =>
      expect(within(dialog).getByRole("combobox")).not.toHaveAttribute("aria-activedescendant"),
    );
  },
};

/** Pages and their sections, as the results come in. */
export const Results: Story = {
  render: () => {
    const [query, setQuery] = useState("lorem");
    const [results, setResults] = useState<typeof pages | null>(pages.slice(0, 2));
    const first = useRef(true);

    useEffect(() => {
      if (first.current) {
        first.current = false;
        return;
      }
      const words = query.trim().toLowerCase();
      if (words === "") {
        return setResults([]);
      }
      setResults(null);
      const timer = setTimeout(
        () =>
          setResults(
            pages.filter((page) =>
              [page.title, ...page.sections.map((section) => section.title)]
                .join(" ")
                .toLowerCase()
                .includes(words),
            ),
          ),
        300,
      );
      return () => clearTimeout(timer);
    }, [query]);

    return (
      <SearchDialog
        label="Lorem ipsum"
        defaultOpen
        trigger={
          <Button variant="outline" size="sm" icon={<HiMagnifyingGlass aria-hidden="true" />}>
            Search{" "}
            <Kbd.Group>
              <Kbd name="command" />
              <Kbd>K</Kbd>
            </Kbd.Group>
          </Button>
        }
      >
        <Combobox value={query} onValueChange={setQuery}>
          <Combobox.Input label="Lorem ipsum" placeholder="Lorem ipsum…" closeHint />
          <Combobox.List
            status={results === null ? "Searching…" : undefined}
            empty={query.trim() === "" ? undefined : `No results for “${query.trim()}”.`}
          >
            {(results ?? []).flatMap((page) => [
              <Combobox.Item
                key={page.href}
                href={page.href}
                title={page.title}
                icon={HiDocumentText}
              />,
              ...page.sections.map((section) => (
                <Combobox.Item
                  key={section.href}
                  href={section.href}
                  title={section.title}
                  description={page.title}
                  icon={HiHashtag}
                />
              )),
            ])}
          </Combobox.List>
          <Combobox.Footer
            hints={[
              [
                <Kbd.Group key="move">
                  <Kbd name="up" />
                  <Kbd name="down" />
                </Kbd.Group>,
                "to move",
              ],
              [<Kbd key="open" name="enter" />, "to open"],
              [<Kbd key="close" name="escape" />, "to close"],
            ]}
          />
        </Combobox>
      </SearchDialog>
    );
  },
  play: async ({ canvasElement }) => {
    const body = within(canvasElement.ownerDocument.body);
    const dialog = await body.findByRole("dialog", { name: "Lorem ipsum" });
    const input = within(dialog).getByRole("combobox");
    await expect(
      await within(dialog).findByRole("option", { name: /Dolor sit amet/ }),
    ).toHaveAttribute("href", "/lorem#dolor");

    await userEvent.clear(input);
    await userEvent.type(input, "enim");
    await expect(
      await within(dialog).findByRole("option", { name: /Ad minim veniam/ }),
    ).toBeVisible();
    await waitFor(async () => expect(input.getAttribute("aria-activedescendant")).toBeTruthy());

    await userEvent.clear(input);
    await userEvent.type(input, "zzz");
    await expect(await within(dialog).findByText("No results for “zzz”.")).toHaveAttribute(
      "role",
      "status",
    );

    await userEvent.clear(input);
    await userEvent.type(input, "lorem");
    await expect(
      await within(dialog).findByRole("option", { name: /Dolor sit amet/ }),
    ).toBeVisible();
  },
};

const records = [
  {
    id: "LOREM-0001",
    tone: "danger",
    badge: "lorem",
    summary: "Lorem ipsum dolor sit amet",
  },
  {
    id: "LOREM-0002",
    tone: "warning",
    badge: "ipsum",
    summary: "Consectetur adipiscing elit",
  },
  {
    id: "LOREM-0003",
    tone: "info",
    badge: "dolor",
    summary: "Sed do eiusmod tempor",
  },
  {
    id: "LOREM-0004",
    tone: "neutral",
    badge: "sit",
    summary: "Incididunt ut labore",
  },
] as const;

/** Results filtered here as you type, each with a badge at the end. */
export const WithMeta: Story = {
  render: () => (
    <SearchDialog
      label="Dolor sit amet"
      defaultOpen
      trigger={
        <Button variant="outline" size="sm">
          Search
        </Button>
      }
    >
      <Combobox items={records.map((entry) => `${entry.id} ${entry.summary}`)}>
        <Combobox.Input label="Dolor sit amet" placeholder="Dolor sit amet…" closeHint />
        <Combobox.List empty="Nulla pariatur.">
          {(value) => {
            const entry = records.find((item) => value.startsWith(item.id))!;
            return (
              <Combobox.Item
                key={entry.id}
                href={`/v/${entry.id}`}
                value={value}
                title={entry.id}
                description={entry.summary}
                meta={
                  <Badge tone={entry.tone} size="sm">
                    {entry.badge}
                  </Badge>
                }
              />
            );
          }}
        </Combobox.List>
      </Combobox>
    </SearchDialog>
  ),
  play: async ({ canvasElement }) => {
    const body = within(canvasElement.ownerDocument.body);
    const dialog = await body.findByRole("dialog", {
      name: "Dolor sit amet",
    });
    const input = within(dialog).getByRole("combobox");

    await userEvent.type(input, "adipiscing");
    await waitFor(async () => expect(within(dialog).getAllByRole("option")).toHaveLength(1));
    await expect(within(dialog).getByRole("option", { name: /LOREM-0002/ })).toHaveAttribute(
      "href",
      "/v/LOREM-0002",
    );
  },
};

/** A list whose items come from a component of their own, and run out. */
const Suggestions = ({ titles }: { titles: string[] }) =>
  titles.map((title) => <Combobox.Item key={title} title={title} onRemove={() => {}} />);

/** A group left with no items shows and reads out `empty`, in place of its label. */
export const EmptyGroup: Story = {
  tags: ["!dev"],
  parameters: { chromatic: { disableSnapshot: true } },
  render: function Render() {
    const [titles, setTitles] = useState(["Ut enim"]);

    return (
      <SearchDialog label="Lorem ipsum" defaultOpen>
        <Combobox>
          <Combobox.Input label="Lorem ipsum" />
          <Combobox.List empty="Nothing recent">
            <Combobox.Group
              label="Dolor sit"
              action={
                <Combobox.GroupAction onClick={() => setTitles([])}>Clear</Combobox.GroupAction>
              }
            >
              <Suggestions titles={titles} />
            </Combobox.Group>
          </Combobox.List>
        </Combobox>
      </SearchDialog>
    );
  },
  play: async () => {
    const dialog = await screen.findByRole("dialog", { name: "Lorem ipsum" });
    await waitFor(async () => expect(within(dialog).getByRole("option")).toBeVisible());
    await expect(within(dialog).queryByText("Nothing recent")).toBeNull();

    await userEvent.click(within(dialog).getByRole("button", { name: "Clear" }));
    const message = await within(dialog).findByText("Nothing recent");
    await expect(message).toBeVisible();
    await expect(message).toHaveAttribute("role", "status");
    await expect(within(dialog).getByText("Dolor sit")).not.toBeVisible();
  },
};

/** Delete in the middle of the query edits it, and leaves the highlighted item alone. */
export const DeleteInQuery: Story = {
  tags: ["!dev"],
  parameters: { chromatic: { disableSnapshot: true } },
  render: function Render() {
    const [removed, setRemoved] = useState(false);

    return (
      <SearchDialog label="Lorem ipsum" defaultOpen>
        <Combobox>
          <Combobox.Input label="Lorem ipsum" />
          <Combobox.List empty="Nothing recent">
            {removed ? null : <Combobox.Item title="Ut enim" onRemove={() => setRemoved(true)} />}
          </Combobox.List>
        </Combobox>
      </SearchDialog>
    );
  },
  play: async () => {
    const dialog = await screen.findByRole("dialog", { name: "Lorem ipsum" });
    const input = within(dialog).getByRole("combobox");
    await userEvent.type(input, "ut");
    await waitFor(async () => expect(input).toHaveAttribute("aria-activedescendant"));

    await userEvent.keyboard("{Home}{Delete}");
    await expect(input).toHaveValue("t");
    await expect(within(dialog).getByRole("option")).toBeVisible();

    await userEvent.keyboard("{End}");
    await waitFor(async () => expect(input).toHaveAttribute("aria-activedescendant"));
    // The first change without the item already has the input pointing to nothing.
    const dangling = new Promise<string | null>((resolve) => {
      new MutationObserver((_records, observer) => {
        if (!within(dialog).queryByRole("option")) {
          observer.disconnect();
          resolve(input.getAttribute("aria-activedescendant"));
        }
      }).observe(dialog, { childList: true, subtree: true });
    });
    await userEvent.keyboard("{Delete}");
    await expect(await dangling).toBeNull();
    await expect(input).toHaveFocus();
  },
};

/** Whether the browser is left to act on the key. */
const pressCtrlK = (init?: KeyboardEventInit): boolean =>
  document.body.dispatchEvent(
    new KeyboardEvent("keydown", {
      key: "k",
      ctrlKey: true,
      bubbles: true,
      cancelable: true,
      ...init,
    }),
  );

/** A held shortcut opens it once, the browser's own are left alone, and Close closes it. */
export const ShortcutAndClose: Story = {
  tags: ["!dev"],
  parameters: { chromatic: { disableSnapshot: true } },
  render: () => (
    <SearchDialog label="Lorem ipsum">
      <Combobox>
        <Combobox.Input label="Lorem ipsum" />
        <Combobox.List empty="Nothing recent">{null}</Combobox.List>
      </Combobox>
    </SearchDialog>
  ),
  play: async () => {
    await expect(pressCtrlK({ shiftKey: true })).toBe(true);
    await expect(screen.queryByRole("dialog")).toBeNull();

    await expect(pressCtrlK()).toBe(false);
    const dialog = await screen.findByRole("dialog", { name: "Lorem ipsum" });
    await expect(pressCtrlK({ repeat: true })).toBe(false);
    await waitFor(async () => expect(within(dialog).getByRole("combobox")).toHaveFocus());
    await waitFor(async () => expect(dialog).toBeVisible());

    const close = within(dialog).getByRole("button", { name: "Close" });
    close.focus();
    await expect(getComputedStyle(close.parentElement!).clipPath).toBe("none");
    await userEvent.keyboard("{Enter}");
    await waitFor(async () => expect(dialog).not.toBeInTheDocument());
  },
};
