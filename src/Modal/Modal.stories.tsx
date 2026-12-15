import type { Meta, StoryObj } from "@storybook/react-vite";
import { expect, screen, waitFor } from "storybook/test";

import { HiOutlineTrash } from "react-icons/hi2";

import Button from "../Button";
import { Text } from "../stories";
import Modal from "./";

const meta = {
  title: "Components/Modal",
  component: Modal,
} satisfies Meta<typeof Modal>;

export default meta;
type Story = StoryObj<typeof meta>;

/** A confirmation: small, with the safe choice first to take focus. */
export const Default: Story = {
  render: (args) => (
    <Modal {...args}>
      <Modal.Trigger render={<Button tone="danger">Delete cache</Button>} />
      <Modal.Content size="sm">
        <Modal.Header icon={HiOutlineTrash} tone="danger">
          <Modal.Title>Delete this cache?</Modal.Title>
          <Modal.Description>
            Everything in it goes, and builds that used it start from scratch.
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
  render: (args) => (
    <Modal {...args}>
      <Modal.Trigger render={<Button>Publish a flake</Button>} />
      <Modal.Content size="lg">
        <Modal.Header>
          <Modal.Title>Publish a flake</Modal.Title>
          <Modal.Description>
            What FlakeHub needs before the first release.
          </Modal.Description>
        </Modal.Header>
        <Modal.Body>
          <Text size="sm">
            A flake is a directory with a <code>flake.nix</code> at its root.
            Its inputs are the other flakes it depends on, and its outputs are
            what it provides: packages, development shells, NixOS modules, and
            more.
          </Text>
          <Text size="sm">
            FlakeHub publishes from GitHub Actions. Add the publishing workflow
            to your repository, and every tag that looks like a version becomes
            a release.
          </Text>
          <Text size="sm">
            Each release is a tarball of the flake's source, so anyone can use
            it without cloning the repository. Its version follows semantic
            versioning, so consumers can ask for a range rather than a commit.
          </Text>
          <Text size="sm">
            Before you tag, check that <code>nix flake check</code> passes. A
            release can't be changed once it's published, only yanked.
          </Text>
          <Text size="sm">
            A private flake is visible only to your organization. Its releases
            resolve only for machines that have logged in to FlakeHub.
          </Text>
          <Text size="sm">
            When the workflow finishes, the release appears on the flake's page
            with its version, its outputs, and its source.
          </Text>
        </Modal.Body>
        <Modal.Footer>
          <Modal.Close render={<Button size="sm">Not now</Button>} />
          <Button size="sm" variant="primary">
            Set up publishing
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
  args: { defaultOpen: true },
  tags: ["!autodocs"],
  play: async () => {
    await waitFor(() =>
      expect(
        screen.getByRole("dialog", { name: "Delete this cache?" }),
      ).toBeVisible(),
    );
  },
};

/** In the upper part of the window, rather than the middle. */
export const Top: Story = {
  args: { defaultOpen: true },
  tags: ["!autodocs"],
  render: (args) => (
    <Modal {...args}>
      <Modal.Trigger render={<Button>Invite a member</Button>} />
      <Modal.Content size="sm" placement="top">
        <Modal.Header>
          <Modal.Title>Invite a member</Modal.Title>
          <Modal.Description>
            They get an email with a link to join DeterminateSystems.
          </Modal.Description>
        </Modal.Header>
        <Modal.Footer>
          <Modal.Close render={<Button size="sm">Cancel</Button>} />
          <Button size="sm" variant="primary">
            Send invite
          </Button>
        </Modal.Footer>
      </Modal.Content>
    </Modal>
  ),
  play: async () => {
    const dialog = await screen.findByRole("dialog", {
      name: "Invite a member",
    });
    await waitFor(() => expect(dialog).toBeVisible());
    await expect(dialog.getBoundingClientRect().top).toBeLessThan(
      window.innerHeight / 4,
    );
  },
};

/** Long content, already open. */
export const LongContentOpen: Story = {
  ...LongContent,
  name: "Long content, open",
  args: { defaultOpen: true },
  tags: ["!autodocs"],
  play: async () => {
    await waitFor(() =>
      expect(
        screen.getByRole("dialog", { name: "Publish a flake" }),
      ).toBeVisible(),
    );
  },
};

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
    const trigger = canvas.getByRole("button", { name: "Delete cache" });
    const dialog = () =>
      screen.queryByRole("dialog", { name: "Delete this cache?" });
    const closed = () =>
      waitFor(() => expect(dialog()).not.toBeInTheDocument());

    trigger.focus();
    await userEvent.keyboard("{Enter}");
    await waitFor(() =>
      expect(screen.getByRole("button", { name: "Cancel" })).toHaveFocus(),
    );
    await expect(dialog()).toHaveAccessibleDescription(
      "Everything in it goes, and builds that used it start from scratch.",
    );
    await userEvent.keyboard("{Escape}");
    await closed();
    await expect(trigger).toHaveFocus();

    await userEvent.click(trigger);
    await waitFor(() => expect(dialog()).toHaveFocus());
    await userEvent.click(screen.getByRole("button", { name: "Close" }));
    await closed();

    await userEvent.click(trigger);
    await userEvent.click(
      await screen.findByRole("button", { name: "Cancel" }),
    );
    await closed();
    await expect(trigger).toHaveFocus();
  },
};
