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
    children: [1, 2, 3].map((n) => <Placeholder key={n}>Item {n}</Placeholder>),
  },
} satisfies Meta<typeof Stack>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {};

/** Each child at its own width, at the start. */
export const AlignStart: Story = { args: { align: "start" } };

/** As a list: the bullets go, and it's still a list to a screen reader. */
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
