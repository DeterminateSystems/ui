import type { Meta, StoryObj } from "@storybook/react-vite";
import { expect, within } from "storybook/test";

import Callout from "../Callout";
import CodeBlock from "../CodeBlock";
import { dismissedStepsScript } from "../dismissed-steps";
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

/** A section of a docs page: a lead-in above the rule, then steps with code, a list, and a callout. */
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
        <Steps.Step id="ipsum" title="Ipsum dolor sit amet">
          <Prose.P>
            Duis aute irure dolor in reprehenderit in voluptate velit esse cillum dolore eu fugiat
            nulla pariatur.
          </Prose.P>
          <Prose.Block>
            <CodeBlock code="lorem ipsum --dolor sit-amet" lang="shell" />
          </Prose.Block>
        </Steps.Step>
        <Steps.Step id="consectetur" title="Consectetur adipiscing elit">
          <Prose.P>Excepteur sint occaecat cupidatat non proident:</Prose.P>
          <Prose.List>
            <Prose.Item>Sunt in culpa qui officia deserunt.</Prose.Item>
            <Prose.Item>Mollit anim id est laborum.</Prose.Item>
          </Prose.List>
          <Prose.Block>
            <Callout>Sed ut perspiciatis unde omnis iste natus error sit voluptatem.</Callout>
          </Prose.Block>
        </Steps.Step>
        <Steps.Step id="sed" title="Sed do eiusmod">
          <Prose.P>
            Nemo enim ipsam voluptatem quia voluptas sit aspernatur aut odit aut fugit.
          </Prose.P>
        </Steps.Step>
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
    await expect(list).not.toContainElement(canvas.getByText(/Ut enim ad minim veniam/));
  },
};

/** A page that is the procedure, its steps' titles `h2`s. */
export const WholePage: Story = {
  render: () => (
    <Prose>
      <Steps level="h2">
        <Steps.Step id="lorem" title="Lorem ipsum dolor">
          <Prose.P>
            Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod.
          </Prose.P>
        </Steps.Step>
        <Steps.Step id="ipsum" title="Ipsum dolor sit amet">
          <Prose.P>Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris.</Prose.P>
          <Prose.Block>
            <CodeBlock code={'{\n  lorem = "ipsum";\n}'} lang="nix" title="flake.nix" />
          </Prose.Block>
        </Steps.Step>
        <Steps.Step id="dolor" title="Dolor sit amet">
          <Prose.P>Duis aute irure dolor in reprehenderit in voluptate velit esse.</Prose.P>
        </Steps.Step>
      </Steps>
    </Prose>
  ),
};

/** With `dismissId`, a reader hides a done step's content; its title and number stay. */
export const Dismissible: Story = {
  beforeEach: () => {
    localStorage.removeItem("dismissed:steps-story-ipsum");
  },
  render: () => (
    <Prose>
      <Steps>
        <Steps.Step title="Lorem ipsum dolor">
          <Prose.P>Lorem ipsum dolor sit amet, consectetur adipiscing elit.</Prose.P>
        </Steps.Step>
        <Steps.Step title="Ipsum dolor sit amet" dismissId="steps-story-ipsum">
          <Prose.P>Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris.</Prose.P>
        </Steps.Step>
        <Steps.Step title="Dolor sit amet">
          <Prose.P>Duis aute irure dolor in reprehenderit in voluptate velit esse.</Prose.P>
        </Steps.Step>
      </Steps>
    </Prose>
  ),
  play: async ({ canvas, userEvent }) => {
    const content = canvas.getByText(/Ut enim ad minim veniam/);
    await expect(content).toBeVisible();

    await userEvent.click(canvas.getByRole("button", { name: "Dismiss step" }));
    await expect(content).not.toBeVisible();
    await expect(canvas.getByRole("heading", { name: "Ipsum dolor sit amet" })).toBeVisible();
    await expect(localStorage.getItem("dismissed:steps-story-ipsum")).not.toBeNull();

    await userEvent.click(canvas.getByRole("button", { name: "Show step" }));
    await expect(content).toBeVisible();
    await expect(localStorage.getItem("dismissed:steps-story-ipsum")).toBeNull();
  },
};

/** Already dismissed: its title stays, and a button brings the rest back. */
export const Dismissed: Story = {
  ...Dismissible,
  tags: ["!autodocs"],
  beforeEach: () => {
    localStorage.setItem("dismissed:steps-story-ipsum", "");
    return () => localStorage.removeItem("dismissed:steps-story-ipsum");
  },
  play: async ({ canvas }) => {
    await expect(await canvas.findByRole("button", { name: "Show step" })).toBeVisible();
  },
};

/** With `dismissedStepsScript` in the `<head>`, a dismissed step is hidden from the first paint. */
export const DismissedBeforePaint: Story = {
  ...Dismissible,
  tags: ["!dev", "!autodocs"],
  parameters: { chromatic: { disableSnapshot: true } },
  beforeEach: () => {
    localStorage.setItem("dismissed:steps-story-ipsum", "");
    const script = document.createElement("script");
    script.textContent = dismissedStepsScript;
    document.head.append(script);
    return () => {
      localStorage.removeItem("dismissed:steps-story-ipsum");
      script.remove();
      document.getElementById("dismissed-steps")?.remove();
    };
  },
  play: async ({ canvas, userEvent }) => {
    const content = canvas.getByText(/Ut enim ad minim veniam/);
    await expect(content).not.toBeVisible();
    await expect(canvas.getByRole("heading", { name: "Ipsum dolor sit amet" })).toBeVisible();

    await expect(document.getElementById("dismissed-steps")).toBeNull();
    await expect(content.closest("[data-dismissed-step]")).toHaveAttribute("hidden", "until-found");

    await userEvent.click(canvas.getByRole("button", { name: "Show step" }));
    await expect(content).toBeVisible();
  },
};
