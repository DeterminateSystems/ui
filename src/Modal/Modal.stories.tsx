import type { Meta, StoryObj } from "@storybook/react-vite";
import { HiOutlineTrash } from "react-icons/hi2";
import { expect, screen, waitFor } from "storybook/test";

import Button from "../Button";
import { Text } from "../stories";
import Modal from "./";

const meta = {
  title: "Molecules/Modal",
  component: Modal,
} satisfies Meta<typeof Modal>;

export default meta;
type Story = StoryObj<typeof meta>;

/** A confirmation: small, with the safe choice first to take focus. */
export const Default: Story = {
  // Closed, it's only its trigger: the open one is what Chromatic captures.
  parameters: { chromatic: { disableSnapshot: true } },
  render: (args) => (
    <Modal {...args}>
      <Modal.Trigger render={<Button tone="danger">Lorem ipsum</Button>} />
      <Modal.Content size="sm">
        <Modal.Header icon={HiOutlineTrash} tone="danger">
          <Modal.Title>Dolor sit amet?</Modal.Title>
          <Modal.Description>
            Consectetur adipiscing elit, sed do eiusmod tempor incididunt.
          </Modal.Description>
        </Modal.Header>
        <Modal.Footer>
          <Modal.Close render={<Button size="sm">Cancel</Button>} />
          <Button size="sm" variant="primary" tone="danger">
            Delete
          </Button>
        </Modal.Footer>
      </Modal.Content>
    </Modal>
  ),
};

/** Taller than the screen: the body scrolls, and the header and footer stay. */
export const LongContent: Story = {
  // Closed, it's only its trigger: the open one is what Chromatic captures.
  parameters: { chromatic: { disableSnapshot: true } },
  render: (args) => (
    <Modal {...args}>
      <Modal.Trigger render={<Button>Ut enim ad minim</Button>} />
      <Modal.Content size="lg">
        <Modal.Header>
          <Modal.Title>Ut enim ad minim</Modal.Title>
          <Modal.Description>Veniam, quis nostrud exercitation ullamco laboris.</Modal.Description>
        </Modal.Header>
        <Modal.Body>
          <Text size="sm">
            Lorem ipsum dolor sit amet, <code>consectetur</code> adipiscing elit, sed do eiusmod
            tempor incididunt ut labore et dolore magna aliqua.
          </Text>
          <Text size="sm">
            Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea
            commodo consequat.
          </Text>
          <Text size="sm">
            Duis aute irure dolor in reprehenderit in voluptate velit esse cillum dolore eu fugiat
            nulla pariatur. Excepteur sint occaecat cupidatat non proident.
          </Text>
          <Text size="sm">
            Sunt in culpa qui officia <code>deserunt mollit</code> anim id est laborum.
          </Text>
          <Text size="sm">
            Sed ut perspiciatis unde omnis iste natus error sit voluptatem accusantium doloremque
            laudantium.
          </Text>
          <Text size="sm">
            Totam rem aperiam, eaque ipsa quae ab illo inventore veritatis et quasi architecto
            beatae vitae dicta sunt explicabo.
          </Text>
        </Modal.Body>
        <Modal.Footer>
          <Modal.Close render={<Button size="sm">Cancel</Button>} />
          <Button size="sm" variant="primary">
            Lorem ipsum
          </Button>
        </Modal.Footer>
      </Modal.Content>
    </Modal>
  ),
};

/** Default, already open. */
export const DefaultOpen: Story = {
  ...Default,
  name: "Default, open",
  parameters: { chromatic: { disableSnapshot: false } },
  args: { defaultOpen: true },
  tags: ["!autodocs"],
  play: async () => {
    await waitFor(async () =>
      expect(screen.getByRole("dialog", { name: "Dolor sit amet?" })).toBeVisible(),
    );
  },
};

/** In the upper part of the window, rather than the middle. */
export const Top: Story = {
  args: { defaultOpen: true },
  tags: ["!autodocs"],
  render: (args) => (
    <Modal {...args}>
      <Modal.Trigger render={<Button>Nemo enim ipsam</Button>} />
      <Modal.Content size="sm" placement="top">
        <Modal.Header>
          <Modal.Title>Nemo enim ipsam</Modal.Title>
          <Modal.Description>
            Voluptatem quia voluptas sit aspernatur aut odit aut fugit.
          </Modal.Description>
        </Modal.Header>
        <Modal.Footer>
          <Modal.Close render={<Button size="sm">Cancel</Button>} />
          <Button size="sm" variant="primary">
            Lorem ipsum
          </Button>
        </Modal.Footer>
      </Modal.Content>
    </Modal>
  ),
  play: async () => {
    const dialog = await screen.findByRole("dialog", {
      name: "Nemo enim ipsam",
    });
    await waitFor(async () => expect(dialog).toBeVisible());
    await expect(dialog.getBoundingClientRect().top).toBeLessThan(window.innerHeight / 4);
  },
};

/** Long content, already open. */
export const LongContentOpen: Story = {
  ...LongContent,
  name: "Long content, open",
  parameters: { chromatic: { disableSnapshot: false } },
  args: { defaultOpen: true },
  tags: ["!autodocs"],
  play: async () => {
    await waitFor(async () =>
      expect(screen.getByRole("dialog", { name: "Ut enim ad minim" })).toBeVisible(),
    );
  },
};

/** A header taller than the screen: the whole modal scrolls, down to its footer. */
export const TallHeaderOpen: Story = {
  name: "Tall header, open",
  args: { defaultOpen: true },
  tags: ["!autodocs"],
  render: (args) => (
    <Modal {...args}>
      <Modal.Trigger render={<Button>Quis autem vel</Button>} />
      <Modal.Content size="sm">
        <Modal.Header>
          <Modal.Title>Quis autem vel</Modal.Title>
          <Modal.Description>
            {"Eum iure reprehenderit qui in ea voluptate velit esse quam nihil molestiae. ".repeat(
              40,
            )}
          </Modal.Description>
        </Modal.Header>
        <Modal.Body>
          <Text size="sm">Consequatur, vel illum qui dolorem eum fugiat.</Text>
        </Modal.Body>
        <Modal.Footer>
          <Modal.Close render={<Button size="sm">Cancel</Button>} />
        </Modal.Footer>
      </Modal.Content>
    </Modal>
  ),
  play: async () => {
    const dialog = await screen.findByRole("dialog", { name: "Quis autem vel" });
    await waitFor(async () => expect(dialog).toBeVisible());
    const cancel = screen.getByRole("button", { name: "Cancel" });

    let panel = cancel.parentElement;
    while (panel && panel !== dialog && getComputedStyle(panel).overflowY !== "auto") {
      panel = panel.parentElement;
    }
    if (!panel || panel === dialog) {
      throw new Error("Nothing around the footer scrolls");
    }
    panel.scrollTo({ top: panel.scrollHeight });
    const below = dialog.getBoundingClientRect().bottom - cancel.getBoundingClientRect().bottom;
    await expect(below).toBeGreaterThanOrEqual(
      Number.parseFloat(getComputedStyle(panel).paddingBottom),
    );
    panel.scrollTo({ top: 0 });
  },
};

const queryDialog = (): HTMLElement | null =>
  screen.queryByRole("dialog", { name: "Dolor sit amet?" });
const dialogClosed = async (): Promise<void> =>
  waitFor(async () => expect(queryDialog()).not.toBeInTheDocument());

/**
 * Opened from the keyboard, focus goes to Cancel; with a click, to the
 * modal. Escape, the close button, and Cancel each close it, and focus goes
 * back to the trigger.
 */
export const Keyboard: Story = {
  ...Default,
  tags: ["!dev", "!autodocs"],
  parameters: { chromatic: { disableSnapshot: true } },
  play: async ({ canvas, userEvent }) => {
    const trigger = canvas.getByRole("button", { name: "Lorem ipsum" });

    trigger.focus();
    await userEvent.keyboard("{Enter}");
    await waitFor(async () => expect(screen.getByRole("button", { name: "Cancel" })).toHaveFocus());
    await expect(queryDialog()).toHaveAccessibleDescription(
      "Consectetur adipiscing elit, sed do eiusmod tempor incididunt.",
    );
    await userEvent.keyboard("{Escape}");
    await dialogClosed();
    await expect(trigger).toHaveFocus();

    await userEvent.click(trigger);
    await waitFor(async () => expect(queryDialog()).toHaveFocus());
    await userEvent.click(screen.getByRole("button", { name: "Close" }));
    await dialogClosed();

    await userEvent.click(trigger);
    await userEvent.click(await screen.findByRole("button", { name: "Cancel" }));
    await dialogClosed();
    await expect(trigger).toHaveFocus();
  },
};
