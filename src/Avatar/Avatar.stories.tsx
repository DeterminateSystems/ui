import type { Meta, StoryObj } from "@storybook/react-vite";
import { expect, waitFor, within } from "storybook/test";

import Button from "../Button";
import Group from "../Group";
import Stack from "../Stack";
import { Text } from "../stories";
import Avatar from "./";

const meta = {
  title: "Atoms/Avatar",
  component: Avatar,
  args: { src: "/avatar-1.svg", name: "Lorem Ipsum", alt: "Lorem Ipsum", size: "md" },
  argTypes: {
    size: { control: "inline-radio", options: ["xs", "sm", "md", "lg", "xl", "2xl", "fill"] },
    shape: { control: "inline-radio", options: ["circle", "square"] },
  },
} satisfies Meta<typeof Avatar>;

export default meta;
type Story = StoryObj<typeof meta>;

/** A picture in a circle, named for screen readers by `alt`. */
export const Default: Story = {
  play: async ({ canvasElement }) => {
    await expect(within(canvasElement).getByRole("img", { name: "Lorem Ipsum" })).toBeVisible();
  },
};

/** From `xs`, beside a line of text, to `2xl`, for a profile. */
export const Sizes: Story = {
  parameters: { controls: { disable: true } },
  render: () => (
    <Group gap="md" align="end">
      <Avatar src="/avatar-1.svg" size="xs" />
      <Avatar src="/avatar-2.svg" size="sm" />
      <Avatar src="/avatar-3.svg" size="md" />
      <Avatar src="/avatar-4.svg" size="lg" />
      <Avatar name="Lorem Ipsum" size="xl" />
      <Avatar name="Dolor Sit" size="2xl" />
    </Group>
  ),
};

/** A size from each breakpoint up: small on a phone, larger on a wide screen. */
export const Responsive: Story = {
  args: { size: { base: "md", md: "xl", lg: "2xl" } },
};

/** `square`, for an organization or a project rather than a person. */
export const Square: Story = {
  parameters: { controls: { disable: true } },
  render: () => (
    <Group gap="md" align="end">
      <Avatar src="/detsys-avatar.svg" shape="square" size="sm" />
      <Avatar src="/detsys-avatar.svg" shape="square" size="md" />
      <Avatar src="/detsys-avatar.svg" shape="square" size="lg" />
      <Avatar name="lorem-ipsum" shape="square" size="xl" />
    </Group>
  ),
};

/** No picture: the initials of `name`, or with no name, a person's outline. */
export const Fallbacks: Story = {
  parameters: { controls: { disable: true } },
  render: () => (
    <Group gap="md">
      <Avatar name="Lorem Ipsum" size="lg" />
      <Avatar name="dolor_sit-amet" size="lg" />
      <Avatar name="Consectetur" size="lg" />
      <Avatar src={null} size="lg" />
      <Avatar name="nix-community" shape="square" size="lg" />
    </Group>
  ),
};

/** A picture that fails to load gives way to the initials. */
export const BrokenImage: Story = {
  // It looks like the fallbacks, above.
  parameters: { chromatic: { disableSnapshot: true } },
  args: { src: "/no-such-picture.png", name: "Lorem Ipsum", size: "lg" },
  play: async ({ canvasElement }) => {
    const avatar = within(canvasElement).getByRole("img", { name: "Lorem Ipsum" });
    await within(avatar).findByText("L", { exact: false });
    await expect(avatar).toHaveTextContent("LI");
    await expect(avatar.querySelector("img")).not.toBeVisible();
  },
};

/** `lazy` pictures load only as they near the view. */
export const Lazy: Story = {
  tags: ["!dev", "!autodocs"],
  parameters: { chromatic: { disableSnapshot: true } },
  render: () => (
    <Stack gap="6xl">
      {Array.from({ length: 60 }, (_, index) => (
        <Avatar key={index} src={`/avatar-1.svg?lazy=${index}`} size="2xl" loading="lazy" />
      ))}
    </Stack>
  ),
  play: async ({ canvasElement }) => {
    const pictures = Array.from(canvasElement.querySelectorAll("img"));
    await waitFor(async () => expect(pictures[0].complete).toBe(true));
    await expect(pictures[0]).toBeVisible();
    const fetched = performance.getEntriesByType("resource").map((entry) => entry.name);
    await expect(fetched).toContain(pictures[0].src);
    await expect(fetched).not.toContain(pictures[59].src);
  },
};

/** Beside the name in text it's decoration: with no `alt`, screen readers skip it. */
export const WithName: Story = {
  parameters: { controls: { disable: true } },
  render: () => (
    <Stack gap="md">
      <Group gap="xs" wrap={false}>
        <Avatar src="/avatar-2.svg" name="Lorem Ipsum" size="xs" />
        <Text size="sm">Lorem Ipsum</Text>
      </Group>
      <Group gap="sm" wrap={false}>
        <Avatar src="/avatar-3.svg" name="Dolor Sit" size="md" />
        <Stack gap="none">
          <Text>Dolor Sit</Text>
          <Text size="sm" muted>
            Amet consectetur
          </Text>
        </Stack>
      </Group>
    </Stack>
  ),
  play: async ({ canvasElement }) => {
    await expect(within(canvasElement).queryByRole("img")).toBeNull();
  },
};

/** Overlapping, a post's authors, say. With `max`, a count of the rest. */
export const Stacked: Story = {
  parameters: { controls: { disable: true } },
  render: () => (
    <Stack gap="lg">
      <Avatar.Group aria-label="Authors" size="md">
        <Avatar src="/avatar-1.svg" alt="Lorem Ipsum" />
        <Avatar src="/avatar-2.svg" alt="Dolor Sit" />
        <Avatar name="Amet Consectetur" alt="Amet Consectetur" />
      </Avatar.Group>
      <Avatar.Group aria-label="Members" size="sm" max={4}>
        <Avatar src="/avatar-1.svg" alt="Lorem Ipsum" />
        <Avatar src="/avatar-2.svg" alt="Dolor Sit" />
        <Avatar src="/avatar-3.svg" alt="Amet Consectetur" />
        <Avatar src="/avatar-4.svg" alt="Adipiscing Elit" />
        <Avatar name="Sed Do" alt="Sed Do" />
        <Avatar name="Eiusmod Tempor" alt="Eiusmod Tempor" />
      </Avatar.Group>
    </Stack>
  ),
  play: async ({ canvasElement }) => {
    const members = within(canvasElement).getByRole("group", { name: "Members" });
    await expect(within(members).getAllByRole("img")).toHaveLength(5);
    await expect(within(members).getByRole("img", { name: "2 more" })).toHaveTextContent("+2");
  },
};

/** In a button, beside its label. */
export const InAButton: Story = {
  parameters: { controls: { disable: true } },
  render: () => (
    <Group gap="sm">
      <Button icon={<Avatar src="/avatar-1.svg" size="xs" />}>Lorem Ipsum</Button>
      <Button variant="ghost" icon={<Avatar name="lorem-ipsum" shape="square" size="xs" />}>
        lorem-ipsum
      </Button>
    </Group>
  ),
};
