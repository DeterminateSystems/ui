import type { Meta, StoryObj } from "@storybook/react-vite";
import { expect, userEvent, waitFor, within } from "storybook/test";

import Button from "../Button";
import Group from "../Group";
import Toaster, { toast } from "./";

const meta = {
  title: "Molecules/Toast",
  component: Toaster,
  tags: ["!autodocs"],
  parameters: { centered: true },
  beforeEach: () => {
    toast.dismiss();
  },
  decorators: [
    (Story) => (
      <>
        <Story />
        <Toaster />
      </>
    ),
  ],
} satisfies Meta<typeof Toaster>;

export default meta;
type Story = StoryObj<typeof meta>;

const wait = async (ms: number): Promise<void> =>
  new Promise((resolve) => {
    setTimeout(resolve, ms);
  });

/** Closes every toast and waits for them to go, so axe doesn't see one half closed. */
const dismissAll = async (): Promise<void> => {
  toast.dismiss();
  await waitFor(async () =>
    expect(document.querySelector('[role="dialog"], [role="alertdialog"]')).toBeNull(),
  );
};

/** Each tone, with its icon. */
export const Tones: Story = {
  // It takes a click: the open ones, below, are what Chromatic captures.
  parameters: { chromatic: { disableSnapshot: true } },
  render: () => (
    <Group gap="sm">
      <Button onClick={() => toast("Lorem ipsum dolor")}>Neutral</Button>
      <Button onClick={() => toast.info("Sit amet, consectetur adipiscing elit")}>Info</Button>
      <Button
        onClick={() =>
          toast.success("Sed do eiusmod", {
            description: "Tempor incididunt ut labore et dolore",
          })
        }
      >
        Success
      </Button>
      <Button onClick={() => toast.warning("Ut enim ad minim veniam")}>Warning</Button>
      <Button
        onClick={() =>
          toast.danger("Quis nostrud exercitation", {
            description: "Ullamco laboris nisi ut aliquip ex ea commodo.",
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
    await expect(await page.findByText("Sed do eiusmod")).toBeVisible();
    await expect(page.getByText("Tempor incididunt ut labore et dolore")).toBeVisible();
    await userEvent.click(await page.findByRole("button", { name: "Dismiss" }));
  },
};

/** A loading toast that becomes a success or a danger one when its promise settles. */
export const Promise_: Story = {
  // It takes a click: the open ones, below, are what Chromatic captures.
  parameters: { chromatic: { disableSnapshot: true } },
  name: "Promise",
  render: () => (
    <Group gap="sm">
      <Button
        onClick={() => {
          toast
            .promise(
              wait(1500).then(() => "consequat"),
              {
                loading: "Duis aute irure…",
                success: (name) => `Dolor ${name}`,
                error: "In reprehenderit in voluptate",
              },
            )
            .catch(() => undefined);
        }}
      >
        Succeeds
      </Button>
      <Button
        onClick={() => {
          toast
            .promise(
              wait(1500).then(async () => Promise.reject(new Error("offline"))),
              {
                loading: "Velit esse cillum…",
                success: "Dolore eu fugiat",
                error: (error) =>
                  `Nulla pariatur: ${error instanceof Error ? error.message : "unknown error"}`,
              },
            )
            .catch(() => undefined);
        }}
      >
        Fails
      </Button>
    </Group>
  ),
  play: async ({ canvas, canvasElement }) => {
    await userEvent.click(canvas.getByRole("button", { name: "Fails" }));
    const page = within(canvasElement.ownerDocument.body);
    const title = await page.findByText(
      "Nulla pariatur: offline",
      { selector: "h2" },
      { timeout: 4000 },
    );
    // A failure has the danger icon, before its text.
    await expect(title.parentElement?.previousElementSibling?.querySelector("svg")).toBeInstanceOf(
      SVGElement,
    );
    toast.dismiss();
    await waitFor(async () => expect(title).not.toBeInTheDocument());
  },
};

/** An action, such as undo. Clicking it closes the toast. */
export const Action: Story = {
  // It takes a click: the open ones, below, are what Chromatic captures.
  parameters: { chromatic: { disableSnapshot: true } },
  render: () => (
    <Button
      onClick={() =>
        toast("Excepteur sint occaecat", {
          description: "Cupidatat non proident, sunt in culpa.",
          action: {
            label: "Undo",
            onClick: () => toast.success("Qui officia deserunt"),
          },
        })
      }
    >
      Lorem ipsum
    </Button>
  ),
  play: async ({ canvas, canvasElement }) => {
    await userEvent.click(canvas.getByRole("button", { name: "Lorem ipsum" }));
    const page = within(canvasElement.ownerDocument.body);
    await userEvent.click(await page.findByRole("button", { name: "Undo" }));
    await expect(await page.findByText("Qui officia deserunt")).toBeVisible();
    await dismissAll();
  },
};

/** Several at once stack at the top center; hover or focus spreads them out. */
export const Stack: Story = {
  // It takes a click: the open ones, below, are what Chromatic captures.
  parameters: { chromatic: { disableSnapshot: true } },
  render: () => (
    <Button
      onClick={() => {
        toast.success("Sed do eiusmod");
        toast.info("Mollit anim id est");
        toast("Lorem ipsum dolor");
      }}
    >
      Show three
    </Button>
  ),
  play: async ({ canvas, canvasElement }) => {
    await userEvent.click(canvas.getByRole("button", { name: "Show three" }));
    const page = within(canvasElement.ownerDocument.body);
    const newest = await page.findByText("Lorem ipsum dolor");
    // Toasts sit at the top center, the newest nearest the top.
    await expect(newest.getBoundingClientRect().top).toBeLessThan(200);
    await dismissAll();
  },
};

/** How long a toast stays: `short`, `normal`, `long`, or `persistent` until it's closed. */
export const Durations: Story = {
  // It takes a click: the open ones, below, are what Chromatic captures.
  parameters: { chromatic: { disableSnapshot: true } },
  render: () => (
    <Group gap="sm">
      <Button onClick={() => toast("Laborum", { duration: "short" })}>Short</Button>
      <Button onClick={() => toast("Lorem ipsum dolor")}>Normal</Button>
      <Button onClick={() => toast("Sed ut perspiciatis", { duration: "long" })}>Long</Button>
      <Button
        onClick={() =>
          toast.warning("Ut enim ad minim veniam", {
            duration: "persistent",
            description: "Unde omnis iste natus error sit voluptatem.",
          })
        }
      >
        Persistent
      </Button>
    </Group>
  ),
  play: async ({ canvas, canvasElement }) => {
    const page = within(canvasElement.ownerDocument.body);
    await userEvent.click(canvas.getByRole("button", { name: "Persistent" }));
    const persistent = await page.findByText("Ut enim ad minim veniam", { selector: "h2" });
    for (const name of ["Short", "Normal", "Long"]) {
      await userEvent.click(canvas.getByRole("button", { name }));
    }
    // Past the limit, the oldest that times out closes, and the persistent one stays.
    await waitFor(async () => expect(page.queryByText("Laborum", { selector: "h2" })).toBeNull());
    await expect(persistent.closest("[data-limited]")).toBeNull();
    await expect(persistent).toBeInTheDocument();
    await dismissAll();
  },
};

/** With the limit full of toasts that stay, a new one still shows. */
export const PastTheLimit: Story = {
  tags: ["!dev"],
  parameters: { chromatic: { disableSnapshot: true } },
  render: () => <></>,
  play: async ({ canvasElement }) => {
    toast("Lorem ipsum", { duration: "persistent" });
    toast("Dolor sit amet", { duration: "persistent" });
    toast("Consectetur adipiscing", { duration: "persistent" });
    toast.danger("Quis nostrud exercitation");
    const page = within(canvasElement.ownerDocument.body);
    const newest = await page.findByText("Quis nostrud exercitation", { selector: "h2" });
    // Longer than a closing toast takes to go.
    await wait(800);
    await expect(newest).toBeVisible();
    await dismissAll();
  },
};

/** Every tone, already showing and spread out. */
export const TonesOpen: Story = {
  name: "Tones, open",
  render: () => <></>,
  play: async ({ canvasElement }) => {
    toast.loading("Duis aute irure…");
    toast.danger("Quis nostrud exercitation", {
      description: "Ullamco laboris nisi ut aliquip ex ea commodo.",
      duration: "persistent",
    });
    toast.warning("Ut enim ad minim veniam", { duration: "persistent" });
    toast.success("Sed do eiusmod", {
      description: "Tempor incididunt ut labore et dolore",
      duration: "persistent",
    });
    toast.info("Sit amet, consectetur adipiscing elit", { duration: "persistent" });
    toast("Lorem ipsum dolor", { duration: "persistent" });
    const page = within(canvasElement.ownerDocument.body);
    const newest = await page.findByText("Lorem ipsum dolor", { selector: "h2" });
    await userEvent.hover(newest);
    await waitFor(async () =>
      expect(page.getByText("Duis aute irure…", { selector: "h2" })).toBeVisible(),
    );
  },
};

/** Several at once, already showing: a stack, the newest in front. */
export const StackOpen: Story = {
  name: "Stack, open",
  render: () => <></>,
  play: async ({ canvasElement }) => {
    toast.success("Sed do eiusmod", { duration: "persistent" });
    toast.info("Mollit anim id est", { duration: "persistent" });
    toast("Lorem ipsum dolor", { duration: "persistent" });
    const page = within(canvasElement.ownerDocument.body);
    await expect(await page.findByText("Lorem ipsum dolor", { selector: "h2" })).toBeVisible();
  },
};

/** With an action, already showing. */
export const ActionOpen: Story = {
  name: "Action, open",
  render: () => <></>,
  play: async ({ canvasElement }) => {
    toast("Excepteur sint occaecat", {
      description: "Cupidatat non proident, sunt in culpa.",
      duration: "persistent",
      action: { label: "Undo", onClick: () => undefined },
    });
    const page = within(canvasElement.ownerDocument.body);
    await expect(await page.findByRole("button", { name: "Undo" })).toBeVisible();
  },
};
