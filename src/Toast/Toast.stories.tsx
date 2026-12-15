import type { Meta, StoryObj } from "@storybook/react-vite";
import { expect, userEvent, within } from "storybook/test";

import Button from "../Button";
import Group from "../Group";
import Toaster, { toast } from "./";

const meta = {
  title: "Components/Toast",
  component: Toaster,
  tags: ["!autodocs"],
  beforeEach: () => {
    toast.dismiss();
  },
  decorators: [
    (Story, { args }) => (
      <>
        <Story />
        <Toaster {...args} />
      </>
    ),
  ],
} satisfies Meta<typeof Toaster>;

export default meta;
type Story = StoryObj<typeof meta>;

const wait = (ms: number) => new Promise((resolve) => setTimeout(resolve, ms));

/** Each tone, with its icon. */
export const Tones: Story = {
  render: () => (
    <Group gap="sm">
      <Button onClick={() => toast("Settings saved")}>Neutral</Button>
      <Button
        onClick={() => toast.info("A new version of Determinate Nix is out")}
      >
        Info
      </Button>
      <Button
        onClick={() =>
          toast.success("Flake published", {
            description: "DeterminateSystems/nix-installer 3.9.0",
          })
        }
      >
        Success
      </Button>
      <Button onClick={() => toast.warning("Your token expires in 3 days")}>
        Warning
      </Button>
      <Button
        onClick={() =>
          toast.danger("Couldn't reach FlakeHub", {
            description: "Check your connection and try again.",
          })
        }
      >
        Danger
      </Button>
    </Group>
  ),
  play: async ({ canvas, canvasElement }) => {
    await userEvent.click(canvas.getByRole("button", { name: "Success" }));
    const page = within(canvasElement.ownerDocument.body);
    await expect(await page.findByText("Flake published")).toBeVisible();
    await expect(
      page.getByText("DeterminateSystems/nix-installer 3.9.0"),
    ).toBeVisible();
    await userEvent.click(await page.findByRole("button", { name: "Dismiss" }));
  },
};

/** A loading toast that becomes a success or a danger one when its promise settles. */
export const Promise_: Story = {
  name: "Promise",
  render: () => (
    <Group gap="sm">
      <Button
        onClick={() =>
          void toast.promise(
            wait(1500).then(() => "nixpkgs"),
            {
              loading: "Adding input…",
              success: (name) => `Added ${name}`,
              error: "Couldn't add the input",
            },
          )
        }
      >
        Succeeds
      </Button>
      <Button
        onClick={() =>
          void toast
            .promise(
              wait(1500).then(() => Promise.reject(new Error("offline"))),
              {
                loading: "Deleting cache…",
                success: "Cache deleted",
                error: (error) =>
                  `Couldn't delete the cache: ${error instanceof Error ? error.message : "unknown error"}`,
              },
            )
            .catch(() => undefined)
        }
      >
        Fails
      </Button>
    </Group>
  ),
};

/** An action, such as undo. Clicking it closes the toast. */
export const Action: Story = {
  render: () => (
    <Button
      onClick={() =>
        toast("Member removed", {
          description: "They no longer have access to DeterminateSystems.",
          action: {
            label: "Undo",
            onClick: () => toast.success("Member restored"),
          },
        })
      }
    >
      Remove member
    </Button>
  ),
  play: async ({ canvas, canvasElement }) => {
    await userEvent.click(
      canvas.getByRole("button", { name: "Remove member" }),
    );
    const page = within(canvasElement.ownerDocument.body);
    await userEvent.click(await page.findByRole("button", { name: "Undo" }));
    await expect(await page.findByText("Member restored")).toBeVisible();
    toast.dismiss();
  },
};

/** Several at once stack; hover or focus spreads them out. */
export const Stack: Story = {
  render: () => (
    <Button
      onClick={() => {
        toast.success("Flake published");
        toast.info("Build cached");
        toast("Settings saved");
      }}
    >
      Show three
    </Button>
  ),
};

/** How long a toast stays: `short`, `normal`, `long`, or `persistent` until it's closed. */
export const Durations: Story = {
  render: () => (
    <Group gap="sm">
      <Button onClick={() => toast("Copied", { duration: "short" })}>
        Short
      </Button>
      <Button onClick={() => toast("Settings saved")}>Normal</Button>
      <Button onClick={() => toast("Build started", { duration: "long" })}>
        Long
      </Button>
      <Button
        onClick={() =>
          toast.warning("Your token expires in 3 days", {
            duration: "persistent",
            description: "Create a new one before it does.",
          })
        }
      >
        Persistent
      </Button>
    </Group>
  ),
};

/** At the top center, the stack grows downward and a swipe up dismisses a toast. */
export const TopCenter: Story = {
  args: { position: "top-center" },
  render: () => (
    <Button
      onClick={() => {
        toast.success("Flake published");
        toast.info("Build cached");
        toast("Settings saved");
      }}
    >
      Show three
    </Button>
  ),
  play: async ({ canvas, canvasElement }) => {
    await userEvent.click(canvas.getByRole("button", { name: "Show three" }));
    const page = within(canvasElement.ownerDocument.body);
    const newest = await page.findByText("Settings saved");
    await expect(newest).toBeVisible();
    // The newest toast is the one nearest the top of the window.
    await expect(newest.getBoundingClientRect().top).toBeLessThan(200);
    toast.dismiss();
  },
};
