import type { Meta, StoryObj } from "@storybook/react-vite";
import { expect, userEvent } from "storybook/test";

import { Text, withInertLinks } from "../stories";
import Stack from "../Stack";
import Link, { LinkProvider, type RouterLinkProps } from "./";

const meta = {
  title: "Components/Link",
  component: Link,
  decorators: [withInertLinks],
  args: { href: "/flakes", children: "Browse flakes" },
} satisfies Meta<typeof Link>;

export default meta;
type Story = StoryObj<typeof meta>;

/** In a sentence, in the text's color and underlined. */
export const Default: Story = {
  render: (args) => (
    <Text>
      Publish once, then <Link {...args} /> to see it alongside the rest.
    </Text>
  ),
};

/** Underlined only when pointed at: for a list of links, never a link in a sentence. */
export const UnderlineOnHover: Story = {
  args: { underline: "hover" },
  render: (args) => (
    <Stack as="ul" gap="xs">
      <li>
        <Link {...args} href="/flakes">
          Flakes
        </Link>
      </li>
      <li>
        <Link {...args} href="/cache">
          Cache
        </Link>
      </li>
      <li>
        <Link {...args} href="/pricing">
          Pricing
        </Link>
      </li>
    </Stack>
  ),
};

/** Opens a new tab: an arrow, and a word to screen readers. Another site loses the referrer. */
export const NewTab: Story = {
  args: {
    href: "https://github.com/NixOS/nixpkgs",
    target: "_blank",
    children: "Nixpkgs",
  },
  render: (args) => (
    <Text>
      The packages come from <Link {...args} />.
    </Text>
  ),
  play: async ({ canvas }) => {
    const link = canvas.getByRole("link", {
      name: "Nixpkgs (opens in a new tab)",
    });
    await expect(link).toHaveAttribute("rel", "noopener noreferrer");
  },
};

/** To another Determinate site: a click carries the visitor's PostHog id, then the link is clean again. */
export const SiblingSite: Story = {
  args: {
    href: "https://docs.determinate.systems/guides/flakehub-cache",
    children: "Read the cache guide",
  },
  render: (args) => (
    <LinkProvider visitorId={() => "visitor-123"}>
      <Stack gap="sm">
        <Text>
          <Link {...args} />
        </Text>
        <Text>
          <Link href="https://github.com/DeterminateSystems/nix-installer">
            The installer's source
          </Link>
        </Text>
      </Stack>
    </LinkProvider>
  ),
  play: async ({ canvas }) => {
    const sibling = canvas.getByRole("link", { name: "Read the cache guide" });
    await userEvent.click(sibling);
    await expect(sibling.getAttribute("href")).toBe(
      "https://docs.determinate.systems/guides/flakehub-cache?phid=visitor-123",
    );
    await userEvent.click(sibling);
    await new Promise((done) => setTimeout(done, 600));
    await expect(sibling).toHaveAttribute(
      "href",
      "https://docs.determinate.systems/guides/flakehub-cache",
    );

    await new Promise((done) => setTimeout(done, 600));
    await userEvent.pointer({ keys: "[MouseMiddle]", target: sibling });
    await expect(sibling.getAttribute("href")).toBe(
      "https://docs.determinate.systems/guides/flakehub-cache?phid=visitor-123",
    );

    const other = canvas.getByRole("link", { name: "The installer's source" });
    await userEvent.click(other);
    await expect(other).toHaveAttribute(
      "href",
      "https://github.com/DeterminateSystems/nix-installer",
    );
  },
};

const RouterLink = ({ href, ...props }: RouterLinkProps) => (
  <a
    {...props}
    href={href}
    data-router=""
    onClick={(event) => {
      props.onClick?.(event);
      event.preventDefault();
    }}
  />
);

/** With a site's router: paths on the site go through its link, and other sites don't. */
export const WithRouter: Story = {
  render: () => (
    <LinkProvider component={RouterLink}>
      <Stack gap="sm">
        <Text>
          <Link href="/flakes">Browse flakes</Link>
        </Text>
        <Text>
          <Link href="https://nixos.org">NixOS</Link>
        </Text>
      </Stack>
    </LinkProvider>
  ),
  play: async ({ canvas }) => {
    await expect(
      canvas.getByRole("link", { name: "Browse flakes" }),
    ).toHaveAttribute("data-router");
    await expect(
      canvas.getByRole("link", { name: "NixOS" }),
    ).not.toHaveAttribute("data-router");
  },
};

/** A site's own list of sibling hosts, in place of `SIBLING_HOSTS`. */
export const CustomSiblingHosts: Story = {
  render: () => (
    <LinkProvider visitorId={() => "visitor-123"} siblingHosts={["nixos.org"]}>
      <Stack gap="sm">
        <Text>
          <Link href="https://nixos.org/download">Download NixOS</Link>
        </Text>
        <Text>
          <Link href="https://docs.determinate.systems/">Determinate docs</Link>
        </Text>
      </Stack>
    </LinkProvider>
  ),
  play: async ({ canvas }) => {
    const listed = canvas.getByRole("link", { name: "Download NixOS" });
    await userEvent.click(listed);
    await expect(listed.getAttribute("href")).toBe(
      "https://nixos.org/download?phid=visitor-123",
    );
    const unlisted = canvas.getByRole("link", { name: "Determinate docs" });
    await userEvent.click(unlisted);
    await expect(unlisted).toHaveAttribute(
      "href",
      "https://docs.determinate.systems/",
    );
  },
};
