import type { Meta, StoryObj } from "@storybook/react-vite";
import { ExpressiveCode } from "expressive-code";
import { toHtml } from "hast-util-to-html";
import { expect } from "storybook/test";

import { expressiveCode } from "../expressive-code";
import { rego } from "../langs";
import Stack from "../Stack";
import { RenderedHTML, Text, withWidth } from "../stories";

/*
  `expressiveCode()`'s blocks, rendered as a site would at build time, here
  in the browser instead: each with the directive in its code fence's meta.
  Not a component, so no docs page: the README documents it.
*/

interface Sample {
  /** What the directive does, over the block. */
  caption: string;
  code: string;
  lang: string;
  /** The code fence's meta: everything after its language. */
  meta?: string;
}

const engine = new ExpressiveCode(expressiveCode({ languages: [rego] }));

/** The blocks' HTML, and the CSS they need: the engine's, and each block's. */
async function render(samples: Sample[]) {
  const blocks = await Promise.all(
    samples.map(({ code, lang, meta }) =>
      engine.render({ code, language: lang, meta }),
    ),
  );
  const css = new Set([
    await engine.getBaseStyles(),
    await engine.getThemeStyles(),
  ]);
  for (const block of blocks) for (const style of block.styles) css.add(style);
  return {
    html: blocks.map((block) => toHtml(block.renderedGroupAst)),
    css: [...css].join(""),
  };
}

const FLAKE = `{
  inputs.nixpkgs.url = "https://flakehub.com/f/NixOS/nixpkgs/0.1";

  outputs = { self, nixpkgs }: {
    # A package for every system.
    packages.x86_64-linux.default =
      nixpkgs.legacyPackages.x86_64-linux.hello;
  };
}`;

const meta = {
  title: "Examples/Expressive Code",
  tags: ["!autodocs"],
  decorators: [withWidth("40rem")],
  args: { samples: [] as Sample[] },
  loaders: [async ({ args }) => render(args.samples)],
  render: ({ samples }, { loaded }) => (
    <Stack gap="lg">
      {samples.map((sample, index) => (
        <Stack key={sample.caption} gap="xs">
          <Text muted>{sample.caption}</Text>
          <RenderedHTML html={loaded.html[index]} css={loaded.css} />
        </Stack>
      ))}
    </Stack>
  ),
} satisfies Meta<{ samples: Sample[] }>;

export default meta;
type Story = StoryObj<typeof meta>;

/** `title` names the file, and a shell language gets a terminal's frame. */
export const Frames: Story = {
  args: {
    samples: [
      {
        caption: 'title="flake.nix"',
        code: FLAKE,
        lang: "nix",
        meta: 'title="flake.nix"',
      },
      {
        caption: "A shell language: a terminal",
        code: "fh init\ngit push origin main",
        lang: "shell",
      },
      {
        caption: 'frame="terminal" title="Push a flake"',
        code: "fh login",
        lang: "shell",
        meta: 'frame="terminal" title="Push a flake"',
      },
    ],
  },
  play: async ({ canvas }) => {
    await expect(await canvas.findByText("flake.nix")).toBeVisible();
  },
};

/** Lines marked by number: highlighted, inserted and deleted. */
export const LineMarkers: Story = {
  args: {
    samples: [
      { caption: "{2, 5-7}", code: FLAKE, lang: "nix", meta: "{2, 5-7}" },
      {
        caption: "ins={3} del={2}",
        code: '{\n  inputs.nixpkgs.url = "github:NixOS/nixpkgs";\n  inputs.nixpkgs.url = "https://flakehub.com/f/NixOS/nixpkgs/0.1";\n}',
        lang: "nix",
        meta: "ins={3} del={2}",
      },
    ],
  },
};

/** Text marked where it appears: a string, or a regular expression. */
export const TextMarkers: Story = {
  args: {
    samples: [
      {
        caption: '"nixpkgs" /x86_64-\\w+/',
        code: FLAKE,
        lang: "nix",
        meta: '"nixpkgs" /x86_64-\\w+/',
      },
    ],
  },
};

/** Line numbers, from 1 or from where an excerpt starts. */
export const LineNumbers: Story = {
  args: {
    samples: [
      {
        caption: "showLineNumbers",
        code: FLAKE,
        lang: "nix",
        meta: "showLineNumbers",
      },
      {
        caption: "showLineNumbers startLineNumber=42 {43}",
        code: 'allow if {\n  input.user.role == "admin"\n}',
        lang: "rego",
        meta: "showLineNumbers startLineNumber=42 {43}",
      },
    ],
  },
};

/** A section folded away, until the reader opens it. */
export const CollapsibleSections: Story = {
  args: {
    samples: [
      {
        caption: "collapse={2-3}",
        code: FLAKE,
        lang: "nix",
        meta: "collapse={2-3}",
      },
    ],
  },
};

/** Long lines wrap, rather than scroll. */
export const Wrap: Story = {
  args: {
    samples: [
      {
        caption: "wrap",
        code: "curl -fsSL https://install.determinate.systems/nix | sh -s -- install --determinate --no-confirm",
        lang: "shell",
        meta: "wrap",
      },
    ],
  },
};
