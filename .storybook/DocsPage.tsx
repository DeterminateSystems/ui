import {
  Controls,
  Description,
  Primary,
  Stories,
  Subtitle,
  Title,
  useOf,
} from "@storybook/addon-docs/blocks";

/** "Atoms/Button" as "Atom/Button": the sidebar's group is plural, the heading's level singular. */
const heading = (title: string) => title.replace(/^(\w+?)s\//, "$1/");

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
