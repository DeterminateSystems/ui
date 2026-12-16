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

const flakes = [
  "DeterminateSystems/nix-installer",
  "DeterminateSystems/flake-checker",
  "DeterminateSystems/flake-schemas",
  "DeterminateSystems/fh",
  "NixOS/nixpkgs",
  "NixOS/nix",
  "nix-community/home-manager",
  "nix-community/disko",
];

/** A popup of suggestions under a search box, filtered as you type. */
export const Default: Story = {
  render: () => (
    <Combobox items={flakes}>
      <Combobox.Input label="Find a flake" placeholder="Find a flake…" />
      <Combobox.List empty="No flakes match.">
        {(flake) => <Combobox.Item key={flake} title={flake} icon={HiCube} />}
      </Combobox.List>
    </Combobox>
  ),
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);
    const body = within(canvasElement.ownerDocument.body);
    const input = canvas.getByRole("combobox", { name: "Find a flake" });

    await userEvent.type(input, "nix");
    await waitFor(() =>
      expect(body.getAllByRole("option").length).toBeGreaterThan(0),
    );
    await expect(
      body.queryByRole("option", { name: /flake-checker/ }),
    ).toBeNull();

    await userEvent.keyboard("{ArrowDown}{Enter}");
    await expect(input).toHaveValue("NixOS/nixpkgs");
  },
};

/** Nothing matches the query. */
export const NoMatches: Story = {
  render: () => (
    <Combobox items={flakes} defaultValue="zzz">
      <Combobox.Input label="Find a flake" placeholder="Find a flake…" />
      <Combobox.List empty="No flakes match.">
        {(flake) => <Combobox.Item key={flake} title={flake} icon={HiCube} />}
      </Combobox.List>
    </Combobox>
  ),
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);
    const body = within(canvasElement.ownerDocument.body);
    await userEvent.click(canvas.getByRole("combobox"));
    await expect(await body.findByText("No flakes match.")).toBeVisible();
  },
};
