import type { Meta, StoryObj } from "@storybook/react-vite";
import {
  HiOutlineCube,
  HiOutlineForward,
  HiOutlineGlobeAlt,
  HiOutlineShieldCheck,
} from "react-icons/hi2";
import { expect } from "storybook/test";

import { desktopModes, phoneModes } from "../../.storybook/modes";
import { withWidth } from "../stories";
import FeatureGrid from "./";

const meta = {
  title: "Organisms/FeatureGrid",
  component: FeatureGrid,
  args: {
    title: "Lorem ipsum dolor",
    description: "Sed do eiusmod tempor incididunt ut labore et dolore magna aliqua.",
    children: (
      <>
        <FeatureGrid.Panel icon={HiOutlineForward} title="Ut enim ad minim">
          Quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea commodo consequat.
        </FeatureGrid.Panel>
        <FeatureGrid.Panel
          icon={HiOutlineShieldCheck}
          title="Duis aute irure dolor in reprehenderit in voluptate"
        >
          Velit esse cillum dolore eu fugiat nulla pariatur, excepteur sint occaecat cupidatat non
          proident.
        </FeatureGrid.Panel>
        <FeatureGrid.Panel icon={HiOutlineCube} title="Nemo enim ipsam voluptatem">
          Quia voluptas sit aspernatur aut odit aut fugit, sed quia consequuntur magni dolores.
        </FeatureGrid.Panel>
      </>
    ),
  },
  argTypes: {
    align: { control: "inline-radio", options: ["start", "center"] },
    iconShape: { control: "inline-radio", options: ["plain", "square", "hexagon"] },
    columns: { control: "inline-radio", options: [2, 3, 4] },
    children: { control: false },
  },
  decorators: [withWidth("76rem")],
} satisfies Meta<typeof FeatureGrid>;

export default meta;
type Story = StoryObj<typeof meta>;

/** Three panels. The descriptions line up, however long the titles are. */
export const Default: Story = {
  // On a phone they stack, so there's no row to line up.
  parameters: { chromatic: { modes: desktopModes } },
  play: async ({ canvas }) => {
    const top = (text: RegExp) => canvas.getByText(text).getBoundingClientRect().top;
    await expect(top(/Quis nostrud/)).toBeCloseTo(top(/Velit esse/), 0);
  },
};

/** The icons on solid squares. */
export const Squares: Story = {
  args: { iconShape: "square" },
};

/** The icons on hexagons, as in the brandmark, each panel with a `tone` of its own. */
export const Hexagons: Story = {
  args: {
    iconShape: "hexagon",
    children: (
      <>
        <FeatureGrid.Panel icon={HiOutlineForward} tone="skyBlue" title="Ut enim ad minim">
          Quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea commodo consequat.
        </FeatureGrid.Panel>
        <FeatureGrid.Panel
          icon={HiOutlineShieldCheck}
          tone="violet"
          title="Duis aute irure dolor in reprehenderit in voluptate"
        >
          Velit esse cillum dolore eu fugiat nulla pariatur, excepteur sint occaecat cupidatat non
          proident.
        </FeatureGrid.Panel>
        <FeatureGrid.Panel icon={HiOutlineCube} tone="orange" title="Nemo enim ipsam voluptatem">
          Quia voluptas sit aspernatur aut odit aut fugit, sed quia consequuntur magni dolores.
        </FeatureGrid.Panel>
      </>
    ),
  },
};

/** The title and description centered. */
export const Centered: Story = {
  args: { align: "center" },
};

/** Two panels, side by side. */
export const TwoPanels: Story = {
  args: {
    columns: 2,
    children: (
      <>
        <FeatureGrid.Panel icon={HiOutlineForward} title="Ut enim ad minim">
          Quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea commodo consequat.
        </FeatureGrid.Panel>
        <FeatureGrid.Panel icon={HiOutlineShieldCheck} title="Duis aute irure dolor">
          Velit esse cillum dolore eu fugiat nulla pariatur, excepteur sint occaecat cupidatat non
          proident.
        </FeatureGrid.Panel>
      </>
    ),
  },
};

/** Four panels, two to a row. */
export const FourPanels: Story = {
  args: {
    columns: 2,
    children: (
      <>
        {meta.args.children}
        <FeatureGrid.Panel icon={HiOutlineGlobeAlt} title="Neque porro quisquam">
          Est qui dolorem ipsum quia dolor sit amet, consectetur, adipisci velit.
        </FeatureGrid.Panel>
      </>
    ),
  },
};

/** On a phone, the panels stack. */
export const Phone: Story = {
  globals: { viewport: { value: "mobile1" } },
  parameters: { chromatic: { modes: phoneModes } },
};
