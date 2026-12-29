import type { Meta, StoryObj } from "@storybook/react-vite";
import { expect, userEvent } from "storybook/test";

import Stack from "../Stack";
import { Text, withInertLinks } from "../stories";
import Link, { isSiblingHost, LinkProvider, type RouterLinkProps } from "./";

const meta = {
  title: "Atoms/Link",
  component: Link,
  decorators: [withInertLinks],
  args: { href: "/lorem", children: "dolor sit amet" },
} satisfies Meta<typeof Link>;

export default meta;
type Story = StoryObj<typeof meta>;

/** In a sentence, in the text's color and underlined. */
export const Default: Story = {
  render: (args) => (
    <Text>
      Lorem ipsum, then <Link {...args} /> consectetur adipiscing elit.
    </Text>
  ),
};

/** Underlined only when pointed at: for a list of links, never a link in a sentence. */
export const UnderlineOnHover: Story = {
  args: { underline: "hover" },
  render: (args) => (
    <Stack as="ul" gap="xs">
      <li>
        <Link {...args} href="/lorem">
          Lorem
        </Link>
      </li>
      <li>
        <Link {...args} href="/ipsum">
          Ipsum
        </Link>
      </li>
      <li>
        <Link {...args} href="/dolor">
          Dolor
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
    children: "dolor sit amet",
  },
  render: (args) => (
    <Text>
      Lorem ipsum <Link {...args} />.
    </Text>
  ),
  play: async ({ canvas }) => {
    const link = canvas.getByRole("link", {
      name: "dolor sit amet (opens in a new tab)",
    });
    await expect(link).toHaveAttribute("rel", "noopener noreferrer");
  },
};

/**
 * To another Determinate site: a click carries the visitor's PostHog id, then the link is clean
 * again.
 */
export const SiblingSite: Story = {
  args: {
    href: "https://docs.determinate.systems/guides/flakehub-cache",
    children: "Lorem ipsum dolor",
  },
  render: (args) => (
    <LinkProvider visitorId={() => "visitor-123"}>
      <Stack gap="sm">
        <Text>
          <Link {...args} />
        </Text>
        <Text>
          <Link href="https://github.com/DeterminateSystems/nix-installer">
            Sit amet consectetur
          </Link>
        </Text>
      </Stack>
    </LinkProvider>
  ),
  play: async ({ canvas }) => {
    const sibling = canvas.getByRole("link", { name: "Lorem ipsum dolor" });
    await userEvent.click(sibling);
    await expect(sibling.getAttribute("href")).toBe(
      "https://docs.determinate.systems/guides/flakehub-cache?phid=visitor-123",
    );
    await userEvent.click(sibling);
    await new Promise((done) => {
      setTimeout(done, 600);
    });
    await expect(sibling).toHaveAttribute(
      "href",
      "https://docs.determinate.systems/guides/flakehub-cache",
    );

    await new Promise((done) => {
      setTimeout(done, 600);
    });
    await userEvent.pointer({ keys: "[MouseMiddle]", target: sibling });
    await expect(sibling.getAttribute("href")).toBe(
      "https://docs.determinate.systems/guides/flakehub-cache?phid=visitor-123",
    );

    await expect(isSiblingHost("flakehub.com")).toBe(true);
    await expect(isSiblingHost("status.determinate.systems")).toBe(false);
    await expect(isSiblingHost("notflakehub.com")).toBe(false);

    const other = canvas.getByRole("link", { name: "Sit amet consectetur" });
    await userEvent.click(other);
    await expect(other).toHaveAttribute(
      "href",
      "https://github.com/DeterminateSystems/nix-installer",
    );
  },
};

/** A link whose `href` changes between two quick clicks keeps the new one. */
export const HrefChanged: Story = {
  ...SiblingSite,
  tags: ["!dev", "!autodocs"],
  parameters: { chromatic: { disableSnapshot: true } },
  play: async ({ canvas }) => {
    const link = canvas.getByRole("link", { name: "Lorem ipsum dolor" });
    await userEvent.click(link);
    link.setAttribute("href", "https://flakehub.com/flakes");
    await userEvent.click(link);
    await expect(link).toHaveAttribute("href", "https://flakehub.com/flakes?phid=visitor-123");
    await new Promise((done) => {
      setTimeout(done, 600);
    });
    await expect(link).toHaveAttribute("href", "https://flakehub.com/flakes");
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
          <Link href="/lorem">Lorem ipsum</Link>
        </Text>
        <Text>
          <Link href="https://nixos.org">Dolor sit</Link>
        </Text>
      </Stack>
    </LinkProvider>
  ),
  play: async ({ canvas }) => {
    await expect(canvas.getByRole("link", { name: "Lorem ipsum" })).toHaveAttribute("data-router");
    await expect(canvas.getByRole("link", { name: "Dolor sit" })).not.toHaveAttribute(
      "data-router",
    );
  },
};

/** A site's own list of sibling hosts, in place of `SIBLING_HOSTS`. */
export const CustomSiblingHosts: Story = {
  render: () => (
    <LinkProvider visitorId={() => "visitor-123"} siblingHosts={["nixos.org", "!status.nixos.org"]}>
      <Stack gap="sm">
        <Text>
          <Link href="https://nixos.org/download">Lorem ipsum</Link>
        </Text>
        <Text>
          <Link href="https://docs.determinate.systems/">Dolor sit amet</Link>
        </Text>
        <Text>
          <Link href="https://status.nixos.org/">Consectetur elit</Link>
        </Text>
      </Stack>
    </LinkProvider>
  ),
  play: async ({ canvas }) => {
    const listed = canvas.getByRole("link", { name: "Lorem ipsum" });
    await userEvent.click(listed);
    await expect(listed.getAttribute("href")).toBe("https://nixos.org/download?phid=visitor-123");
    const unlisted = canvas.getByRole("link", { name: "Dolor sit amet" });
    await userEvent.click(unlisted);
    await expect(unlisted).toHaveAttribute("href", "https://docs.determinate.systems/");
    const leftOut = canvas.getByRole("link", { name: "Consectetur elit" });
    await userEvent.click(leftOut);
    await expect(leftOut).toHaveAttribute("href", "https://status.nixos.org/");
  },
};
