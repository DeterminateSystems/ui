import { isValidElement, type ComponentProps, type FC, type ReactNode } from "react";

import CodeBlock, { type LineRange } from "../CodeBlock";

export type MdxCodeBlockProps = ComponentProps<"pre">;

interface CodeProps {
  className?: string;
  children?: ReactNode;
  "data-title"?: string;
  "data-label"?: string;
  "data-frame"?: "terminal" | "editor";
  "data-highlight-lines"?: string;
  "data-collapse"?: string;
  "data-download"?: string;
  "data-copy"?: string;
  "data-show-line-numbers"?: string | boolean;
}

/** A fence's lines, as `"2,5-7"`, for `CodeBlock`. */
const lineRanges = (lines?: string) =>
  lines?.split(",").map((range): LineRange => {
    const [from, to = from] = range.split("-").map(Number);
    return `${from}-${to}`;
  });

/**
 * A Markdown code fence as a `CodeBlock`: MDX's `pre`, with
 * `remarkCodeBlocks` (`@determinate-systems/ui/mdx`) for the fence's title,
 * highlighted lines, line numbers, folded lines and download link. Of the
 * `pre`'s own attributes, a fence keeps its `id`; `CodeBlock` sets the rest.
 */
const MdxCodeBlock: FC<MdxCodeBlockProps> = (props) => {
  const code = props.children;
  if (!isValidElement<CodeProps>(code) || typeof code.props.children !== "string") {
    return <pre {...props} />;
  }

  const {
    className,
    children,
    "data-title": title,
    "data-label": label,
    "data-frame": frame,
    "data-highlight-lines": highlight,
    "data-collapse": collapse,
    "data-download": download,
    "data-copy": copy,
    "data-show-line-numbers": showLineNumbers,
  } = code.props;

  return (
    <CodeBlock
      code={children.replace(/\n$/, "")}
      lang={/(?:^|\s)language-(\S+)/.exec(className ?? "")?.[1]}
      title={title}
      label={label}
      frame={frame}
      showLineNumbers={showLineNumbers !== undefined && showLineNumbers !== false}
      highlightLines={lineRanges(highlight)}
      collapse={lineRanges(collapse)}
      download={download === "" ? true : download}
      copy={copy !== "false"}
      id={props.id}
    />
  );
};

export default MdxCodeBlock;
