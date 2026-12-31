import type { Meta, StoryObj } from "@storybook/react-vite";
import { HiCube } from "react-icons/hi2";
import { expect, userEvent, waitFor, within } from "storybook/test";

import { withWidth } from "../stories";
import Combobox from "./";

const meta = {
  title: "Organisms/Combobox",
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

/** Nothing matches the query. */
export const Empty: Story = {
  render: () => (
    <Combobox items={words} defaultValue="zzz" defaultOpen>
      <Combobox.Input label="Lorem ipsum" placeholder="Lorem ipsum…" />
      <Combobox.List empty="Dolor sit amet.">
        {(word) => <Combobox.Item key={word} title={word} icon={HiCube} />}
      </Combobox.List>
    </Combobox>
  ),
  play: async ({ canvasElement }) => {
    const body = within(canvasElement.ownerDocument.body);
    await expect(await body.findByText("Dolor sit amet.")).toBeVisible();
    await expect(body.getByText("Dolor sit amet.").closest('[role="status"]')).not.toBeNull();
  },
};

/** The suggestions that match, filtered as you type. */
export const Results: Story = {
  render: () => (
    <Combobox items={words} defaultValue="lorem" defaultOpen>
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

    await waitFor(async () => expect(body.getAllByRole("option")).toHaveLength(3));
    await expect(body.queryByRole("option", { name: /sit amet/ })).toBeNull();

    await userEvent.click(input);
    await userEvent.keyboard("{ArrowDown}{Enter}");
    await expect(input).toHaveValue("lorem ipsum");

    const clear = canvas.getByRole("button", { name: "Clear" });
    await expect(clear.textContent).toBe("");
    await userEvent.click(clear);
    await expect(input).toHaveValue("");
    await userEvent.type(input, "lorem");
    await waitFor(async () => expect(body.getAllByRole("option")).toHaveLength(3));
    await waitFor(async () =>
      expect(body.getByText("3 results")).toHaveAttribute("role", "status"),
    );

    await userEvent.type(input, " ipsum");
    await waitFor(async () => expect(body.getByText("1 result")).toHaveAttribute("role", "status"));
  },
};
