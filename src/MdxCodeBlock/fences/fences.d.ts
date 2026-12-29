/** A sample, compiled by `@mdx-js/rollup` in Storybook. */
declare module "*.md" {
  import type { MDXProps } from "mdx/types";
  export default function MDXContent(props: MDXProps): React.JSX.Element;
}
