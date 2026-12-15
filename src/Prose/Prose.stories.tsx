import type { Meta, StoryObj } from "@storybook/react-vite";
import { expect } from "storybook/test";

import InstallCTA from "../InstallCTA";
import { InstallTarget } from "../install-target";
import { withInertLinks, withWidth } from "../stories";
import Prose from "./";

const meta = {
  title: "Components/Prose",
  component: Prose,
  tags: ["!autodocs"],
} satisfies Meta<typeof Prose>;

export default meta;
type Story = StoryObj<typeof meta>;

/** A docs page, at `md`: headings that link to themselves, lists, a table. */
export const DocsPage: Story = {
  decorators: [withWidth("44rem"), withInertLinks],
  args: { size: "md" },
  render: (args) => (
    <Prose {...args}>
      <Prose.P>
        Determinate Nix is Determinate Systems' validated and secure downstream
        distribution of{" "}
        <Prose.Link href="https://nixos.org" target="_blank">
          Nix
        </Prose.Link>
        . It comes with{" "}
        <Prose.Link href="https://docs.determinate.systems/determinate-nix/determinate-nixd">
          <Prose.Strong>Determinate Nixd</Prose.Strong>
        </Prose.Link>
        , a daemon that manages your installation, and with{" "}
        <Prose.Code>flake-schemas</Prose.Code> enabled.
      </Prose.P>
      <Prose.H2 id="install">Install Determinate Nix</Prose.H2>
      <Prose.P>
        Run the{" "}
        <Prose.Link href="https://docs.determinate.systems/getting-started/individuals">
          installer
        </Prose.Link>
        , then open a new terminal so that <Prose.Code>nix</Prose.Code> is on
        your path. On NixOS, follow the{" "}
        <Prose.Link href="https://docs.determinate.systems/guides/nixos-installation">
          NixOS installation guide
        </Prose.Link>{" "}
        instead.
      </Prose.P>
      <Prose.Pre>
        <code>
          {
            "curl -fsSL https://install.determinate.systems/nix | sh -s -- install\n"
          }
        </code>
      </Prose.Pre>
      <Prose.H3 id="verify">Verify the installation</Prose.H3>
      <Prose.P>Check three things:</Prose.P>
      <Prose.List ordered>
        <Prose.Item>
          <Prose.Code>nix --version</Prose.Code> names Determinate Nix.
        </Prose.Item>
        <Prose.Item>
          <Prose.Code>determinate-nixd status</Prose.Code> shows the daemon
          running.
        </Prose.Item>
        <Prose.Item>
          <Prose.Link href="https://zero-to-nix.com/concepts/flakes">
            Flakes
          </Prose.Link>{" "}
          work without any extra settings:
          <Prose.List>
            <Prose.Item>
              <Prose.Code>nix flake show</Prose.Code> lists a flake's outputs.
            </Prose.Item>
            <Prose.Item>
              <Prose.Code>nix run</Prose.Code> runs one.
            </Prose.Item>
          </Prose.List>
        </Prose.Item>
      </Prose.List>
      <Prose.H3 id="commands">Commands to try</Prose.H3>
      <Prose.Table>
        <thead>
          <tr>
            <Prose.Th>Command</Prose.Th>
            <Prose.Th>What it does</Prose.Th>
          </tr>
        </thead>
        <tbody>
          <tr>
            <Prose.Td>
              <Prose.Code>nix flake show</Prose.Code>
            </Prose.Td>
            <Prose.Td>Lists a flake's outputs</Prose.Td>
          </tr>
          <tr>
            <Prose.Td>
              <Prose.Code>nix develop</Prose.Code>
            </Prose.Td>
            <Prose.Td>Enters a flake's development shell</Prose.Td>
          </tr>
        </tbody>
      </Prose.Table>
      <Prose.Blockquote>
        <Prose.P>
          Press <Prose.Kbd>Ctrl</Prose.Kbd> <Prose.Kbd>C</Prose.Kbd> to stop a
          build at any point; nothing is left half-written in the store.
        </Prose.P>
      </Prose.Blockquote>
      <Prose.H4 id="uninstall">Uninstalling</Prose.H4>
      <Prose.P>
        Run <Prose.Code>/nix/nix-installer uninstall</Prose.Code>. It undoes
        every change the installer made.
      </Prose.P>
    </Prose>
  ),
  play: async ({ canvas }) => {
    const heading = canvas.getByRole("heading", {
      level: 2,
      name: "Install Determinate Nix",
    });
    await expect(heading).toHaveAttribute("id", "install");
    // The "#" links to it, out of the way of screen readers and the keyboard.
    const anchor = heading.querySelector("a");
    await expect(anchor).toHaveAttribute("href", "#install");
    await expect(anchor).toHaveAttribute("aria-hidden", "true");
    await expect(anchor).toHaveAttribute("tabindex", "-1");
  },
};

/** A block that isn't prose, here `InstallCTA`, in the flow of a page. */
export const WithInstallCTA: Story = {
  decorators: [withWidth("44rem")],
  args: { size: "md" },
  render: (args) => (
    <Prose {...args}>
      <Prose.H2 id="get-started">Get started</Prose.H2>
      <Prose.P>
        Install Determinate Nix with one command. The installer works on macOS,
        Linux and WSL, and it can undo everything it does.
      </Prose.P>
      <Prose.Block>
        <InstallCTA initialTarget={InstallTarget.MacOS} />
      </Prose.Block>
      <Prose.P>
        Once it's done, open a new terminal and run{" "}
        <Prose.Code>nix --version</Prose.Code>.
      </Prose.P>
    </Prose>
  ),
  play: async ({ canvas }) => {
    await expect(canvas.getByRole("tablist")).toBeVisible();
  },
};

/**
 * Footnotes, as remark-gfm writes them: numbered references, and the notes
 * under a rule at the end, with links back.
 */
export const Footnotes: Story = {
  decorators: [withWidth("44rem")],
  args: { size: "md" },
  render: (args) => (
    <Prose {...args}>
      <Prose.P>
        Flakes were introduced as an experimental feature
        <Prose.Sup>
          <Prose.Link
            href="#user-content-fn-1"
            id="user-content-fnref-1"
            data-footnote-ref=""
            aria-describedby="footnote-label"
          >
            1
          </Prose.Link>
        </Prose.Sup>{" "}
        and have been widely adopted since
        <Prose.Sup>
          <Prose.Link
            href="#user-content-fn-2"
            id="user-content-fnref-2"
            data-footnote-ref=""
            aria-describedby="footnote-label"
          >
            2
          </Prose.Link>
        </Prose.Sup>
        .
      </Prose.P>
      <Prose.Section data-footnotes="" className="footnotes">
        <Prose.H2 className="sr-only" id="footnote-label">
          Footnotes
        </Prose.H2>
        <Prose.List ordered>
          <Prose.Item id="user-content-fn-1">
            <Prose.P>
              In Nix 2.4.{" "}
              <Prose.Link
                href="#user-content-fnref-1"
                data-footnote-backref=""
                aria-label="Back to reference 1"
              >
                ↩
              </Prose.Link>
            </Prose.P>
          </Prose.Item>
          <Prose.Item id="user-content-fn-2">
            <Prose.P>
              Determinate Nix enables them by default.{" "}
              <Prose.Link
                href="#user-content-fnref-2"
                data-footnote-backref=""
                aria-label="Back to reference 2"
              >
                ↩
              </Prose.Link>
            </Prose.P>
          </Prose.Item>
        </Prose.List>
      </Prose.Section>
    </Prose>
  ),
  play: async ({ canvas, canvasElement }) => {
    const reference = canvas.getByRole("link", { name: "1" });
    await expect(reference).toHaveAttribute("href", "#user-content-fn-1");
    await expect(reference).toHaveAttribute("id", "user-content-fnref-1");
    await expect(reference).toHaveAccessibleDescription("Footnotes");
    // The heading is for screen readers, and isn't a link to itself.
    const label = canvas.getByRole("heading", { name: "Footnotes" });
    await expect(label.querySelector("a")).toBeNull();
    await expect(label.getBoundingClientRect().height).toBeLessThanOrEqual(1);
    await expect(
      canvasElement.querySelector("#user-content-fn-1"),
    ).toHaveTextContent("In Nix 2.4.");
    await expect(
      canvas.getByRole("link", { name: "Back to reference 2" }),
    ).toHaveAttribute("href", "#user-content-fnref-2");
  },
};

/**
 * A link that opens a new tab, as rehype-external-links marks one: an
 * arrow, and a word to screen readers.
 */
export const ExternalLinks: Story = {
  decorators: [withWidth("44rem")],
  args: { size: "md" },
  render: (args) => (
    <Prose {...args}>
      <Prose.P>
        Read the{" "}
        <Prose.Link href="https://nix.dev" target="_blank">
          Nix documentation
        </Prose.Link>{" "}
        for the language, or <Prose.Link href="#">our guides</Prose.Link> for
        Determinate Nix.
      </Prose.P>
    </Prose>
  ),
  play: async ({ canvas }) => {
    const external = canvas.getByRole("link", {
      name: "Nix documentation (opens in a new tab)",
    });
    await expect(external).toHaveAttribute("rel", "noopener noreferrer");
    await expect(external.querySelector("svg")).not.toBeNull();
    await expect(
      canvas.getByRole("link", { name: "our guides" }).querySelector("svg"),
    ).toBeNull();
  },
};

/** A blog post: `md` on a narrow screen, `lg` from the `lg` breakpoint up. */
export const BlogPost: Story = {
  decorators: [withWidth("56rem")],
  args: { size: { base: "md", lg: "lg" } },
  play: async ({ canvas }) => {
    const text = canvas.getByText(/pins every one of its inputs/);
    const wide = window.matchMedia("(min-width: 64rem)").matches;
    await expect(getComputedStyle(text).fontSize).toBe(wide ? "20px" : "16px");
  },
  render: (args) => (
    <Prose {...args}>
      <Prose.P>
        A flake pins every one of its inputs in{" "}
        <Prose.Code>flake.lock</Prose.Code>, so anyone who builds it gets the
        same result. Publishing it to <Prose.Link href="#">FlakeHub</Prose.Link>{" "}
        adds semantic versions on top, so you can follow a release line rather
        than a commit.
      </Prose.P>
      <Prose.H2 id="why">Why versions</Prose.H2>
      <Prose.P>
        A commit says <em>exactly this</em>; a version range says{" "}
        <em>anything compatible</em>. Most of the time, the second is what you
        mean.
      </Prose.P>
      <Prose.Blockquote attribution="From this post">
        <Prose.P>
          A commit says exactly this; a version range says anything compatible.
        </Prose.P>
      </Prose.Blockquote>
      <Prose.H2 id="how">How to start</Prose.H2>
      <Prose.P>Three steps:</Prose.P>
      <Prose.List>
        <Prose.Item>log in to FlakeHub with GitHub;</Prose.Item>
        <Prose.Item>add the publishing action to your repository;</Prose.Item>
        <Prose.Item>push a tag.</Prose.Item>
      </Prose.List>
      <Prose.Rule />
      <Prose.P>
        Questions? Reach us at{" "}
        <Prose.Link href="mailto:hello@determinate.systems">
          hello@determinate.systems
        </Prose.Link>
        .
      </Prose.P>
    </Prose>
  ),
};

/** A README, at `sm`, as FlakeHub shows a flake's: it starts with an `h1`. */
export const Readme: Story = {
  decorators: [withWidth("48rem")],
  args: { size: "sm" },
  render: (args) => (
    <Prose {...args}>
      <Prose.H1 id="readme-flake-checker">Nix Flake Checker</Prose.H1>
      <Prose.P>
        A health check for your <Prose.Code>flake.lock</Prose.Code>: it warns
        when your Nixpkgs is old, isn't from an official branch, or isn't from
        the <Prose.Code>NixOS</Prose.Code> organization.
      </Prose.P>
      <Prose.H2 id="readme-usage">Usage</Prose.H2>
      <Prose.Pre>
        <code>{"nix run github:DeterminateSystems/flake-checker\n"}</code>
      </Prose.Pre>
      <Prose.H3 id="readme-options">Options</Prose.H3>
      <Prose.List>
        <Prose.Item>
          <Prose.Code>--check-outdated</Prose.Code>: warn about an old Nixpkgs.
        </Prose.Item>
        <Prose.Item>
          <Prose.Code>--fail-mode</Prose.Code>: exit non-zero on any warning.
        </Prose.Item>
      </Prose.List>
      <Prose.H2 id="readme-license">License</Prose.H2>
      <Prose.P>
        <Prose.Link href="#">Apache 2.0</Prose.Link>.
      </Prose.P>
    </Prose>
  ),
};
