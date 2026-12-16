import type { Meta, StoryObj } from "@storybook/react-vite";
import { useEffect, useState } from "react";
import {
  HiBookOpen,
  HiClock,
  HiHashtag,
  HiMagnifyingGlass,
} from "react-icons/hi2";
import { expect, userEvent, waitFor, within } from "storybook/test";

import Badge from "../Badge";
import Button from "../Button";
import Combobox from "../Combobox";
import Kbd from "../Kbd";
import SearchDialog from "./";

const meta = {
  title: "Components/SearchDialog",
  component: SearchDialog,
  tags: ["!autodocs"],
  args: { label: "", children: null },
  parameters: { controls: { disable: true } },
} satisfies Meta<typeof SearchDialog>;

export default meta;
type Story = StoryObj<typeof meta>;

const pages = [
  {
    href: "/flakehub/cache",
    title: "FlakeHub Cache",
    sections: [
      { href: "/flakehub/cache#push", title: "Pushing to the cache" },
      { href: "/flakehub/cache#pull", title: "Pulling from the cache" },
    ],
  },
  {
    href: "/guides/migrating-to-flakehub-cache",
    title: "Migrating to FlakeHub Cache",
    sections: [
      {
        href: "/guides/migrating-to-flakehub-cache#cachix",
        title: "From Cachix",
      },
    ],
  },
  {
    href: "/determinate-nix",
    title: "Determinate Nix",
    sections: [
      { href: "/determinate-nix#install", title: "Installing" },
      { href: "/determinate-nix#upgrade", title: "Upgrading" },
    ],
  },
];

/**
 * The docs' search: recent and suggested pages before you type, then pages
 * and their sections as the results come in. ⌘ K, Ctrl K, or `/` opens it.
 */
export const Docs: Story = {
  render: () => {
    const [query, setQuery] = useState("");
    const [results, setResults] = useState<typeof pages | null>([]);
    const [recent, setRecent] = useState([
      { href: "/determinate-nix", title: "Determinate Nix" },
      { href: "/flakehub/cache", title: "FlakeHub Cache" },
    ]);

    useEffect(() => {
      const words = query.trim().toLowerCase();
      if (words === "") return setResults([]);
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
        label="Search the docs"
        trigger={
          <Button
            variant="outline"
            size="sm"
            icon={<HiMagnifyingGlass aria-hidden="true" />}
          >
            Search <Kbd>⌘ K</Kbd>
          </Button>
        }
      >
        <Combobox value={query} onValueChange={setQuery}>
          <Combobox.Input
            label="Search the docs"
            placeholder="Search the docs…"
            closeHint
          />
          {query.trim() === "" ? (
            <Combobox.List>
              {recent.length > 0 ? (
                <Combobox.Group
                  label="Recently viewed"
                  action={
                    <Button
                      variant="ghost"
                      size="sm"
                      onClick={() => setRecent([])}
                    >
                      Clear
                    </Button>
                  }
                >
                  {recent.map((page) => (
                    <Combobox.Item
                      key={page.href}
                      href={page.href}
                      title={page.title}
                      icon={HiClock}
                    />
                  ))}
                </Combobox.Group>
              ) : null}
              <Combobox.Group label="Suggested">
                <Combobox.Item
                  href="/getting-started"
                  title="Getting started"
                  description="Install Determinate Nix and build your first flake"
                  icon={HiBookOpen}
                />
                <Combobox.Item
                  href="/flakehub"
                  title="FlakeHub"
                  description="Publish, discover, and cache flakes"
                  icon={HiBookOpen}
                />
              </Combobox.Group>
            </Combobox.List>
          ) : (
            <Combobox.List
              status={results === null ? "Searching…" : undefined}
              empty={`No results for “${query.trim()}”.`}
            >
              {(results ?? []).flatMap((page) => [
                <Combobox.Item
                  key={page.href}
                  href={page.href}
                  title={page.title}
                  icon={HiBookOpen}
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
          )}
          <Combobox.Footer
            hints={[
              ["↑ ↓", "to move"],
              ["↵", "to open"],
              ["Esc", "to close"],
            ]}
          />
        </Combobox>
      </SearchDialog>
    );
  },
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);
    const body = within(canvasElement.ownerDocument.body);
    const trigger = canvas.getByRole("button", { name: /Search/ });

    await userEvent.keyboard("{Meta>}k{/Meta}");
    const dialog = await body.findByRole("dialog", { name: "Search the docs" });
    const input = within(dialog).getByRole("combobox");
    await waitFor(() => expect(input).toHaveFocus());
    await waitFor(() =>
      expect(
        within(dialog).getByRole("group", { name: "Recently viewed" }),
      ).toBeVisible(),
    );

    await userEvent.type(input, "cache");
    await expect(
      await within(dialog).findByRole("option", {
        name: /Pushing to the cache/,
      }),
    ).toHaveAttribute("href", "/flakehub/cache#push");
    await waitFor(() =>
      expect(input.getAttribute("aria-activedescendant")).toBeTruthy(),
    );

    await userEvent.keyboard("{Escape}");
    await waitFor(() => expect(dialog).not.toBeInTheDocument());
    await expect(trigger).toBeVisible();
  },
};

const vulnerabilities = [
  {
    id: "CVE-2026-31337",
    severity: "critical",
    summary: "Heap overflow in libxml2's HTML parser",
  },
  {
    id: "CVE-2026-28810",
    severity: "high",
    summary: "OpenSSL accepts a malformed certificate chain",
  },
  {
    id: "CVE-2026-27144",
    severity: "medium",
    summary: "curl leaks credentials on a cross-origin redirect",
  },
  {
    id: "CVE-2026-20412",
    severity: "low",
    summary: "zlib reads past the end of a crafted stream",
  },
] as const;

const tones = {
  critical: "danger",
  high: "warning",
  medium: "info",
  low: "neutral",
} as const;

/**
 * Vulnerabilities, by id or words from the summary, filtered here as you
 * type, each with its severity at the end.
 */
export const Vulnerabilities: Story = {
  render: () => (
    <SearchDialog
      label="Search vulnerabilities"
      defaultOpen
      trigger={
        <Button variant="outline" size="sm">
          Search
        </Button>
      }
    >
      <Combobox
        items={vulnerabilities.map((entry) => `${entry.id} ${entry.summary}`)}
      >
        <Combobox.Input
          label="Vulnerability ID or summary"
          placeholder="Search vulnerabilities"
          closeHint
        />
        <Combobox.List empty="Nothing on the dashboard matches.">
          {(value) => {
            const entry = vulnerabilities.find((item) =>
              value.startsWith(item.id),
            )!;
            return (
              <Combobox.Item
                key={entry.id}
                href={`/v/${entry.id}`}
                value={value}
                title={entry.id}
                description={entry.summary}
                meta={
                  <Badge tone={tones[entry.severity]} size="sm">
                    {entry.severity}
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
      name: "Search vulnerabilities",
    });
    const input = within(dialog).getByRole("combobox");

    await userEvent.type(input, "openssl");
    await waitFor(() =>
      expect(within(dialog).getAllByRole("option")).toHaveLength(1),
    );
    await expect(
      within(dialog).getByRole("option", { name: /CVE-2026-28810/ }),
    ).toHaveAttribute("href", "/v/CVE-2026-28810");
  },
};
