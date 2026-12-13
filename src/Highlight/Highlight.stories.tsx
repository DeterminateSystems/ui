import type { Meta, StoryObj } from "@storybook/react-vite";

import CodeBlock from "../CodeBlock";
import { withWidth } from "../stories";
import Stack from "../Stack";
import Highlight, { type HighlightLanguage } from "./";

const samples: { label: string; lang: HighlightLanguage; code: string }[] = [
  {
    label: "Shell",
    lang: "shellscript",
    code: `# Install Determinate Nix
curl -fsSL https://install.determinate.systems/nix | sh -s -- install

export NIX_CONFIG="lazy-trees = true"
nix build "github:DeterminateSystems/nix-installer" --print-out-paths`,
  },
  {
    label: "Shell session",
    lang: "console",
    code: `$ nix --version
nix (Determinate Nix 3.9.1) 2.30.2
$ determinate-nixd status
Logged in to FlakeHub as hackerman`,
  },
];

const meta = {
  title: "Components/Highlight",
  component: Highlight,
  args: samples[0],
  decorators: [withWidth("40rem")],
  // As a site uses it: in its own `<pre>` and `<code>`, which set the font
  // and keep the lines.
  render: (args) => (
    <pre>
      <code>
        <Highlight {...args} />
      </code>
    </pre>
  ),
} satisfies Meta<typeof Highlight>;

export default meta;
type Story = StoryObj<typeof meta>;

/** One sample, to try any code and language from the controls. */
export const Default: Story = {};

/** Each language: a script, and a session with prompts and output. */
export const Samples: Story = {
  parameters: { controls: { disable: true } },
  render: () => (
    <Stack gap="lg">
      <CodeBlock title="Shell" lang="shellscript" code={samples[0]!.code} />
      <CodeBlock title="Shell session" lang="console" code={samples[1]!.code} />
    </Stack>
  ),
};
