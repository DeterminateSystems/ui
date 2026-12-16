import type { Meta, StoryObj } from "@storybook/react-vite";
import { HiCube } from "react-icons/hi2";
import { expect, userEvent, waitFor, within } from "storybook/test";

import { withWidth } from "../stories";
import Combobox from "./";

const meta = {
  title: "Components/Combobox",
  component: Combobox,
  tags: ["!autodocs"],
  args: { children: null },
  parameters: { controls: { disable: true } },
  decorators: [withWidth("24rem")],
} satisfies Meta<typeof Combobox>;

export default meta;
type Story = StoryObj<typeof meta>;

const words = [
  "lorem ipsum",
  "lorem dolor",
  "sit amet",
  "consectetur",
  "lorem adipiscing",
  "elit sed",
  "eiusmod",
  "tempor",
];

/** A popup of suggestions under a search box, filtered as you type. */
export const Default: Story = {
  render: () => (
    <Combobox items={words}>
      <Combobox.Input label="Lorem ipsum" placeholder="Lorem ipsum…" />
      <Combobox.List empty="Dolor sit amet.">
        {(word) => <Combobox.Item key={word} title={word} icon={HiCube} />}
      </Combobox.List>
    </Combobox>
  ),
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);
    const body = within(canvasElement.ownerDocument.body);
    const input = canvas.getByRole("combobox", { name: "Lorem ipsum" });

    await userEvent.type(input, "lorem");
    await waitFor(() =>
      expect(body.getAllByRole("option").length).toBeGreaterThan(0),
    );
    await expect(body.queryByRole("option", { name: /sit amet/ })).toBeNull();

    await userEvent.keyboard("{ArrowDown}{Enter}");
    await expect(input).toHaveValue("lorem dolor");
  },
};

/** Nothing matches the query. */
export const NoMatches: Story = {
  render: () => (
    <Combobox items={words} defaultValue="zzz">
      <Combobox.Input label="Lorem ipsum" placeholder="Lorem ipsum…" />
      <Combobox.List empty="Dolor sit amet.">
        {(word) => <Combobox.Item key={word} title={word} icon={HiCube} />}
      </Combobox.List>
    </Combobox>
  ),
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);
    const body = within(canvasElement.ownerDocument.body);
    await userEvent.click(canvas.getByRole("combobox"));
    await expect(await body.findByText("Dolor sit amet.")).toBeVisible();
  },
};
