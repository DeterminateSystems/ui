import type { Meta, StoryObj } from "@storybook/react-vite";
import { expect, within } from "storybook/test";

import Callout from "../Callout";
import CodeBlock from "../CodeBlock";
import Prose from "../Prose";
import { withWidth } from "../stories";
import Steps from "./";

const meta = {
  title: "Organisms/Steps",
  component: Steps,
  argTypes: { children: { control: false } },
  decorators: [withWidth("44rem")],
} satisfies Meta<typeof Steps>;

export default meta;
type Story = StoryObj<typeof meta>;

/** A section of a docs page whose `h3`s are the steps, with code, a list, and a callout in them. */
export const DocsPage: Story = {
  render: () => (
    <Prose>
      <Prose.P>
        Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut
        labore et dolore magna aliqua.
      </Prose.P>
      <Prose.H2 id="lorem">Lorem ipsum dolor</Prose.H2>
      <Steps>
        <Prose.P>Ut enim ad minim veniam, quis nostrud exercitation:</Prose.P>
        <Prose.H3 id="ipsum">Ipsum dolor sit amet</Prose.H3>
        <Prose.P>
          Duis aute irure dolor in reprehenderit in voluptate velit esse cillum dolore eu fugiat
          nulla pariatur.
        </Prose.P>
        <Prose.Block>
          <CodeBlock code="lorem ipsum --dolor sit-amet" lang="shell" />
        </Prose.Block>
        <Prose.H3 id="consectetur">Consectetur adipiscing elit</Prose.H3>
        <Prose.P>Excepteur sint occaecat cupidatat non proident:</Prose.P>
        <Prose.List>
          <Prose.Item>Sunt in culpa qui officia deserunt.</Prose.Item>
          <Prose.Item>Mollit anim id est laborum.</Prose.Item>
        </Prose.List>
        <Prose.Block>
          <Callout>Sed ut perspiciatis unde omnis iste natus error sit voluptatem.</Callout>
        </Prose.Block>
        <Prose.H3 id="sed">Sed do eiusmod</Prose.H3>
        <Prose.P>
          Nemo enim ipsam voluptatem quia voluptas sit aspernatur aut odit aut fugit.
        </Prose.P>
      </Steps>
      <Prose.H2 id="tempor">Tempor incididunt</Prose.H2>
      <Prose.P>Neque porro quisquam est, qui dolorem ipsum quia dolor sit amet.</Prose.P>
    </Prose>
  ),
  play: async ({ canvas }) => {
    const [list] = canvas.getAllByRole("list");
    const steps = within(list)
      .getAllByRole("listitem")
      .filter((item) => item.parentElement === list);
    await expect(steps).toHaveLength(3);
    await expect(within(steps[0]).getByRole("heading", { level: 3 })).toHaveTextContent(
      "Ipsum dolor sit amet",
    );
    await expect(steps[0].lastElementChild).toHaveAttribute("aria-hidden", "true");
  },
};

/** A page that is the procedure, its `h2`s the steps. */
export const WholePage: Story = {
  render: () => (
    <Prose>
      <Steps>
        <Prose.H2 id="lorem">Lorem ipsum dolor</Prose.H2>
        <Prose.P>
          Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor.
        </Prose.P>
        <Prose.H2 id="ipsum">Ipsum dolor sit amet</Prose.H2>
        <Prose.P>Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris.</Prose.P>
        <Prose.Block>
          <CodeBlock code={'{\n  lorem = "ipsum";\n}'} lang="nix" title="flake.nix" />
        </Prose.Block>
        <Prose.H2 id="dolor">Dolor sit amet</Prose.H2>
        <Prose.P>Duis aute irure dolor in reprehenderit in voluptate velit esse.</Prose.P>
      </Steps>
    </Prose>
  ),
};
