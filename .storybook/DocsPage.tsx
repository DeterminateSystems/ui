import {
  Controls,
  Description,
  Primary,
  Stories,
  Subtitle,
  Title,
  useOf,
} from "@storybook/addon-docs/blocks";

/** Storybook's Docs page, headed with the whole title: `Atom/Button`. */
export function DocsPage() {
  const { preparedMeta } = useOf("meta");

  return (
    <>
      <Title>{preparedMeta.title}</Title>
      <Subtitle />
      <Description />
      <Primary />
      <Controls />
      <Stories />
    </>
  );
}
