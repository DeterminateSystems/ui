import type { Meta, StoryObj } from "@storybook/react-vite";
import { expect, within } from "storybook/test";

import Stack from "../Stack";
import { Text, withWidth } from "../stories";
import CollapsibleSections from "./fences/collapsible-sections.md";
import Frames from "./fences/frames.md";
import HighlightedLines from "./fences/highlighted-lines.md";
import LineNumbers from "./fences/line-numbers.md";
import MdxCodeBlock from "./";

/*
  Each story is a Markdown file of code fences, compiled with `remarkCodeBlocks`
  as a site's MDX is, with `MdxCodeBlock` as its `pre`.
*/
const meta = {
  title: "Components/MdxCodeBlock",
  component: MdxCodeBlock,
  tags: ["!autodocs"],
  decorators: [withWidth("40rem")],
} satisfies Meta<typeof MdxCodeBlock>;

export default meta;
type Story = StoryObj<typeof meta>;

/** A title names the file; a shell language gets a terminal's frame; `download` saves it. */
export const FencesWithTitles: Story = {
  render: () => (
    <Stack gap="md">
      <Frames
        components={{
          pre: MdxCodeBlock,
          p: ({ children }) => <Text muted>{children}</Text>,
        }}
      />
    </Stack>
  ),
  play: async ({ canvas }) => {
    await expect(
      canvas.getByRole("region", { name: "flake.nix" }),
    ).toBeVisible();
    await expect(
      canvas.getByRole("region", { name: "Lorem ipsum dolor" }),
    ).toBeVisible();
    await expect(
      canvas.getByRole("link", {
        name: "Download flakehub-publish.yml",
      }),
    ).toHaveAttribute("download", "flakehub-publish.yml");
  },
};

/** Lines marked by number, singly or as ranges. */
export const HighlightedLinesInFences: Story = {
  render: () => (
    <Stack gap="md">
      <HighlightedLines
        components={{
          pre: MdxCodeBlock,
          p: ({ children }) => <Text muted>{children}</Text>,
        }}
      />
    </Stack>
  ),
  play: async ({ canvas }) => {
    const code = canvas.getByRole("region", { name: "flake.nix" });
    await expect(code.querySelectorAll("mark")).toHaveLength(4);
  },
};

/** Each line numbered, with a highlighted one. */
export const LineNumbersInFences: Story = {
  render: () => (
    <Stack gap="md">
      <LineNumbers
        components={{
          pre: MdxCodeBlock,
          p: ({ children }) => <Text muted>{children}</Text>,
        }}
      />
    </Stack>
  ),
};

/** Lines folded away until the reader opens them, and copied all the same. */
export const CollapsibleSectionsInFences: Story = {
  render: () => (
    <Stack gap="md">
      <CollapsibleSections
        components={{
          pre: MdxCodeBlock,
          p: ({ children }) => <Text muted>{children}</Text>,
        }}
      />
    </Stack>
  ),
  play: async ({ canvas }) => {
    const code = within(
      canvas.getByRole("region", { name: ".github/workflows/flakehub.yml" }),
    );
    await expect(code.queryByText("workflow_dispatch")).toBeNull();
    await expect(
      code.getByRole("button", { name: "9 collapsed lines" }),
    ).toBeVisible();
  },
};

/** A fence's `id`, from a rehype plugin, say, makes the block a link's target. */
export const FenceWithId: Story = {
  render: () => (
    <MdxCodeBlock id="add-to-flake">
      <code className="language-shell" data-title="Sit amet consectetur">
        {"fh add DeterminateSystems/flake-checker\n"}
      </code>
    </MdxCodeBlock>
  ),
  play: async ({ canvasElement, canvas }) => {
    const region = canvas.getByRole("region", { name: "Sit amet consectetur" });
    await expect(canvasElement.querySelector("#add-to-flake")).toContainElement(
      region,
    );
  },
};
