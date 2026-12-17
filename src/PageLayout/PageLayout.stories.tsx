import type { Meta, StoryObj } from "@storybook/react-vite";
import { expect } from "storybook/test";

import {
  desktopModes,
  phoneModes,
  tabletModes,
  wideDesktopModes,
} from "../../.storybook/modes";
import Container from "../Container";
import Stack from "../Stack";
import {
  Heading,
  Padding,
  Placeholder,
  Text,
  withInertLinks,
} from "../stories";
import PageLayout from "./";

const meta = {
  title: "Templates/PageLayout",
  component: PageLayout,
  args: { content: null },
  parameters: { bleed: true, controls: { disable: true } },
  decorators: [withInertLinks],
} satisfies Meta<typeof PageLayout>;

export default meta;
type Story = StoryObj<typeof meta>;

/** As wide as a 90rem navbar, as on the docs site. */
export const Wide: Story = {
  globals: { viewport: { value: "desktop" } },
  parameters: { chromatic: { modes: desktopModes } },
  render: () => (
    <PageLayout
      header={
        <Container as="header" size="2xl">
          <Padding block="sm">
            <Placeholder>Navbar</Placeholder>
          </Padding>
        </Container>
      }
      content={
        <Padding block="xl">
          <Stack gap="lg">
            <Heading size="lg">Lorem ipsum</Heading>
            <Text>
              Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do
              eiusmod tempor incididunt ut labore et dolore.
            </Text>
          </Stack>
        </Padding>
      }
      footer={
        <Container size="2xl">
          <Padding block="lg">
            <Text size="sm" muted>
              © Lorem ipsum
            </Text>
          </Padding>
        </Container>
      }
    />
  ),
  play: async ({ canvas }) => {
    await expect(canvas.getByRole("main")).toBeVisible();
    await expect(canvas.getByRole("contentinfo")).toBeVisible();
  },
};

/** The content narrower than the navbar, on a screen wide enough to show it. */
export const Narrow: Story = {
  globals: { viewport: { value: "wideDesktop" } },
  parameters: { chromatic: { modes: wideDesktopModes } },
  render: () => (
    <PageLayout
      width="narrow"
      header={
        <Container as="header" size="2xl">
          <Padding block="sm">
            <Placeholder>Navbar</Placeholder>
          </Padding>
        </Container>
      }
      content={
        <Padding block="xl">
          <Stack gap="lg">
            <Heading size="lg">Ut enim ad minim</Heading>
            <Text>
              Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris
              nisi ut aliquip.
            </Text>
          </Stack>
        </Padding>
      }
      footer={
        <Container size="2xl">
          <Padding block="lg">
            <Text size="sm" muted>
              © Lorem ipsum
            </Text>
          </Padding>
        </Container>
      }
    />
  ),
};

/** On a tablet, the content takes the width, less the side padding. */
export const Tablet: Story = {
  globals: { viewport: { value: "tablet" } },
  parameters: { chromatic: { modes: tabletModes } },
  render: () => (
    <PageLayout
      header={
        <Container as="header" size="2xl">
          <Padding block="sm">
            <Placeholder>Navbar</Placeholder>
          </Padding>
        </Container>
      }
      content={
        <Padding block="xl">
          <Stack gap="lg">
            <Heading size="lg">Lorem ipsum</Heading>
            <Text>
              Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do
              eiusmod tempor incididunt ut labore et dolore.
            </Text>
          </Stack>
        </Padding>
      }
      footer={
        <Container size="2xl">
          <Padding block="lg">
            <Text size="sm" muted>
              © Lorem ipsum
            </Text>
          </Padding>
        </Container>
      }
    />
  ),
};

/** On a phone, with the narrowest side padding. */
export const Phone: Story = {
  globals: { viewport: { value: "mobile1" } },
  parameters: { chromatic: { modes: phoneModes } },
  render: () => (
    <PageLayout
      header={
        <Container as="header" size="2xl">
          <Padding block="sm">
            <Placeholder>Navbar</Placeholder>
          </Padding>
        </Container>
      }
      content={
        <Padding block="xl">
          <Stack gap="lg">
            <Heading size="lg">Lorem ipsum</Heading>
            <Text>
              Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do
              eiusmod tempor incididunt ut labore et dolore.
            </Text>
          </Stack>
        </Padding>
      }
      footer={
        <Container size="2xl">
          <Padding block="lg">
            <Text size="sm" muted>
              © Lorem ipsum
            </Text>
          </Padding>
        </Container>
      }
    />
  ),
  play: async ({ canvas, canvasElement }) => {
    // Nothing runs off the side of the screen.
    const page = canvasElement.ownerDocument.documentElement;
    await expect(page.scrollWidth).toBeLessThanOrEqual(page.clientWidth);
    await expect(canvas.getByRole("main")).toBeVisible();
  },
};
