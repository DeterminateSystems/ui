import {
  Controls,
  Description,
  Primary,
  Stories,
  Subtitle,
  Title,
  useOf,
} from "@storybook/addon-docs/blocks";

import { heading } from "./heading";

/** Storybook's Docs page, headed with the level and the name. */
export function DocsPage() {
  const { preparedMeta } = useOf("meta");

  return (
    <>
      <Title>{heading(preparedMeta.title)}</Title>
      <Subtitle />
      <Description />
      <Primary />
      <Controls />
      <Stories />
    </>
  );
}
