import {
  Controls,
  Description,
  Primary,
  Stories,
  Subtitle,
  Title,
  useOf,
} from "@storybook/addon-docs/blocks";
import type { ReactElement } from "react";

import { heading } from "./heading";

/** Storybook's Docs page, headed with the level and the name. */
export function DocsPage(): ReactElement {
  const { title } = useOf("meta", ["meta"]).preparedMeta;

  return (
    <>
      <Title>{heading(title)}</Title>
      <Subtitle />
      <Description />
      <Primary />
      <Controls />
      <Stories />
    </>
  );
}
