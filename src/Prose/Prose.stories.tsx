import type { Meta, StoryObj } from "@storybook/react-vite";
import { expect } from "storybook/test";

import Callout from "../Callout";
import { InstallTarget } from "../install-target";
import InstallCTA from "../InstallCTA";
import { withInertLinks, withWidth } from "../stories";
import Prose from "./";

const meta = {
  title: "Organisms/Prose",
  component: Prose,
  tags: ["!autodocs"],
} satisfies Meta<typeof Prose>;

export default meta;
type Story = StoryObj<typeof meta>;

/** A long page, at `md`: headings that link to themselves, lists, a table. */
export const DocsPage: Story = {
  decorators: [withWidth("44rem"), withInertLinks],
  args: { size: "md" },
  render: (args) => (
    <Prose {...args}>
      <Prose.P>
        Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod{" "}
        <Prose.Link href="https://example.com" target="_blank">
          tempor
        </Prose.Link>
        . Ut enim ad minim veniam,{" "}
        <Prose.Link href="/lorem/ipsum">
          <Prose.Strong>quis nostrud</Prose.Strong>
        </Prose.Link>
        , exercitation ullamco laboris nisi ut aliquip <Prose.Code>ex-ea-commodo</Prose.Code>{" "}
        consequat.
      </Prose.P>
      <Prose.H2 id="install">Lorem ipsum dolor</Prose.H2>
      <Prose.P>
        Duis aute irure dolor in <Prose.Link href="/lorem/reprehenderit">reprehenderit</Prose.Link>,
        in voluptate velit esse cillum <Prose.Code>dolore</Prose.Code> eu fugiat nulla pariatur.
        Excepteur sint occaecat{" "}
        <Prose.Link href="/lorem/cupidatat">cupidatat non proident</Prose.Link> sunt in culpa.
      </Prose.P>
      <Prose.Pre>
        <code>{"lorem ipsum --dolor sit amet\n"}</code>
      </Prose.Pre>
      <Prose.H3 id="verify">Sed ut perspiciatis</Prose.H3>
      <Prose.P>Unde omnis iste natus:</Prose.P>
      <Prose.List ordered>
        <Prose.Item>
          <Prose.Code>lorem --ipsum</Prose.Code> error sit voluptatem.
        </Prose.Item>
        <Prose.Item>
          <Prose.Code>dolor sit</Prose.Code> accusantium doloremque laudantium.
        </Prose.Item>
        <Prose.Item>
          <Prose.Link href="/lorem/totam">Totam rem</Prose.Link> aperiam, eaque ipsa quae:
          <Prose.List>
            <Prose.Item>
              <Prose.Code>ab illo</Prose.Code> inventore veritatis.
            </Prose.Item>
            <Prose.Item>
              <Prose.Code>quasi</Prose.Code> architecto beatae.
            </Prose.Item>
          </Prose.List>
        </Prose.Item>
      </Prose.List>
      <Prose.H3 id="commands">Nemo enim ipsam</Prose.H3>
      <Prose.Table>
        <thead>
          <tr>
            <Prose.Th>Lorem</Prose.Th>
            <Prose.Th>Ipsum dolor</Prose.Th>
          </tr>
        </thead>
        <tbody>
          <tr>
            <Prose.Td>
              <Prose.Code>lorem ipsum</Prose.Code>
            </Prose.Td>
            <Prose.Td>Voluptatem quia voluptas</Prose.Td>
          </tr>
          <tr>
            <Prose.Td>
              <Prose.Code>dolor sit</Prose.Code>
            </Prose.Td>
            <Prose.Td>Sit aspernatur aut odit aut fugit</Prose.Td>
          </tr>
        </tbody>
      </Prose.Table>
      <Prose.Blockquote>
        <Prose.P>
          Press <Prose.Kbd>Ctrl</Prose.Kbd> <Prose.Kbd>C</Prose.Kbd> sed quia consequuntur magni
          dolores eos qui ratione voluptatem sequi nesciunt.
        </Prose.P>
      </Prose.Blockquote>
      <Prose.H4 id="uninstall">Neque porro</Prose.H4>
      <Prose.P>
        Quisquam est <Prose.Code>qui dolorem</Prose.Code>. Ipsum quia dolor sit amet, consectetur,
        adipisci velit.
      </Prose.P>
    </Prose>
  ),
  play: async ({ canvas }) => {
    const heading = canvas.getByRole("heading", {
      level: 2,
      name: "Lorem ipsum dolor",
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
      <Prose.H2 id="get-started">Lorem ipsum</Prose.H2>
      <Prose.P>
        Dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et
        dolore magna aliqua.
      </Prose.P>
      <Prose.Block>
        <InstallCTA initialTarget={InstallTarget.MacOS} />
      </Prose.Block>
      <Prose.P>
        Ut enim ad minim veniam, quis nostrud <Prose.Code>exercitation</Prose.Code>.
      </Prose.P>
    </Prose>
  ),
  play: async ({ canvas }) => {
    await expect(canvas.getByRole("tablist")).toBeVisible();
  },
};

/**
 * A `Callout` in the flow of a page, holding prose: it sets its own type and
 * spacing, so the page's don't reach into it.
 */
export const WithCallout: Story = {
  decorators: [withWidth("44rem")],
  args: { size: "md" },
  render: (args) => (
    <Prose {...args}>
      <Prose.H2 id="configure">Lorem ipsum</Prose.H2>
      <Prose.P>
        Dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et
        dolore magna aliqua.
      </Prose.P>
      <Prose.Block>
        <Callout tone="neutral">
          <Prose.P>
            Ut enim ad minim veniam, quis nostrud <Prose.Code>exercitation</Prose.Code> ullamco
            laboris nisi ut aliquip ex ea commodo consequat.
          </Prose.P>
        </Callout>
      </Prose.Block>
      <Prose.P>
        Duis aute irure dolor in reprehenderit in voluptate velit esse cillum dolore eu fugiat nulla
        pariatur.
      </Prose.P>
      <Prose.Block>
        <Callout tone="warning">
          <Callout.Title>Excepteur sint occaecat</Callout.Title>
          <Prose.P>Cupidatat non proident, sunt in culpa qui officia deserunt:</Prose.P>
          <Prose.List>
            <Prose.Item>
              Mollit anim id est <Prose.Code>laborum</Prose.Code>
            </Prose.Item>
            <Prose.Item>Sed ut perspiciatis unde omnis</Prose.Item>
          </Prose.List>
          <Prose.Pre>
            <code>{"lorem --ipsum dolor\n"}</code>
          </Prose.Pre>
          <Prose.P>Nemo enim ipsam voluptatem quia voluptas sit aspernatur.</Prose.P>
        </Callout>
      </Prose.Block>
      <Prose.P>
        Neque porro quisquam est, qui dolorem ipsum quia dolor sit amet, consectetur, adipisci
        velit.
      </Prose.P>
    </Prose>
  ),
  play: async ({ canvas }) => {
    await expect(canvas.getAllByRole("note")).toHaveLength(2);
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
        Lorem ipsum dolor sit amet
        <Prose.Sup>
          <Prose.Link
            href="#user-content-fn-1"
            id="user-content-fnref-1"
            data-footnote-ref
            aria-describedby="footnote-label"
          >
            1
          </Prose.Link>
        </Prose.Sup>{" "}
        consectetur adipiscing elit.
        <Prose.Sup>
          <Prose.Link
            href="#user-content-fn-2"
            id="user-content-fnref-2"
            data-footnote-ref
            aria-describedby="footnote-label"
          >
            2
          </Prose.Link>
        </Prose.Sup>
      </Prose.P>
      <Prose.Section data-footnotes="" className="footnotes">
        <Prose.H2 className="sr-only" id="footnote-label">
          Footnotes
        </Prose.H2>
        <Prose.List ordered>
          <Prose.Item id="user-content-fn-1">
            <Prose.P>
              Sed do eiusmod.{" "}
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
              Tempor incididunt ut labore.{" "}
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
    await expect(canvasElement.querySelector("#user-content-fn-1")).toHaveTextContent(
      "Sed do eiusmod.",
    );
    await expect(canvas.getByRole("link", { name: "Back to reference 2" })).toHaveAttribute(
      "href",
      "#user-content-fnref-2",
    );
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
        Lorem ipsum{" "}
        <Prose.Link href="https://example.com" target="_blank">
          dolor sit amet
        </Prose.Link>{" "}
        consectetur, or <Prose.Link href="#">adipiscing elit</Prose.Link> sed do eiusmod.
      </Prose.P>
    </Prose>
  ),
  play: async ({ canvas }) => {
    const external = canvas.getByRole("link", {
      name: "dolor sit amet (opens in a new tab)",
    });
    await expect(external).toHaveAttribute("rel", "noopener noreferrer");
    await expect(external.querySelector("svg")).not.toBeNull();
    await expect(
      canvas.getByRole("link", { name: "adipiscing elit" }).querySelector("svg"),
    ).toBeNull();
  },
};

/** A blog post: `md` on a narrow screen, `lg` from the `lg` breakpoint up. */
export const BlogPost: Story = {
  decorators: [withWidth("56rem")],
  args: { size: { base: "md", lg: "lg" } },
  play: async ({ canvas }) => {
    const text = canvas.getByText(/consectetur adipiscing elit/);
    const wide = window.matchMedia("(min-width: 64rem)").matches;
    await expect(getComputedStyle(text).fontSize).toBe(wide ? "20px" : "16px");
  },
  render: (args) => (
    <Prose {...args}>
      <Prose.P>
        Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do{" "}
        <Prose.Code>eiusmod</Prose.Code> tempor incididunt ut labore et dolore magna aliqua. Ut enim
        ad <Prose.Link href="#">minim veniam</Prose.Link>, quis nostrud exercitation ullamco laboris
        nisi ut aliquip.
      </Prose.P>
      <Prose.H2 id="why">Duis aute irure</Prose.H2>
      <Prose.P>
        Dolor in <em>reprehenderit</em> in voluptate velit esse cillum dolore <em>eu fugiat</em>{" "}
        nulla pariatur. Excepteur sint occaecat cupidatat.
      </Prose.P>
      <Prose.Blockquote attribution="Lorem ipsum">
        <Prose.P>Non proident, sunt in culpa qui officia deserunt mollit anim.</Prose.P>
      </Prose.Blockquote>
      <Prose.H2 id="how">Sed ut perspiciatis</Prose.H2>
      <Prose.P>Unde omnis iste:</Prose.P>
      <Prose.List>
        <Prose.Item>natus error sit voluptatem;</Prose.Item>
        <Prose.Item>accusantium doloremque laudantium;</Prose.Item>
        <Prose.Item>totam rem aperiam.</Prose.Item>
      </Prose.List>
      <Prose.Rule />
      <Prose.P>
        Eaque ipsa? <Prose.Link href="mailto:lorem@example.com">lorem@example.com</Prose.Link>.
      </Prose.P>
    </Prose>
  ),
};

/** A README, at `sm`: it starts with an `h1`. */
export const Readme: Story = {
  decorators: [withWidth("48rem")],
  args: { size: "sm" },
  render: (args) => (
    <Prose {...args}>
      <Prose.H1 id="readme-lorem-ipsum">Lorem Ipsum</Prose.H1>
      <Prose.P>
        Dolor sit amet, <Prose.Code>consectetur</Prose.Code>: adipiscing elit, sed do eiusmod tempor
        incididunt ut labore et <Prose.Code>dolore</Prose.Code> magna aliqua.
      </Prose.P>
      <Prose.H2 id="readme-usage">Ut enim</Prose.H2>
      <Prose.Pre>
        <code>{"lorem ipsum dolor/sit-amet\n"}</code>
      </Prose.Pre>
      <Prose.H3 id="readme-options">Ad minim</Prose.H3>
      <Prose.List>
        <Prose.Item>
          <Prose.Code>--veniam</Prose.Code>: quis nostrud exercitation.
        </Prose.Item>
        <Prose.Item>
          <Prose.Code>--ullamco</Prose.Code>: laboris nisi ut aliquip.
        </Prose.Item>
      </Prose.List>
      <Prose.H2 id="readme-license">Duis aute</Prose.H2>
      <Prose.P>
        <Prose.Link href="#">Irure dolor</Prose.Link>.
      </Prose.P>
    </Prose>
  ),
};
