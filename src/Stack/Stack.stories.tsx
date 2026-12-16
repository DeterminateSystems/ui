import type { Meta, StoryObj } from "@storybook/react-vite";

import { Placeholder, withWidth } from "../stories";
import Stack from "./";

const meta = {
  title: "Layout/Stack",
  component: Stack,
  decorators: [withWidth("24rem")],
  argTypes: {
    gap: {
      control: "inline-radio",
      options: ["none", "xxs", "xs", "sm", "md", "lg", "xl"],
    },
    align: {
      control: "inline-radio",
      options: ["stretch", "start", "center", "end"],
    },
  },
  args: {
    children: [
      <Placeholder key="install">Lorem ipsum dolor</Placeholder>,
      <Placeholder key="login">
        Sit amet, consectetur adipiscing elit.
      </Placeholder>,
      <Placeholder key="publish">
        Sed do eiusmod tempor incididunt ut labore et dolore magna aliqua ut
        enim.
      </Placeholder>,
    ],
  },
} satisfies Meta<typeof Stack>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {};

export const AlignStart: Story = { args: { align: "start" } };

/** Still a list to a screen reader. */
export const AsList: Story = {
  args: {
    as: "ul",
    gap: "sm",
    children: ["macOS", "Linux", "WSL"].map((os) => (
      <li key={os}>
        <Placeholder>{os}</Placeholder>
      </li>
    )),
  },
};
